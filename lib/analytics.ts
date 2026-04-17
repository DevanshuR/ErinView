import { portfolioCompanies, precedentCases } from "@/data/portfolio-data";
import {
  CompanyInsight,
  MemoDraft,
  MetricKey,
  PortfolioCompany,
  PortfolioSummary,
  PrecedentCase,
  RiskDriver,
  SimilarCase,
  ThemeType
} from "@/lib/types";

const metricLabels: Record<MetricKey, string> = {
  arr: "ARR",
  growthRate: "Growth",
  churn: "Churn",
  grossMargin: "Gross margin",
  ebitdaMargin: "EBITDA margin",
  nrr: "NRR",
  upsellRate: "Upsell rate",
  salesEfficiency: "Sales efficiency"
};

const issuePlaybooks = {
  "churn spike": {
    immediate: [
      "Validate whether churn is concentrated by segment, cohort, or implementation channel.",
      "Audit onboarding handoffs between sales, implementation, and customer success.",
      "Review pricing change communications used in renewals and new expansions."
    ],
    ninetyDay: [
      "Redesign onboarding for the highest-risk customer segment.",
      "Test packaging simplification or a clearer renewal narrative.",
      "Stand up a weekly churn recovery dashboard with cohort-level ownership."
    ],
    strategic: [
      "Watch for an erosion in NRR that could reset the base-case growth curve.",
      "Ensure product packaging changes are paired with enablement, not just pricing updates."
    ]
  },
  "slowing growth": {
    immediate: [
      "Separate demand generation softness from conversion or expansion friction.",
      "Reassess the value proposition of premium tiers and bundled offers.",
      "Pressure-test whether the pipeline mix is deteriorating in the most profitable cohorts."
    ],
    ninetyDay: [
      "Refine packaging and messaging around the most differentiated growth lever.",
      "Rebuild referral or partner channels where lead quality has softened.",
      "Tighten weekly pipeline reviews around conversion quality, not just volume."
    ],
    strategic: [
      "Watch for a growth slowdown flowing into lower exit multiple support.",
      "Avoid leaning on discounting to mask a product or messaging issue."
    ]
  },
  "margin compression": {
    immediate: [
      "Pinpoint whether the pressure is coming from mix shift, delivery cost, or pricing leakage.",
      "Review the cost-to-serve of recently won large accounts.",
      "Freeze nonessential implementation customization until economics are reset."
    ],
    ninetyDay: [
      "Segment the service model for complex customers.",
      "Launch a utilization and delivery profitability dashboard.",
      "Reprice or re-scope low-margin bundles before additional enterprise ramp."
    ],
    strategic: [
      "Watch for margin erosion undermining exit-readiness even if ARR remains acceptable.",
      "Protect implementation quality while reworking the delivery model."
    ]
  },
  "pricing / packaging": {
    immediate: [
      "Identify where buyers are confused about package boundaries or ROI.",
      "Pull win-loss and renewal feedback specifically for premium modules.",
      "Simplify the talk track used by sales and customer success."
    ],
    ninetyDay: [
      "Test an outcome-oriented packaging redesign.",
      "Introduce customer proof points tied to premium adoption.",
      "Align onboarding and implementation content with the new package story."
    ],
    strategic: [
      "Watch for packaging confusion to surface as both slower growth and elevated churn.",
      "Avoid adding modules faster than the organization can explain value."
    ]
  },
  "sales efficiency": {
    immediate: [
      "Inspect rep ramp productivity and discounting patterns.",
      "Separate pipeline volume issues from qualification and enablement issues.",
      "Review multi-product deal cycles for avoidable friction."
    ],
    ninetyDay: [
      "Narrow the initial rep motion to the strongest use cases.",
      "Tighten manager-led pipeline inspection and deal qualification.",
      "Rebuild enablement around fewer, clearer product bundles."
    ],
    strategic: [
      "Watch for sales efficiency weakness to pull forward hiring without enough payback.",
      "Protect win rate while correcting the coverage model."
    ]
  },
  "healthy execution": {
    immediate: [
      "Codify the current operating cadence and leading indicators.",
      "Identify which motions are repeatable across the broader portfolio.",
      "Confirm no hidden cost or concentration risk is building underneath strong KPIs."
    ],
    ninetyDay: [
      "Translate the playbook into portfolio-wide benchmarks.",
      "Pressure-test what would break this performance if demand softened.",
      "Document the operating disciplines worth reusing in other companies."
    ],
    strategic: [
      "Use the company as a precedent engine, not just a good-news dashboard.",
      "Maintain enough investment to preserve growth quality into exit planning."
    ]
  }
} as const;

function round(value: number, digits = 1) {
  return Number(value.toFixed(digits));
}

function median(values: number[]) {
  const sorted = [...values].sort((a, b) => a - b);
  const middle = Math.floor(sorted.length / 2);
  return sorted.length % 2 === 0
    ? (sorted[middle - 1] + sorted[middle]) / 2
    : sorted[middle];
}

function average(values: number[]) {
  return values.length
    ? values.reduce((sum, value) => sum + value, 0) / values.length
    : 0;
}

function scoreCompanyState(
  company: PortfolioCompany,
  current: PortfolioCompany["current"]
) {
  let score = 0;

  const churnVariance = current.churn - company.plan.churn;
  if (churnVariance > 0.6) {
    score += round(churnVariance * 9);
  }

  const growthMiss = company.plan.growthRate - current.growthRate;
  if (growthMiss > 1.5) {
    score += round(growthMiss * 6);
  }

  const ebitdaMiss = company.plan.ebitdaMargin - current.ebitdaMargin;
  if (ebitdaMiss > 1.2) {
    score += round(ebitdaMiss * 6);
  }

  const salesEfficiencyMiss = company.plan.salesEfficiency - current.salesEfficiency;
  if (salesEfficiencyMiss > 0.08) {
    score += round(salesEfficiencyMiss * 40);
  }

  const qualitativePenalty = company.notes.filter((note) => note.sentiment === "negative").length * 4;
  score += qualitativePenalty;

  return Math.max(6, Math.min(100, round(score)));
}

export function formatMetric(metric: MetricKey, value: number) {
  if (metric === "arr") {
    return `$${value.toFixed(1)}M`;
  }

  if (metric === "salesEfficiency") {
    return value.toFixed(2);
  }

  if (metric === "nrr") {
    return `${value.toFixed(0)}%`;
  }

  return `${value.toFixed(1)}%`;
}

export function computeVariance(company: PortfolioCompany, metric: MetricKey) {
  return round(company.current[metric] - company.plan[metric]);
}

export function computeQuarterChange(company: PortfolioCompany, metric: MetricKey) {
  const first = company.trend[0][metric];
  const last = company.trend[company.trend.length - 1][metric];
  return round(last - first);
}

function buildRiskDrivers(company: PortfolioCompany): RiskDriver[] {
  const drivers: RiskDriver[] = [];
  const churnVariance = company.current.churn - company.plan.churn;
  if (churnVariance > 0.6) {
    drivers.push({
      label: "Churn above plan",
      contribution: round(churnVariance * 9),
      detail: `Churn is ${round(churnVariance)} pts above plan and ${round(computeQuarterChange(company, "churn"))} pts worse versus the start of the quarter.`
    });
  }

  const growthMiss = company.plan.growthRate - company.current.growthRate;
  if (growthMiss > 1.5) {
    drivers.push({
      label: "Growth below plan",
      contribution: round(growthMiss * 6),
      detail: `ARR growth is ${round(growthMiss)} pts below plan.`
    });
  }

  const ebitdaMiss = company.plan.ebitdaMargin - company.current.ebitdaMargin;
  if (ebitdaMiss > 1.2) {
    drivers.push({
      label: "EBITDA margin miss",
      contribution: round(ebitdaMiss * 6),
      detail: `EBITDA margin is ${round(ebitdaMiss)} pts below plan.`
    });
  }

  const salesEfficiencyMiss = company.plan.salesEfficiency - company.current.salesEfficiency;
  if (salesEfficiencyMiss > 0.08) {
    drivers.push({
      label: "Sales efficiency decline",
      contribution: round(salesEfficiencyMiss * 40),
      detail: `Sales efficiency is off plan by ${salesEfficiencyMiss.toFixed(2)} and has declined ${computeQuarterChange(company, "salesEfficiency").toFixed(2)} this quarter.`
    });
  }

  const notePenalty = company.notes.filter((note) => note.sentiment === "negative").length * 4;
  if (notePenalty > 0) {
    drivers.push({
      label: "Negative qualitative signals",
      contribution: notePenalty,
      detail: `${company.notes.filter((note) => note.sentiment === "negative").length} recent notes flagged customer or execution friction.`
    });
  }

  if (drivers.length === 0) {
    drivers.push({
      label: "Operating plan on track",
      contribution: 6,
      detail: "Current performance is generally at or above plan with supportive qualitative signals."
    });
  }

  return drivers.sort((a, b) => b.contribution - a.contribution);
}

function deriveStatus(score: number) {
  if (score >= 55) {
    return "red" as const;
  }

  if (score >= 28) {
    return "yellow" as const;
  }

  return "green" as const;
}

function summarizeNotes(company: PortfolioCompany) {
  const themeCounts = new Map<ThemeType, number>();
  company.notes.forEach((note) => {
    note.themes.forEach((theme) => {
      themeCounts.set(theme, (themeCounts.get(theme) ?? 0) + 1);
    });
  });

  const extractedThemes = [...themeCounts.entries()]
    .map(([theme, count]) => ({ theme, count }))
    .sort((a, b) => b.count - a.count);

  const topThemes = extractedThemes.slice(0, 3).map((entry) => entry.theme).join(", ");
  const noteSummary = company.notes.length
    ? `Recent notes point to ${topThemes || "steady execution"} with the strongest signals coming from ${company.notes
        .slice(0, 2)
        .map((note) => note.source.toLowerCase())
        .join(" and ")}.`
    : "No recent notes available.";

  const keyQuotes = company.notes.slice(0, 3).map((note) => note.quote);

  return { extractedThemes, noteSummary, keyQuotes };
}

function benchmarkCompany(company: PortfolioCompany) {
  const peers = portfolioCompanies.filter(
    (peer) => peer.sector === company.sector && peer.id !== company.id
  );

  if (peers.length === 0) {
    return "No same-sector peer set available yet.";
  }

  const peerMedianGrowth = median(peers.map((peer) => peer.current.growthRate));
  const peerMedianChurn = median(peers.map((peer) => peer.current.churn));
  const peerMedianMargin = median(peers.map((peer) => peer.current.ebitdaMargin));

  return `${company.name} is ${round(company.current.growthRate - peerMedianGrowth)} pts versus same-sector growth median, ${round(peerMedianChurn - company.current.churn)} pts better/worse on churn, and ${round(company.current.ebitdaMargin - peerMedianMargin)} pts versus EBITDA margin median.`;
}

function computeCompanyInsight(company: PortfolioCompany): CompanyInsight {
  const riskDrivers = buildRiskDrivers(company);
  const rawScore = riskDrivers.reduce((sum, driver) => sum + driver.contribution, 0);
  const riskScore = Math.max(6, Math.min(100, round(rawScore)));
  const status = deriveStatus(riskScore);
  const previousPoint = company.trend[company.trend.length - 2] ?? company.trend[0];
  const previousRiskScore = scoreCompanyState(company, previousPoint);
  const previousStatus = deriveStatus(previousRiskScore);
  const { extractedThemes, noteSummary, keyQuotes } = summarizeNotes(company);
  const benchmarkSummary = benchmarkCompany(company);

  const topDriver = riskDrivers[0];
  const whyFlagged = `Flagged because ${riskDrivers
    .slice(0, 3)
    .map((driver) => driver.detail.replace(/\.$/, ""))
    .join(", ")}.`;

  const diagnosis =
    company.issueType === "healthy execution"
      ? `${company.name} is outperforming plan with stable retention and supportive qualitative signals. The main opportunity is to codify repeatable operating practices for the rest of the portfolio.`
      : `${company.name} is off-track primarily due to ${topDriver.label.toLowerCase()}. Quantitative deterioration and recent notes both point to ${company.issueType} rather than an isolated reporting artifact.`;

  const varianceSummary = `Versus plan: growth ${formatMetric("growthRate", company.current.growthRate)} vs ${formatMetric("growthRate", company.plan.growthRate)}, churn ${formatMetric("churn", company.current.churn)} vs ${formatMetric("churn", company.plan.churn)}, EBITDA ${formatMetric("ebitdaMargin", company.current.ebitdaMargin)} vs ${formatMetric("ebitdaMargin", company.plan.ebitdaMargin)}.`;

  const playbook = issuePlaybooks[company.issueType];
  const precedentMatches = findSimilarPrecedentsForCompany(company).slice(0, 2);
  const rationale = precedentMatches.length
    ? `Recommended because current metrics, recent notes, and similar actions at ${precedentMatches
        .map((precedent) => precedent.company)
        .join(" and ")} point to the same root-cause pattern.`
    : "Recommended based on plan variance, trend deterioration, and note themes.";
  const metricNarrative = `${company.name} is under pressure because growth is ${round(company.plan.growthRate - company.current.growthRate)} pts below plan, churn is ${round(company.current.churn - company.plan.churn)} pts above plan, and EBITDA margin is ${round(company.plan.ebitdaMargin - company.current.ebitdaMargin)} pts below plan.`;
  const qualitativeNarrative = company.notes.length
    ? `Recent notes suggest ${extractedThemes
        .slice(0, 3)
        .map((theme) => theme.theme)
        .join(", ")}.`
    : "Recent qualitative signals are limited.";
  const precedentNarrative = precedentMatches.length
    ? `This pattern matches ${precedentMatches
        .map((precedent) => precedent.company)
        .join(" and ")} where similar interventions improved the operating trajectory.`
    : "Comparable internal precedents are limited.";
  const actionBasis = `Based on variance vs plan, quarterly KPI deterioration, qualitative note themes, and precedent matches.`;

  return {
    company,
    status,
    previousStatus,
    riskScore,
    previousRiskScore,
    topIssue: topDriver.label,
    whyFlagged,
    diagnosis,
    benchmarkSummary,
    varianceSummary,
    noteSummary,
    actionBasis,
    metricNarrative,
    qualitativeNarrative,
    precedentNarrative,
    extractedThemes,
    keyQuotes,
    riskDrivers,
    recommendedActions: {
      immediate: [...playbook.immediate],
      ninetyDay: [...playbook.ninetyDay],
      strategic: [...playbook.strategic],
      rationale
    }
  };
}

export function getCompanyInsight(companyId: string): CompanyInsight | undefined {
  const company = portfolioCompanies.find((entry) => entry.id === companyId);

  if (!company) {
    return undefined;
  }

  return computeCompanyInsight(company);
}

export function getPortfolioInsights() {
  return portfolioCompanies
    .map((company) => getCompanyInsight(company.id)!)
    .sort((a, b) => b.riskScore - a.riskScore);
}

export function getPortfolioSummary(): PortfolioSummary {
  const insights = getPortfolioInsights();
  const statusCounts = [
    { status: "red" as const, count: insights.filter((insight) => insight.status === "red").length },
    {
      status: "yellow" as const,
      count: insights.filter((insight) => insight.status === "yellow").length
    },
    {
      status: "green" as const,
      count: insights.filter((insight) => insight.status === "green").length
    }
  ];

  const sectorRisk = [...new Set(insights.map((insight) => insight.company.sector))]
    .map((sector) => {
      const sectorInsights = insights.filter((insight) => insight.company.sector === sector);
      return {
        sector,
        avgRisk: round(average(sectorInsights.map((insight) => insight.riskScore))),
        companyCount: sectorInsights.length,
        redCount: sectorInsights.filter((insight) => insight.status === "red").length,
        companies: sectorInsights.map((insight) => insight.company.name)
      };
    })
    .sort((a, b) => b.avgRisk - a.avgRisk);

  const issueConcentration = [...new Set(insights.map((insight) => insight.company.issueType))]
    .map((issueType) => ({
      issueType,
      count: insights.filter((insight) => insight.company.issueType === issueType).length
    }))
    .sort((a, b) => b.count - a.count);

  const planGap = insights
    .map((insight) => ({
      company: insight.company.name,
      growthGap: round(insight.company.current.growthRate - insight.company.plan.growthRate),
      churnGap: round(insight.company.current.churn - insight.company.plan.churn),
      ebitdaGap: round(insight.company.current.ebitdaMargin - insight.company.plan.ebitdaMargin),
      riskScore: insight.riskScore,
      status: insight.status
    }))
    .sort((a, b) => b.riskScore - a.riskScore);

  const portfolioKpis = {
    totalArr: round(insights.reduce((sum, insight) => sum + insight.company.current.arr, 0)),
    avgGrowth: round(average(insights.map((insight) => insight.company.current.growthRate))),
    avgChurn: round(average(insights.map((insight) => insight.company.current.churn))),
    avgEbitdaMargin: round(average(insights.map((insight) => insight.company.current.ebitdaMargin))),
    averageRisk: round(average(insights.map((insight) => insight.riskScore)))
  };

  const arrExposureByStatus = (["red", "yellow", "green"] as const).map((status) => ({
    status,
    arr: round(
      insights
        .filter((insight) => insight.status === status)
        .reduce((sum, insight) => sum + insight.company.current.arr, 0)
    )
  }));

  const changeLog = insights
    .map((insight) => {
      const riskDelta = round(insight.riskScore - insight.previousRiskScore);
      const biggestDriver = insight.riskDrivers[0];
      const movedStatus = insight.previousStatus !== insight.status;
      const summary = movedStatus
        ? `${insight.company.name} moved from ${insight.previousStatus} to ${insight.status} driven by ${biggestDriver.label.toLowerCase()}.`
        : `${insight.company.name} ${riskDelta > 0 ? "worsened" : "improved"} by ${Math.abs(riskDelta)} risk points as ${biggestDriver.label.toLowerCase()} ${riskDelta > 0 ? "intensified" : "eased"}.`;

      return {
        company: insight.company.name,
        status: insight.status,
        previousStatus: insight.previousStatus,
        riskDelta,
        summary
      };
    })
    .sort((a, b) => Math.abs(b.riskDelta) - Math.abs(a.riskDelta))
    .slice(0, 5);

  return {
    statusCounts,
    sectorRisk,
    issueConcentration,
    planGap,
    portfolioKpis,
    arrExposureByStatus,
    changeLog
  };
}

function scorePrecedent(company: PortfolioCompany, precedent: PrecedentCase) {
  let score = 0;
  const reasons: string[] = [];

  if (company.issueType === precedent.issueType) {
    score += 45;
    reasons.push("same issue type");
  }

  if (company.sector === precedent.sector) {
    score += 18;
    reasons.push("same sector");
  }

  if (company.businessModel === precedent.businessModel) {
    score += 12;
    reasons.push("similar business model");
  }

  if (company.ownershipStage === precedent.stage) {
    score += 10;
    reasons.push("same ownership stage");
  }

  const metricPatternSignals = [
    company.current.churn > company.plan.churn ? "churn" : "",
    company.current.ebitdaMargin < company.plan.ebitdaMargin ? "margin" : "",
    company.current.salesEfficiency < company.plan.salesEfficiency ? "sales" : "",
    company.current.upsellRate < company.plan.upsellRate ? "pricing" : ""
  ].filter(Boolean);

  const overlappingPattern = precedent.tags.filter((tag) =>
    metricPatternSignals.some((signal) => tag.includes(signal))
  ).length;
  if (overlappingPattern > 0) {
    score += overlappingPattern * 6;
    reasons.push("matching metric pattern");
  }

  return {
    score,
    whySimilar: reasons.length
      ? `Relevant because of ${reasons.join(", ")}.`
      : "Relevant because the situation shares several adjacent operating signals."
  };
}

function findSimilarPrecedentsForCompany(company: PortfolioCompany): SimilarCase[] {
  return precedentCases
    .map((precedent) => {
      const result = scorePrecedent(company, precedent);
      return { ...precedent, ...result };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, 4);
}

export function findSimilarPrecedents(companyId: string): SimilarCase[] {
  const company = portfolioCompanies.find((entry) => entry.id === companyId);
  if (!company) {
    return [];
  }

  return findSimilarPrecedentsForCompany(company);
}

function normalizeCompanyName(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
}

export function getUploadPreview(
  companyName: string,
  overrides: Partial<PortfolioCompany["current"]>
) {
  const match = portfolioCompanies.find(
    (company) => normalizeCompanyName(company.name) === normalizeCompanyName(companyName)
  );

  if (!match) {
    return undefined;
  }

  const previewCompany: PortfolioCompany = {
    ...match,
    current: {
      ...match.current,
      ...overrides
    },
    trend: [
      ...match.trend.slice(0, -1),
      {
        ...match.trend[match.trend.length - 1],
        ...overrides
      }
    ]
  };

  const currentInsight = computeCompanyInsight(match);
  const previewInsight = computeCompanyInsight(previewCompany);

  return {
    previewInsight,
    impact: {
      matchedCompanyId: match.id,
      matchedCompanyName: match.name,
      currentRiskScore: currentInsight.riskScore,
      updatedRiskScore: previewInsight.riskScore,
      riskDelta: round(previewInsight.riskScore - currentInsight.riskScore),
      currentStatus: currentInsight.status,
      updatedStatus: previewInsight.status
    }
  };
}

export function generateMemo(companyId: string, type: MemoDraft["type"]): MemoDraft | undefined {
  const insight = getCompanyInsight(companyId);
  if (!insight) {
    return undefined;
  }

  const precedents = findSimilarPrecedents(companyId).slice(0, 2);
  const implication =
    insight.status === "green"
      ? "If execution holds, the business should support an upgraded exit narrative built around durable retention and disciplined margin conversion."
      : "If unresolved, the current trend would pressure the next 12-month plan and reduce confidence in the underwriting bridge to exit.";

  return {
    title: `${insight.company.name} ${type}`,
    type,
    generatedAt: new Date().toISOString(),
    sections: [
      {
        heading: "Executive Summary",
        body: `${insight.company.name} is currently ${insight.status.toUpperCase()} with a risk score of ${insight.riskScore}. ${insight.diagnosis}`
      },
      {
        heading: "What Changed",
        body: `${insight.varianceSummary} Quarter-to-date change includes ${computeQuarterChange(insight.company, "growthRate")} pts in growth, ${computeQuarterChange(insight.company, "churn")} pts in churn, and ${computeQuarterChange(insight.company, "ebitdaMargin")} pts in EBITDA margin.`
      },
      {
        heading: "Key Risks",
        body: `${insight.whyFlagged} Qualitative notes suggest ${insight.extractedThemes
          .slice(0, 3)
          .map((theme) => theme.theme)
          .join(", ")}.`
      },
      {
        heading: "Key Growth Levers",
        body: insight.recommendedActions.immediate
          .slice(0, 2)
          .concat(insight.recommendedActions.ninetyDay.slice(0, 1))
          .join(" ")
      },
      {
        heading: "Recommended Actions",
        body: `${insight.recommendedActions.rationale} Immediate focus: ${insight.recommendedActions.immediate.join(
          " "
        )} Next 90 days: ${insight.recommendedActions.ninetyDay.join(" ")}`
      },
      {
        heading: "12-Month Implication",
        body: implication
      },
      {
        heading: "3-Year Exit Impact",
        body: precedents.length
          ? `Comparable actions in ${precedents
              .map((precedent) => precedent.company)
              .join(" and ")} improved operating trajectories within ${precedents
              .map((precedent) => precedent.timeframeMonths)
              .join(" and ")} months, suggesting credible upside if the playbook is executed with pace.`
          : "Comparable precedent data is limited, so exit impact remains directional rather than benchmarked."
      }
    ]
  };
}
