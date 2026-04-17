import assert from "node:assert/strict";
import test from "node:test";
import {
  findSimilarPrecedents,
  generateMemo,
  getCompanyInsight,
  getPortfolioInsights,
  getPortfolioSummary
} from "@/lib/analytics";

test("portfolio prioritization returns Aurora Cloud in top priority cohort", () => {
  const insights = getPortfolioInsights();
  assert.equal(insights[0].company.id, "aurora-cloud");
  assert.equal(insights[0].status, "red");
});

test("precedent matching returns relevant churn precedent", () => {
  const matches = findSimilarPrecedents("aurora-cloud");
  assert.ok(matches.length >= 2);
  assert.equal(matches[0].issueType, "churn spike");
});

test("memo generation produces all required sections", () => {
  const memo = generateMemo("aurora-cloud", "Operating Review Memo");
  assert.ok(memo);
  assert.equal(memo?.sections.length, 7);
});

test("company insight includes explainable rationale", () => {
  const insight = getCompanyInsight("northstar-pay");
  assert.ok(insight?.whyFlagged.includes("Flagged because"));
  assert.ok(insight?.recommendedActions.rationale.includes("Recommended because"));
});

test("portfolio summary aggregates overview visualization data", () => {
  const summary = getPortfolioSummary();
  assert.equal(summary.statusCounts.reduce((sum, entry) => sum + entry.count, 0), 10);
  assert.ok(summary.sectorRisk.length >= 4);
  assert.ok(summary.portfolioKpis.totalArr > 800);
});
