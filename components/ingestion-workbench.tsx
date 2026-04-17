"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import { UploadAnalysisResponse } from "@/lib/types";

function statusTone(status: string | null) {
  if (!status) {
    return "";
  }

  return {
    red: "statusRed",
    yellow: "statusYellow",
    green: "statusGreen"
  }[status];
}

export function IngestionWorkbench() {
  const [result, setResult] = useState<UploadAnalysisResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const uploadFile = (file: File) => {
    startTransition(async () => {
      setError(null);
      const formData = new FormData();
      formData.append("file", file);

      const response = await fetch("/api/ingest", {
        method: "POST",
        body: formData
      });

      if (!response.ok) {
        const payload = await response.json();
        setError(payload.error ?? "Unable to process upload.");
        return;
      }

      const payload = (await response.json()) as UploadAnalysisResponse;
      setResult(payload);
    });
  };

  return (
    <section className="panel">
      <div className="sectionHeader">
        <div>
          <p className="eyebrow">Live Upload</p>
          <h2>Drop in a messy financial file and watch ErinView update</h2>
        </div>
        <p className="muted">
          Upload a CSV or XLSX and the platform will normalize the schema, match the company,
          and generate a fresh operating readout.
        </p>
      </div>

      <div className="uploadPanel">
        <label className="uploadDropzone">
          <input
            type="file"
            accept=".csv,.xlsx"
            className="uploadInput"
            onChange={(event) => {
              const file = event.target.files?.[0];
              if (file) {
                uploadFile(file);
              }
            }}
          />
          <strong>{isPending ? "Processing upload..." : "Upload financial package"}</strong>
          <p className="muted">
            Supports intentionally inconsistent CSV and XLSX formats for the demo.
          </p>
        </label>

        <div className="uploadNarrative">
          <strong>What happens next</strong>
          <p>1. ErinView detects the schema.</p>
          <p>2. It maps fields into the internal metric model.</p>
          <p>3. It matches the company and recalculates risk, diagnosis, and actions.</p>
        </div>
      </div>

      {error ? <p className="errorText">{error}</p> : null}

      {result ? (
        <div className="stackLg">
          <section className="twoColumn">
            <div className="ingestionCard">
              <div className="rowBetween">
                <strong>{result.ingestion.filename}</strong>
                <span className="themeChip">{result.ingestion.schemaDetected}</span>
              </div>
              <p className="muted">{result.ingestion.companyName}</p>
              <p>
                <strong>Mapped fields:</strong>{" "}
                {result.ingestion.mappings
                  .map((mapping) => `${mapping.sourceField} → ${mapping.normalizedKey}`)
                  .join(", ")}
              </p>
              <p>
                <strong>Assumptions:</strong>{" "}
                {result.ingestion.assumptions.join(" ") || "No major assumptions."}
              </p>
              <p>
                <strong>Missing after normalization:</strong>{" "}
                {result.ingestion.missingFields.join(", ") || "None"}
              </p>
            </div>

            <div className="ingestionCard">
              <div className="sectionHeader">
                <div>
                  <p className="eyebrow">Live Impact</p>
                  <h3>What changed in the dashboard</h3>
                </div>
                {result.impact.updatedStatus ? (
                  <span className={`statusPill ${statusTone(result.impact.updatedStatus)}`}>
                    {result.impact.updatedStatus}
                  </span>
                ) : null}
              </div>
              {result.impact.matchedCompanyName ? (
                <>
                  <p>
                    <strong>Matched company:</strong> {result.impact.matchedCompanyName}
                  </p>
                  <p>
                    <strong>Risk score:</strong> {result.impact.currentRiskScore} →{" "}
                    {result.impact.updatedRiskScore}
                  </p>
                  <p>
                    <strong>Status:</strong> {result.impact.currentStatus} →{" "}
                    {result.impact.updatedStatus}
                  </p>
                  <p>
                    <strong>Risk delta:</strong>{" "}
                    {result.impact.riskDelta && result.impact.riskDelta > 0 ? "+" : ""}
                    {result.impact.riskDelta}
                  </p>
                </>
              ) : (
                <p className="muted">
                  The upload standardized successfully, but ErinView could not match it to a
                  seeded portfolio company for a live dashboard preview.
                </p>
              )}
            </div>
          </section>

          {result.previewInsight ? (
            <section className="panel livePreviewPanel">
              <div className="sectionHeader">
                <div>
                  <p className="eyebrow">Updated Readout</p>
                  <h2>{result.previewInsight.company.name} after this upload</h2>
                </div>
                <div className="buttonRow">
                  <Link href={`/company/${result.previewInsight.company.id}`} className="secondaryButton">
                    Baseline company page
                  </Link>
                  <Link href={`/memo/${result.previewInsight.company.id}`} className="primaryButton">
                    Draft memo
                  </Link>
                </div>
              </div>
              <div className="twoColumn">
                <div className="bulletCard">
                  <strong>Diagnosis</strong>
                  <p>{result.previewInsight.diagnosis}</p>
                  <p className="basis">{result.previewInsight.actionBasis}</p>
                </div>
                <div className="bulletCard">
                  <strong>Why flagged now</strong>
                  <p>{result.previewInsight.whyFlagged}</p>
                </div>
              </div>
              <div className="actionColumns">
                <div className="bulletCard">
                  <strong>Immediate next move</strong>
                  <p>{result.previewInsight.recommendedActions.immediate[0]}</p>
                </div>
                <div className="bulletCard">
                  <strong>Qualitative explanation</strong>
                  <p>{result.previewInsight.qualitativeNarrative}</p>
                </div>
                <div className="bulletCard">
                  <strong>Precedent support</strong>
                  <p>{result.previewInsight.precedentNarrative}</p>
                </div>
              </div>
            </section>
          ) : null}
        </div>
      ) : null}
    </section>
  );
}
