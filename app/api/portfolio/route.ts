import { NextResponse } from "next/server";
import { getPortfolioInsights } from "@/lib/analytics";

export function GET() {
  return NextResponse.json({ companies: getPortfolioInsights() });
}
