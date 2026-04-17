import { NextResponse } from "next/server";
import { getUploadPreview } from "@/lib/analytics";
import { getSampleUploadResults } from "@/lib/ingestion";

export function GET() {
  return NextResponse.json({ uploads: getSampleUploadResults() });
}

export async function POST(request: Request) {
  const formData = await request.formData();
  const file = formData.get("file");

  if (!(file instanceof File)) {
    return NextResponse.json({ error: "File upload is required." }, { status: 400 });
  }

  const { ingestFile } = await import("@/lib/ingestion");
  const ingestion = await ingestFile(file);
  const preview = getUploadPreview(ingestion.companyName, ingestion.normalizedMetrics);

  return NextResponse.json({
    ingestion: {
      filename: file.name,
      ...ingestion
    },
    impact: preview?.impact ?? {
      matchedCompanyId: null,
      matchedCompanyName: null,
      currentRiskScore: null,
      updatedRiskScore: null,
      riskDelta: null,
      currentStatus: null,
      updatedStatus: null
    },
    previewInsight: preview?.previewInsight
  });
}
