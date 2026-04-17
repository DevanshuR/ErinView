import { notFound } from "next/navigation";
import { CompanyDetail } from "@/components/company-detail";
import {
  findSimilarPrecedents,
  getCompanyInsight,
  getPortfolioInsights
} from "@/lib/analytics";

export default async function CompanyPage({
  params
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const insight = getCompanyInsight(id);

  if (!insight) {
    notFound();
  }

  const precedents = findSimilarPrecedents(id);
  const peers = getPortfolioInsights().filter(
    (peer) => peer.company.sector === insight.company.sector
  );

  return <CompanyDetail insight={insight} precedents={precedents} peers={peers} />;
}
