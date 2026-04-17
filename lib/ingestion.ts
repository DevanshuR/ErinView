import fs from "node:fs";
import path from "node:path";
import * as XLSX from "xlsx";
import { IngestionResult, MetricKey } from "@/lib/types";

const metricSynonyms: Record<MetricKey, string[]> = {
  arr: ["arr", "annual recurring revenue", "revenue run rate", "run rate revenue"],
  growthRate: ["growth %", "growth", "yoy growth", "revenue growth", "rev growth"],
  churn: ["logo churn %", "customer churn rate", "churn", "gross churn"],
  grossMargin: ["gross margin %", "gross margin pct", "gm %"],
  ebitdaMargin: ["ebitda %", "ebitda margin pct", "ebitda margin", "adj ebitda %"],
  nrr: ["nrr %", "net revenue retention", "nrr"],
  upsellRate: ["expansion %", "upsell pct", "upsell", "expansion"],
  salesEfficiency: ["sales efficiency", "magic number"]
};

const sampleDirectory = path.join(process.cwd(), "data", "raw-upload-samples");

function normalizeHeader(value: string) {
  return value.trim().toLowerCase().replace(/[_-]+/g, " ");
}

function detectSchema(headers: string[]) {
  const normalized = headers.map(normalizeHeader);

  if (normalized.includes("annual recurring revenue")) {
    return "Operator CSV v1";
  }

  if (normalized.includes("revenue run rate")) {
    return "Finance export CSV v2";
  }

  if (normalized.includes("run rate revenue")) {
    return "Board pack XLSX v3";
  }

  return "Custom upload";
}

function extractRows(buffer: Buffer, filename: string) {
  const workbook = XLSX.read(buffer, { type: "buffer" });
  const firstSheet = workbook.Sheets[workbook.SheetNames[0]];
  return XLSX.utils.sheet_to_json<Record<string, string | number>>(firstSheet, { defval: "" });
}

function mapMetrics(row: Record<string, string | number>) {
  const mappings: IngestionResult["mappings"] = [];
  const assumptions: string[] = [];
  const normalizedMetrics: Partial<Record<MetricKey, number>> = {};

  Object.entries(metricSynonyms).forEach(([normalizedKey, synonyms]) => {
    const sourceField = Object.keys(row).find((key) =>
      synonyms.includes(normalizeHeader(key))
    );

    if (!sourceField) {
      return;
    }

    const rawValue = row[sourceField];
    const numericValue =
      typeof rawValue === "number" ? rawValue : Number(String(rawValue).replace("%", ""));

    if (!Number.isNaN(numericValue)) {
      normalizedMetrics[normalizedKey as MetricKey] = numericValue;
      mappings.push({
        normalizedKey: normalizedKey as MetricKey,
        sourceField
      });
    }
  });

  if (normalizedMetrics.arr === undefined && normalizedMetrics.growthRate !== undefined) {
    assumptions.push("ARR was not supplied; growth trend can still be standardized, but risk scoring will be partial.");
  }

  if (normalizedMetrics.salesEfficiency === undefined) {
    assumptions.push("Sales efficiency was not provided in the upload and remains unchanged from portfolio baseline.");
  }

  return { mappings, assumptions, normalizedMetrics };
}

export function ingestWorkbook(buffer: Buffer, filename: string): IngestionResult {
  const rows = extractRows(buffer, filename);
  if (rows.length === 0) {
    throw new Error("Uploaded file did not contain readable rows.");
  }

  const row = rows[0];
  const headers = Object.keys(row);
  const { mappings, assumptions, normalizedMetrics } = mapMetrics(row);
  const missingFields = (Object.keys(metricSynonyms) as MetricKey[]).filter(
    (field) => normalizedMetrics[field] === undefined
  );

  const companyName =
    String(
      row.Company ??
        row.company ??
        row.portfolio_company ??
        row["Portfolio Company"] ??
        row["Company Name"] ??
        "Uploaded company"
    ) || "Uploaded company";

  return {
    companyName,
    schemaDetected: detectSchema(headers),
    mappings,
    assumptions,
    normalizedMetrics,
    missingFields,
    standardizedAt: new Date().toISOString()
  };
}

export async function ingestFile(file: File) {
  const arrayBuffer = await file.arrayBuffer();
  return ingestWorkbook(Buffer.from(arrayBuffer), file.name);
}

export function getSampleUploadResults() {
  const files = fs
    .readdirSync(sampleDirectory)
    .filter((filename) => filename.endsWith(".csv") || filename.endsWith(".xlsx"))
    .sort();

  return files.map((filename) => {
    const fullPath = path.join(sampleDirectory, filename);
    const buffer = fs.readFileSync(fullPath);
    return {
      filename,
      ...ingestWorkbook(buffer, filename)
    };
  });
}
