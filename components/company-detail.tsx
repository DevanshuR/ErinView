import Link from "next/link";
import { CompanyInsight, SimilarCase } from "@/lib/types";
import { CompanyCharts } from "@/components/charts";

function trendDirection(value: number, invert = false) {
  const helpful = invert ? value < 0 : value > 0;
  return helpful ? "trendGood" : value === 0 ? "trendFlat" : "trendBad";
}

export function CompanyDetail({
  insight,
  precedents,
  peers
}: {
  insight: CompanyInsight;
  precedents: SimilarCase[];
  peers: CompanyInsight[];
}) {
  return (
    <div className="stackLg">
      <section className="heroPanel">
        <div className="heroText">
          <p className="eyebrow">Company Detail</p>
          <h1>{insight.company.name}</h1>
          <p className="lede">{insight.company.description}</p>
          <p className="muted">
            {insight.company.sector} · {insight.company.businessModel} · {insight.company.ownershipStage}
          </p>
        </div>
        <div className="heroStats">
          <div className="metricTile">
            <span>Risk Score</span>
            <strong>{insight.riskScore}</strong>
          </div>
          <div className="metricTile">
            <span>Status</span>
            <strong>{insight.status.toUpperCase()}</strong>
          </div>
          <div className="metricTile">
            <span>Top Issue</span>
            <strong>{insight.topIssue}</strong>
          </div>
        </div>
      </section>

      <section className="panel">
        <div className="sectionHeader">
          <div>
            <p className="eyebrow">Diagnosis Summary</p>
            <h2>What is wrong and what Erin should do first</h2>
          </div>
          <Link href={`/memo/${insight.company.id}`} className="primaryButton">
            Generate Memo
          </Link>
        </div>
        <p>{insight.diagnosis}</p>
        <p className="basis">{insight.actionBasis}</p>
        <div className="bulletGrid">
          {insight.riskDrivers.slice(0, 4).map((driver) => (
            <div key={driver.label} className="bulletCard">
              <strong>{driver.label}</strong>
              <p>{driver.detail}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="panel">
        <p className="eyebrow">Operating Plan</p>
        <h2>Suggested next actions</h2>
        <p className="basis">{insight.recommendedActions.rationale}</p>
        <div className="actionColumns">
          <div>
            <h3>Immediate 30-day actions</h3>
            <ul>
              {insight.recommendedActions.immediate.map((action) => (
                <li key={action}>{action}</li>
              ))}
            </ul>
          </div>
          <div>
            <h3>Next 90-day actions</h3>
            <ul>
              {insight.recommendedActions.ninetyDay.map((action) => (
                <li key={action}>{action}</li>
              ))}
            </ul>
          </div>
          <div>
            <h3>Strategic watchouts</h3>
            <ul>
              {insight.recommendedActions.strategic.map((action) => (
                <li key={action}>{action}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="panel">
        <p className="eyebrow">Causal Chain</p>
        <h2>How the evidence connects</h2>
        <div className="causalGrid">
          <div className="bulletCard">
            <strong>Metric signal</strong>
            <p>{insight.metricNarrative}</p>
          </div>
          <div className="bulletCard">
            <strong>What the notes suggest</strong>
            <p>{insight.qualitativeNarrative}</p>
          </div>
          <div className="bulletCard">
            <strong>What precedent says</strong>
            <p>{insight.precedentNarrative}</p>
          </div>
        </div>
      </section>

      <section className="panel">
        <p className="eyebrow">Qualitative Intelligence</p>
        <h2>What the notes are saying</h2>
        <p>{insight.noteSummary}</p>
        <p className="basis">
          Basis: board notes, operating reviews, and customer calls linked back to the flagged
          KPI pattern.
        </p>
        <div className="chipRow">
          {insight.extractedThemes.map((theme) => (
            <span key={theme.theme} className="themeChip">
              {theme.theme} · {theme.count}
            </span>
          ))}
        </div>
        <div className="quoteGrid">
          {insight.keyQuotes.map((quote) => (
            <blockquote key={quote} className="quoteCard">
              “{quote}”
            </blockquote>
          ))}
        </div>
      </section>

      <section className="panel">
        <p className="eyebrow">Precedent Intelligence</p>
        <h2>Similar portfolio situations</h2>
        <p className="basis">Basis: issue type, metric pattern, sector, stage, and business model similarity.</p>
        <div className="precedentGrid">
          {precedents.map((precedent) => (
            <div key={precedent.id} className="precedentCard">
              <div className="rowBetween">
                <strong>{precedent.company}</strong>
                <span className="precedentScore">Match {precedent.score}</span>
              </div>
              <p className="muted">{precedent.sector} · {precedent.issueType}</p>
              <p>{precedent.context}</p>
              <p className="basis">{precedent.whySimilar}</p>
              <p><strong>Action taken:</strong> {precedent.actionTaken.join(" ")}</p>
              <p><strong>Outcome:</strong> {precedent.outcome}</p>
            </div>
          ))}
        </div>
      </section>

      <CompanyCharts insight={insight} peers={peers} />

      <section className="twoColumn">
        <div className="panel">
          <p className="eyebrow">KPI Scorecard</p>
          <h2>Current vs plan</h2>
          <div className="scoreGrid">
            {[
              ["ARR", `${insight.company.current.arr.toFixed(1)}M`, `${insight.company.plan.arr.toFixed(1)}M`],
              ["Growth", `${insight.company.current.growthRate.toFixed(1)}%`, `${insight.company.plan.growthRate.toFixed(1)}%`],
              ["Churn", `${insight.company.current.churn.toFixed(1)}%`, `${insight.company.plan.churn.toFixed(1)}%`],
              ["EBITDA", `${insight.company.current.ebitdaMargin.toFixed(1)}%`, `${insight.company.plan.ebitdaMargin.toFixed(1)}%`],
              ["NRR", `${insight.company.current.nrr.toFixed(0)}%`, `${insight.company.plan.nrr.toFixed(0)}%`],
              ["Upsell", `${insight.company.current.upsellRate.toFixed(1)}%`, `${insight.company.plan.upsellRate.toFixed(1)}%`]
            ].map(([label, actual, plan]) => (
              <div key={label} className="scoreRow">
                <span>{label}</span>
                <strong>{actual}</strong>
                <span className="muted">Plan {plan}</span>
              </div>
            ))}
          </div>
          <p className="basis">{insight.varianceSummary}</p>
        </div>

        <div className="panel">
          <p className="eyebrow">Benchmark</p>
          <h2>Peer comparison</h2>
          <p>{insight.benchmarkSummary}</p>
          <div className="trendList">
            {[
              ["Growth vs start of quarter", insight.company.current.growthRate - insight.company.trend[0].growthRate, false],
              ["Churn vs start of quarter", insight.company.current.churn - insight.company.trend[0].churn, true],
              ["EBITDA vs start of quarter", insight.company.current.ebitdaMargin - insight.company.trend[0].ebitdaMargin, false],
              ["Sales efficiency vs start of quarter", insight.company.current.salesEfficiency - insight.company.trend[0].salesEfficiency, false]
            ].map(([label, value, invert]) => (
              <div key={label as string} className={`trendRow ${trendDirection(value as number, invert as boolean)}`}>
                <span>{label as string}</span>
                <strong>{(value as number) > 0 ? "+" : ""}{(value as number).toFixed(1)}</strong>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
