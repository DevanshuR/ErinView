"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { CompanyInsight, PortfolioSummary } from "@/lib/types";

type SortKey = "risk" | "deterioration" | "arr";

function statusTone(status: CompanyInsight["status"]) {
  return {
    red: "statusRed",
    yellow: "statusYellow",
    green: "statusGreen"
  }[status];
}

function bucketLabel(status: CompanyInsight["status"]) {
  return {
    red: "Act Now",
    yellow: "Monitor",
    green: "On Track"
  }[status];
}

export function PortfolioOverview({
  insights,
  summary
}: {
  insights: CompanyInsight[];
  summary: PortfolioSummary;
}) {
  const [sector, setSector] = useState("All");
  const [status, setStatus] = useState("All");
  const [sort, setSort] = useState<SortKey>("risk");

  const sectors = useMemo(
    () => ["All", ...new Set(insights.map((insight) => insight.company.sector))],
    [insights]
  );

  const filtered = useMemo(() => {
    const next = insights.filter((insight) => {
      const sectorMatch = sector === "All" || insight.company.sector === sector;
      const statusMatch = status === "All" || insight.status === status;
      return sectorMatch && statusMatch;
    });

    return next.sort((a, b) => {
      if (sort === "arr") {
        return b.company.current.arr - a.company.current.arr;
      }

      if (sort === "deterioration") {
        return (b.riskScore - b.previousRiskScore) - (a.riskScore - a.previousRiskScore);
      }

      return b.riskScore - a.riskScore;
    });
  }, [insights, sector, sort, status]);

  const priority = insights.slice(0, 3);
  const deteriorated = summary.changeLog.filter((entry) => entry.riskDelta > 0).length;
  const improved = summary.changeLog.filter((entry) => entry.riskDelta < 0).length;

  return (
    <div className="stackLg">
      <section className="panel priorityPanel">
        <div className="sectionHeader">
          <div>
            <p className="eyebrow">Today&apos;s Attention</p>
            <h2>Where Erin should focus first</h2>
          </div>
          <p className="muted">
            Ranked by intervention urgency, plan miss severity, and supporting qualitative evidence.
          </p>
        </div>
        <div className="priorityGrid">
          {priority.map((insight, index) => (
            <article key={insight.company.id} className="priorityCard">
              <div className="rowBetween">
                <div className="priorityRank">0{index + 1}</div>
                <span className={`statusPill ${statusTone(insight.status)}`}>{bucketLabel(insight.status)}</span>
              </div>
              <div className="stackSm">
                <div className="rowBetween">
                  <h3>{insight.company.name}</h3>
                  <span className={`statusPill ${statusTone(insight.status)}`}>{insight.status}</span>
                </div>
                <p className="muted">
                  {insight.company.sector} · ARR ${insight.company.current.arr.toFixed(1)}M
                </p>
                <p>{insight.diagnosis}</p>
                <p className="smallLabel">Why now</p>
                <p>{insight.whyFlagged}</p>
                <p className="smallLabel">Recommended next move</p>
                <strong>{insight.recommendedActions.immediate[0]}</strong>
                <p className="basis">{insight.actionBasis}</p>
                <div className="buttonRow">
                  <Link href={`/company/${insight.company.id}`} className="primaryButton">
                    Open Company
                  </Link>
                  <Link href={`/memo/${insight.company.id}`} className="secondaryButton">
                    Draft Memo
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="twoColumn overviewTopGrid">
        <div className="panel">
          <div className="sectionHeader">
            <div>
              <p className="eyebrow">Change Pulse</p>
              <h2>What changed since the last review</h2>
            </div>
          </div>
          <div className="pulseSummary">
            <div className="metricTile slimTile">
              <span>Deteriorated</span>
              <strong>{deteriorated}</strong>
            </div>
            <div className="metricTile slimTile">
              <span>Improved</span>
              <strong>{improved}</strong>
            </div>
            <div className="metricTile slimTile">
              <span>Status changes</span>
              <strong>
                {
                  summary.changeLog.filter((entry) => entry.previousStatus !== entry.status)
                    .length
                }
              </strong>
            </div>
          </div>
          <div className="changeList">
            {summary.changeLog.map((entry) => (
              <div key={entry.company} className="changeItem">
                <div className="rowBetween">
                  <strong>{entry.company}</strong>
                  <span className={`statusPill ${statusTone(entry.status)}`}>
                    {entry.riskDelta > 0 ? `+${entry.riskDelta}` : entry.riskDelta}
                  </span>
                </div>
                <p>{entry.summary}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="panel">
          <div className="sectionHeader">
            <div>
              <p className="eyebrow">Action Buckets</p>
              <h2>Triage the portfolio</h2>
            </div>
          </div>
          <div className="bucketGrid">
            {(["red", "yellow", "green"] as const).map((bucket) => {
              const bucketItems = insights.filter((insight) => insight.status === bucket);
              return (
                <div key={bucket} className="bucketCard">
                  <div className="rowBetween">
                    <strong>{bucketLabel(bucket)}</strong>
                    <span className={`statusPill ${statusTone(bucket)}`}>{bucketItems.length}</span>
                  </div>
                  <p className="miniList">
                    {bucketItems.map((insight) => insight.company.name).join(" · ")}
                  </p>
                </div>
              );
            })}
          </div>
          <div className="portfolioPulseRow">
            <div className="metricTile slimTile">
              <span>Portfolio ARR</span>
              <strong>${summary.portfolioKpis.totalArr.toFixed(0)}M</strong>
            </div>
            <div className="metricTile slimTile">
              <span>Avg growth</span>
              <strong>{summary.portfolioKpis.avgGrowth.toFixed(1)}%</strong>
            </div>
            <div className="metricTile slimTile">
              <span>Avg risk</span>
              <strong>{summary.portfolioKpis.averageRisk}</strong>
            </div>
          </div>
        </div>
      </section>

      <section className="panel">
        <div className="sectionHeader">
          <div>
            <p className="eyebrow">Portfolio Roster</p>
            <h2>All companies</h2>
          </div>
          <div className="filters">
            <select value={sector} onChange={(event) => setSector(event.target.value)}>
              {sectors.map((value) => (
                <option key={value}>{value}</option>
              ))}
            </select>
            <select value={status} onChange={(event) => setStatus(event.target.value)}>
              <option>All</option>
              <option value="red">red</option>
              <option value="yellow">yellow</option>
              <option value="green">green</option>
            </select>
            <select value={sort} onChange={(event) => setSort(event.target.value as SortKey)}>
              <option value="risk">Sort: Risk</option>
              <option value="deterioration">Sort: Deterioration</option>
              <option value="arr">Sort: ARR</option>
            </select>
          </div>
        </div>
        <div className="tableWrap">
          <table className="portfolioTable">
            <thead>
              <tr>
                <th>Company</th>
                <th>Status</th>
                <th>ARR</th>
                <th>Why flagged</th>
                <th>Immediate next move</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((insight) => (
                <tr key={insight.company.id}>
                  <td>
                    <Link href={`/company/${insight.company.id}`} className="tableLink">
                      {insight.company.name}
                    </Link>
                    <div className="tableMeta">
                      {insight.company.sector} · {insight.company.ownershipStage} · Hold{" "}
                      {insight.company.holdPeriodYears} yrs
                    </div>
                  </td>
                  <td>
                    <span className={`statusPill ${statusTone(insight.status)}`}>{bucketLabel(insight.status)}</span>
                  </td>
                  <td>${insight.company.current.arr.toFixed(1)}M</td>
                  <td>{insight.topIssue}</td>
                  <td>{insight.recommendedActions.immediate[0]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
