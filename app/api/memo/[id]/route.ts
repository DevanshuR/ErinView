import { NextResponse } from "next/server";
import { generateMemo } from "@/lib/analytics";

export async function GET(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const { searchParams } = new URL(request.url);
  const type =
    searchParams.get("type") === "Investment Committee Memo"
      ? "Investment Committee Memo"
      : "Operating Review Memo";

  const memo = generateMemo(id, type);
  if (!memo) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  return NextResponse.json(memo);
}
