import { notFound } from "next/navigation";
import { MemoView } from "@/components/memo-view";
import { generateMemo } from "@/lib/analytics";

export default async function MemoPage({
  params,
  searchParams
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ type?: "Operating Review Memo" | "Investment Committee Memo" }>;
}) {
  const { id } = await params;
  const { type } = await searchParams;
  const memo = generateMemo(id, type ?? "Operating Review Memo");

  if (!memo) {
    notFound();
  }

  return <MemoView memo={memo} companyId={id} />;
}
