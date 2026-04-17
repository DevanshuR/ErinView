export type Status = "red" | "yellow" | "green";

export type MetricKey =
  | "arr"
  | "growthRate"
  | "churn"
  | "grossMargin"
  | "ebitdaMargin"
  | "nrr"
  | "upsellRate"
  | "salesEfficiency";

export type ThemeType =
  | "growth levers"
  | "risk factors"
  | "org / people"
  | "pricing / packaging"
  | "customer sentiment"
  | "execution blockers";

export type IssueType =
  | "churn spike"
  | "slowing growth"
  | "margin compression"
  | "pricing / packaging"
  | "sales efficiency"
  | "healthy execution";

export interface MetricSnapshot {
  arr: number;
  growthRate: number;
  churn: number;
  grossMargin: number;
  ebitdaMargin: number;
  nrr: number;
  upsellRate: number;
  salesEfficiency: number;
}

export interface TrendPoint extends MetricSnapshot {
  month: string;
}

export interface CompanyNote {
  id: string;
  date: string;
  source: "Board meeting" | "Customer call" | "Operating review" | "Management check-in";
  text: string;
  themes: ThemeType[];
  sentiment: "positive" | "mixed" | "negative";
  quote: string;
}

export interface PortfolioCompany {
  id: string;
  name: string;
  sector: string;
  businessModel: string;
  holdPeriodYears: number;
  ownershipStage: "Platform" | "Add-on" | "Exit prep";
  issueType: IssueType;
  description: string;
  current: MetricSnapshot;
  plan: MetricSnapshot;
  trend: TrendPoint[];
  notes: CompanyNote[];
}

export interface PrecedentCase {
  id: string;
  company: string;
  sector: string;
  businessModel: string;
  issueType: IssueType;
  stage: PortfolioCompany["ownershipStage"];
  context: string;
  metricPattern: string[];
  actionTaken: string[];
  outcome: string;
  timeframeMonths: number;
  tags: string[];
}

export interface IngestionMapping {
  normalizedKey: MetricKey;
  sourceField: string;
  assumption?: string;
}

export interface IngestionResult {
  companyName: string;
  schemaDetected: string;
  mappings: IngestionMapping[];
  assumptions: string[];
  normalizedMetrics: Partial<MetricSnapshot>;
  missingFields: MetricKey[];
  standardizedAt: string;
}

export interface UploadImpact {
  matchedCompanyId: string | null;
  matchedCompanyName: string | null;
  currentRiskScore: number | null;
  updatedRiskScore: number | null;
  riskDelta: number | null;
  currentStatus: Status | null;
  updatedStatus: Status | null;
}

export interface RiskDriver {
  label: string;
  contribution: number;
  detail: string;
}

export interface CompanyInsight {
  company: PortfolioCompany;
  status: Status;
  previousStatus: Status;
  riskScore: number;
  previousRiskScore: number;
  topIssue: string;
  whyFlagged: string;
  diagnosis: string;
  benchmarkSummary: string;
  varianceSummary: string;
  noteSummary: string;
  actionBasis: string;
  metricNarrative: string;
  qualitativeNarrative: string;
  precedentNarrative: string;
  extractedThemes: Array<{ theme: ThemeType; count: number }>;
  keyQuotes: string[];
  riskDrivers: RiskDriver[];
  recommendedActions: {
    immediate: string[];
    ninetyDay: string[];
    strategic: string[];
    rationale: string;
  };
}

export interface PortfolioSummary {
  statusCounts: Array<{ status: Status; count: number }>;
  sectorRisk: Array<{
    sector: string;
    avgRisk: number;
    companyCount: number;
    redCount: number;
    companies: string[];
  }>;
  issueConcentration: Array<{ issueType: string; count: number }>;
  planGap: Array<{
    company: string;
    growthGap: number;
    churnGap: number;
    ebitdaGap: number;
    riskScore: number;
    status: Status;
  }>;
  portfolioKpis: {
    totalArr: number;
    avgGrowth: number;
    avgChurn: number;
    avgEbitdaMargin: number;
    averageRisk: number;
  };
  arrExposureByStatus: Array<{ status: Status; arr: number }>;
  changeLog: Array<{
    company: string;
    status: Status;
    previousStatus: Status;
    riskDelta: number;
    summary: string;
  }>;
}

export interface SimilarCase extends PrecedentCase {
  score: number;
  whySimilar: string;
}

export interface MemoDraft {
  title: string;
  type: "Operating Review Memo" | "Investment Committee Memo";
  generatedAt: string;
  sections: Array<{ heading: string; body: string }>;
}

export interface UploadAnalysisResponse {
  ingestion: IngestionResult & { filename: string };
  impact: UploadImpact;
  previewInsight?: CompanyInsight;
}
