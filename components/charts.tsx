"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  LabelList,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Scatter,
  ScatterChart,
  Tooltip,
  XAxis,
  YAxis
} from "recharts";
import { CompanyInsight, PortfolioSummary, Status } from "@/lib/types";

const palette = {
  danger: "#B35A55",
  caution: "#C68F2A",
  success: "#3A8F73",
  ink: "#0B2A55",
  cobalt: "#2395F3",
  sky: "#4FC0FF",
  sand: "#D6E8FF",
  border: "#B3C8E5",
  soft: "#F3F8FF",
  white: "#F6F8FC",
  slate: "#6A7E99"
};

function statusColor(status: Status) {
  return {
    red: palette.danger,
    yellow: palette.caution,
    green: palette.success
  }[status];
}

function chartTooltipStyle() {
  return {
    backgroundColor: "#f8fbff",
    border: `1px solid ${palette.border}`,
    borderRadius: 12,
    color: "#1f1e1a"
  };
}

function pieLabel({
  name,
  percent
}: {
  name?: string;
  percent?: number;
}) {
  return `${name} ${Math.round((percent ?? 0) * 100)}%`;
}

export function PortfolioCharts({
  insights,
  summary
}: {
  insights: CompanyInsight[];
  summary: PortfolioSummary;
}) {
  return (
    <div className="stackLg">
      <section className="panel">
        <div className="sectionHeader">
          <div>
            <p className="eyebrow">Executive Visuals</p>
            <h2>Portfolio at a glance</h2>
          </div>
          <p className="muted">A fast scan of risk concentration, sector exposure, and plan pressure.</p>
        </div>
        <div className="visualGrid">
          <div className="chartCard">
            <h3>Status distribution</h3>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={summary.statusCounts}
                  dataKey="count"
                  nameKey="status"
                  innerRadius={54}
                  outerRadius={84}
                  paddingAngle={3}
                  labelLine={false}
                  label={pieLabel}
                >
                  {summary.statusCounts.map((entry) => (
                    <Cell key={entry.status} fill={statusColor(entry.status)} />
                  ))}
                </Pie>
                <Tooltip contentStyle={chartTooltipStyle()} />
              </PieChart>
            </ResponsiveContainer>
            <div className="statusLegendList">
              {summary.statusCounts.map((entry) => {
                const companies = insights
                  .filter((insight) => insight.status === entry.status)
                  .map((insight) => insight.company.name);

                return (
                  <div key={entry.status} className="statusLegendItem">
                    <div className="rowBetween">
                      <strong>{entry.status.toUpperCase()}</strong>
                      <span className={`statusPill status${entry.status[0].toUpperCase()}${entry.status.slice(1)}`}>
                        {entry.count}
                      </span>
                    </div>
                    <p className="miniList">{companies.join(" · ")}</p>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="chartCard">
            <h3>Average risk by sector</h3>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={summary.sectorRisk}>
                <CartesianGrid strokeDasharray="3 3" stroke={palette.border} vertical={false} />
                <XAxis dataKey="sector" tick={{ fill: "#676153", fontSize: 12 }} />
                <YAxis tick={{ fill: "#676153", fontSize: 12 }} />
                <Tooltip contentStyle={chartTooltipStyle()} />
                <Bar dataKey="avgRisk" radius={[8, 8, 0, 0]} fill={palette.ink}>
                  <LabelList dataKey="avgRisk" position="top" fill={palette.ink} fontSize={12} />
                </Bar>
              </BarChart>
            </ResponsiveContainer>
            <div className="sectorRoster">
              {summary.sectorRisk.map((sector) => (
                <div key={sector.sector} className="sectorRosterItem">
                  <strong>{sector.sector}</strong>
                  <p className="miniList">{sector.companies.join(" · ")}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="chartCard">
            <h3>Issue concentration</h3>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={summary.issueConcentration} layout="vertical" margin={{ left: 24 }}>
                <CartesianGrid strokeDasharray="3 3" stroke={palette.border} horizontal={false} />
                <XAxis type="number" tick={{ fill: "#676153", fontSize: 12 }} />
                <YAxis
                  type="category"
                  dataKey="issueType"
                  tick={{ fill: "#676153", fontSize: 12 }}
                  width={120}
                />
                <Tooltip contentStyle={chartTooltipStyle()} />
                <Bar dataKey="count" radius={[0, 8, 8, 0]} fill={palette.cobalt}>
                  <LabelList dataKey="count" position="right" fill={palette.ink} fontSize={12} />
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="chartCard">
            <h3>Capital at risk</h3>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={summary.arrExposureByStatus}>
                <CartesianGrid strokeDasharray="3 3" stroke={palette.border} vertical={false} />
                <XAxis dataKey="status" tick={{ fill: "#676153", fontSize: 12 }} />
                <YAxis tick={{ fill: "#676153", fontSize: 12 }} />
                <Tooltip contentStyle={chartTooltipStyle()} />
                <Bar dataKey="arr" radius={[8, 8, 0, 0]}>
                  {summary.arrExposureByStatus.map((entry) => (
                    <Cell key={entry.status} fill={statusColor(entry.status)} />
                  ))}
                  <LabelList dataKey="arr" position="top" fill={palette.ink} fontSize={12} />
                </Bar>
              </BarChart>
            </ResponsiveContainer>
            <p className="basis">
              Shows how much ARR is sitting inside red, yellow, and green assets so Erin can
              gauge value concentration before deciding where to intervene.
            </p>
          </div>
        </div>
      </section>

      <section className="panel">
        <div className="sectionHeader">
          <div>
            <p className="eyebrow">Plan Pressure</p>
            <h2>Where operating plan is breaking</h2>
          </div>
          <p className="muted">Growth, churn, and EBITDA deltas versus plan for the highest-risk companies.</p>
        </div>
        <ResponsiveContainer width="100%" height={320}>
          <BarChart data={summary.planGap.slice(0, 6)}>
            <CartesianGrid strokeDasharray="3 3" stroke={palette.border} vertical={false} />
            <XAxis dataKey="company" tick={{ fill: "#676153", fontSize: 12 }} interval={0} angle={-18} textAnchor="end" height={70} />
            <YAxis tick={{ fill: "#676153", fontSize: 12 }} />
            <Tooltip contentStyle={chartTooltipStyle()} />
            <Legend />
            <Bar dataKey="growthGap" name="Growth vs plan" fill={palette.ink} radius={[8, 8, 0, 0]}>
              <LabelList dataKey="growthGap" position="top" fill={palette.ink} fontSize={11} />
            </Bar>
            <Bar dataKey="churnGap" name="Churn vs plan" fill={palette.danger} radius={[8, 8, 0, 0]}>
              <LabelList dataKey="churnGap" position="top" fill={palette.danger} fontSize={11} />
            </Bar>
            <Bar dataKey="ebitdaGap" name="EBITDA vs plan" fill={palette.sky} radius={[8, 8, 0, 0]}>
              <LabelList dataKey="ebitdaGap" position="top" fill={palette.ink} fontSize={11} />
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </section>
    </div>
  );
}

export function CompanyCharts({
  insight,
  peers
}: {
  insight: CompanyInsight;
  peers: CompanyInsight[];
}) {
  const currentVsPlan = [
    {
      metric: "Growth",
      current: insight.company.current.growthRate,
      plan: insight.company.plan.growthRate
    },
    {
      metric: "Churn",
      current: insight.company.current.churn,
      plan: insight.company.plan.churn
    },
    {
      metric: "EBITDA",
      current: insight.company.current.ebitdaMargin,
      plan: insight.company.plan.ebitdaMargin
    },
    {
      metric: "NRR",
      current: insight.company.current.nrr,
      plan: insight.company.plan.nrr
    },
    {
      metric: "Upsell",
      current: insight.company.current.upsellRate,
      plan: insight.company.plan.upsellRate
    }
  ];

  const riskBreakdown = insight.riskDrivers.map((driver) => ({
    label: driver.label,
    contribution: driver.contribution
  }));

  const peerPoint = peers.map((peer) => ({
    label: peer.company.name,
    growth: peer.company.current.growthRate,
    churn: peer.company.current.churn,
    status: peer.status
  }));

  return (
    <section className="panel">
      <div className="sectionHeader">
        <div>
          <p className="eyebrow">Visual Diagnostics</p>
          <h2>Company-wise performance dashboard</h2>
        </div>
        <p className="muted">
          Trend, plan variance, and risk visuals generated from this company’s underlying
          operating data.
        </p>
      </div>
      <div className="visualGrid">
        <div className="chartCard chartTall">
          <h3>Quarter trend</h3>
          <ResponsiveContainer width="100%" height={280}>
            <LineChart data={insight.company.trend}>
              <CartesianGrid strokeDasharray="3 3" stroke={palette.border} vertical={false} />
              <XAxis dataKey="month" tick={{ fill: "#676153", fontSize: 12 }} />
              <YAxis tick={{ fill: "#676153", fontSize: 12 }} />
              <Tooltip contentStyle={chartTooltipStyle()} />
              <Legend />
              <Line
                type="monotone"
                dataKey="growthRate"
                name="Growth %"
                stroke={palette.ink}
                strokeWidth={2.5}
                dot={{ r: 3 }}
              />
              <Line
                type="monotone"
                dataKey="churn"
                name="Churn %"
                stroke={palette.danger}
                strokeWidth={2.5}
                dot={{ r: 3 }}
              />
              <Line
                type="monotone"
                dataKey="ebitdaMargin"
                name="EBITDA %"
                stroke={palette.sky}
                strokeWidth={2.5}
                dot={{ r: 3 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="chartCard chartTall">
          <h3>Current vs plan</h3>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={currentVsPlan}>
              <CartesianGrid strokeDasharray="3 3" stroke={palette.border} vertical={false} />
              <XAxis dataKey="metric" tick={{ fill: "#676153", fontSize: 12 }} />
              <YAxis tick={{ fill: "#676153", fontSize: 12 }} />
              <Tooltip contentStyle={chartTooltipStyle()} />
              <Legend />
              <Bar dataKey="current" fill={palette.ink} radius={[8, 8, 0, 0]}>
                <LabelList dataKey="current" position="top" fill={palette.ink} fontSize={11} />
              </Bar>
              <Bar dataKey="plan" fill={palette.sand} radius={[8, 8, 0, 0]}>
                <LabelList dataKey="plan" position="top" fill={palette.slate} fontSize={11} />
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="chartCard">
          <h3>Risk driver contribution</h3>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={riskBreakdown} layout="vertical" margin={{ left: 28 }}>
              <CartesianGrid strokeDasharray="3 3" stroke={palette.border} horizontal={false} />
              <XAxis type="number" tick={{ fill: "#676153", fontSize: 12 }} />
              <YAxis
                type="category"
                dataKey="label"
                width={138}
                tick={{ fill: "#676153", fontSize: 12 }}
              />
              <Tooltip contentStyle={chartTooltipStyle()} />
              <Bar dataKey="contribution" fill={palette.danger} radius={[0, 8, 8, 0]}>
                <LabelList
                  dataKey="contribution"
                  position="right"
                  fill={palette.danger}
                  fontSize={11}
                />
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="chartCard">
          <h3>Retention and expansion trend</h3>
          <ResponsiveContainer width="100%" height={260}>
            <LineChart data={insight.company.trend}>
              <CartesianGrid strokeDasharray="3 3" stroke={palette.border} vertical={false} />
              <XAxis dataKey="month" tick={{ fill: "#676153", fontSize: 12 }} />
              <YAxis tick={{ fill: "#676153", fontSize: 12 }} />
              <Tooltip contentStyle={chartTooltipStyle()} />
              <Legend />
              <Line
                type="monotone"
                dataKey="nrr"
                name="NRR %"
                stroke={palette.sky}
                strokeWidth={2.5}
                dot={{ r: 3 }}
              />
              <Line
                type="monotone"
                dataKey="upsellRate"
                name="Upsell %"
                stroke={palette.cobalt}
                strokeWidth={2.5}
                dot={{ r: 3 }}
              />
              <Line
                type="monotone"
                dataKey="salesEfficiency"
                name="Sales efficiency"
                stroke={palette.ink}
                strokeWidth={2.5}
                dot={{ r: 3 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="chartCard chartWide">
          <h3>ARR growth vs churn position</h3>
          <ResponsiveContainer width="100%" height={260}>
            <ScatterChart margin={{ top: 10, right: 10, bottom: 10, left: 8 }}>
              <CartesianGrid stroke={palette.border} />
              <XAxis dataKey="growth" name="Growth" tick={{ fill: "#676153", fontSize: 12 }} />
              <YAxis dataKey="churn" name="Churn" tick={{ fill: "#676153", fontSize: 12 }} />
              <Tooltip contentStyle={chartTooltipStyle()} />
              <Scatter data={peerPoint}>
                {peerPoint.map((entry) => (
                  <Cell
                    key={entry.label}
                    fill={
                      entry.label === insight.company.name
                        ? palette.ink
                        : statusColor(entry.status)
                    }
                  />
                ))}
                <LabelList
                  dataKey="label"
                  position="top"
                  fill={palette.ink}
                  fontSize={11}
                />
              </Scatter>
            </ScatterChart>
          </ResponsiveContainer>
          <p className="basis">
            Positioned to show whether this company is pairing growth with healthy retention
            or trading one off against the other.
          </p>
        </div>
      </div>
    </section>
  );
}
