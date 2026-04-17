import { PortfolioCharts } from "@/components/charts";
import { PortfolioOverview } from "@/components/portfolio-overview";
import { getPortfolioInsights, getPortfolioSummary } from "@/lib/analytics";
import Link from "next/link";

export default function HomePage() {
  const insights = getPortfolioInsights();
  const summary = getPortfolioSummary();

  return (
    <div className="stackLg">
      <section className="heroPanel">
        <div className="heroText">
          <p className="eyebrow">Daily Decision Support</p>
          <h1>What needs attention today?</h1>
          <p className="lede">
            Providence Capital&apos;s operating console is structured to help Erin identify the
            companies that need intervention first, understand what changed, and move directly
            into action.
          </p>
        </div>
        <div className="heroStats compactHeroStats">
          <div className="metricTile slimTile">
            <span>Act now</span>
            <strong>{insights.filter((insight) => insight.status === "red").length}</strong>
          </div>
          <div className="metricTile slimTile">
            <span>Monitor</span>
            <strong>{insights.filter((insight) => insight.status === "yellow").length}</strong>
          </div>
          <div className="metricTile slimTile">
            <span>On track</span>
            <strong>{insights.filter((insight) => insight.status === "green").length}</strong>
          </div>
        </div>
      </section>

      <PortfolioOverview insights={insights} summary={summary} />
      <PortfolioCharts insights={insights} summary={summary} />
      <section className="panel dataOpsPanel">
        <div className="sectionHeader">
          <div>
            <p className="eyebrow">Data Operations</p>
            <h2>Ingestion and standardization</h2>
          </div>
          <Link href="/ingestion" className="secondaryButton">
            Open ingestion workflow
          </Link>
        </div>
        <p className="muted">
          Keep messy company uploads out of Erin&apos;s primary morning workflow, but one click away
          when the team needs to validate mapping assumptions or normalization logic.
        </p>
      </section>
    </div>
  );
}
