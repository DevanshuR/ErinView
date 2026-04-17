import { NextResponse } from "next/server";
import { findSimilarPrecedents } from "@/lib/analytics";

export async function GET(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  return NextResponse.json({ precedents: findSimilarPrecedents(id) });
}
