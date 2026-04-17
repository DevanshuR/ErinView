import { NextResponse } from "next/server";
import { getCompanyInsight } from "@/lib/analytics";

export async function GET(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const insight = getCompanyInsight(id);
  if (!insight) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  return NextResponse.json(insight);
}
