import { PortfolioCompany, PrecedentCase } from "@/lib/types";

export const portfolioCompanies: PortfolioCompany[] = [
  {
    id: "aurora-cloud",
    name: "Aurora Cloud",
    sector: "Software",
    businessModel: "Vertical SaaS",
    holdPeriodYears: 2.8,
    ownershipStage: "Platform",
    issueType: "churn spike",
    description: "Workflow software for field service contractors with a strong mid-market base.",
    current: {
      arr: 84.2,
      growthRate: 19.4,
      churn: 9.1,
      grossMargin: 76.2,
      ebitdaMargin: 18.3,
      nrr: 102,
      upsellRate: 8.1,
      salesEfficiency: 0.83
    },
    plan: {
      arr: 87.5,
      growthRate: 27.5,
      churn: 6.2,
      grossMargin: 78,
      ebitdaMargin: 22.5,
      nrr: 109,
      upsellRate: 11.4,
      salesEfficiency: 1.05
    },
    trend: [
      { month: "Jan", arr: 79.4, growthRate: 24.9, churn: 6.3, grossMargin: 77.8, ebitdaMargin: 21.8, nrr: 108, upsellRate: 10.7, salesEfficiency: 1.02 },
      { month: "Feb", arr: 81.1, growthRate: 23.1, churn: 7.2, grossMargin: 77.4, ebitdaMargin: 20.8, nrr: 106, upsellRate: 9.8, salesEfficiency: 0.96 },
      { month: "Mar", arr: 82.7, growthRate: 21.5, churn: 8.1, grossMargin: 76.9, ebitdaMargin: 19.5, nrr: 104, upsellRate: 8.8, salesEfficiency: 0.9 },
      { month: "Apr", arr: 84.2, growthRate: 19.4, churn: 9.1, grossMargin: 76.2, ebitdaMargin: 18.3, nrr: 102, upsellRate: 8.1, salesEfficiency: 0.83 }
    ],
    notes: [
      {
        id: "ac-1",
        date: "2026-03-28",
        source: "Board meeting",
        text: "Management noted rising support tickets and onboarding delays after the January enterprise packaging refresh. CS leaders believe confusion around usage tiers is driving expansion hesitancy.",
        themes: ["pricing / packaging", "execution blockers", "customer sentiment"],
        sentiment: "negative",
        quote: "Customers understand the product value, but they do not understand the new packaging."
      },
      {
        id: "ac-2",
        date: "2026-04-04",
        source: "Customer call",
        text: "Two enterprise accounts described implementation as more complex than expected and said the new onboarding handoff between sales and CS feels inconsistent.",
        themes: ["customer sentiment", "execution blockers"],
        sentiment: "negative",
        quote: "The product works, but the first 45 days feel messy."
      },
      {
        id: "ac-3",
        date: "2026-04-08",
        source: "Operating review",
        text: "CRO highlighted lower upsell conversion in mid-market cohorts and asked for a churn recovery dashboard by segment.",
        themes: ["growth levers", "risk factors"],
        sentiment: "mixed",
        quote: "We need to know whether churn is a packaging issue or an onboarding issue by cohort."
      }
    ]
  },
  {
    id: "northstar-pay",
    name: "Northstar Pay",
    sector: "Fintech",
    businessModel: "Payments SaaS",
    holdPeriodYears: 4.1,
    ownershipStage: "Exit prep",
    issueType: "margin compression",
    description: "B2B payments and AP automation platform serving multi-site healthcare groups.",
    current: {
      arr: 126.4,
      growthRate: 17.1,
      churn: 4.1,
      grossMargin: 61.8,
      ebitdaMargin: 9.4,
      nrr: 111,
      upsellRate: 13.7,
      salesEfficiency: 0.94
    },
    plan: {
      arr: 129.8,
      growthRate: 20.2,
      churn: 3.7,
      grossMargin: 66.1,
      ebitdaMargin: 15.8,
      nrr: 113,
      upsellRate: 15.1,
      salesEfficiency: 1.02
    },
    trend: [
      { month: "Jan", arr: 121.5, growthRate: 20.8, churn: 3.8, grossMargin: 65.9, ebitdaMargin: 14.7, nrr: 114, upsellRate: 15.4, salesEfficiency: 1.04 },
      { month: "Feb", arr: 123.1, growthRate: 19.8, churn: 3.9, grossMargin: 64.8, ebitdaMargin: 13.4, nrr: 113, upsellRate: 14.8, salesEfficiency: 0.99 },
      { month: "Mar", arr: 124.6, growthRate: 18.2, churn: 4, grossMargin: 63.2, ebitdaMargin: 11.6, nrr: 112, upsellRate: 14.1, salesEfficiency: 0.97 },
      { month: "Apr", arr: 126.4, growthRate: 17.1, churn: 4.1, grossMargin: 61.8, ebitdaMargin: 9.4, nrr: 111, upsellRate: 13.7, salesEfficiency: 0.94 }
    ],
    notes: [
      {
        id: "np-1",
        date: "2026-03-30",
        source: "Operating review",
        text: "Gross margin pressure is coming from implementation overruns and elevated processor costs on newly won large accounts.",
        themes: ["risk factors", "execution blockers"],
        sentiment: "negative",
        quote: "We are winning larger deals, but onboarding cost to serve is materially above underwriting."
      },
      {
        id: "np-2",
        date: "2026-04-05",
        source: "Management check-in",
        text: "CFO said expense discipline is acceptable, but services delivery staffing has not yet adjusted to the enterprise mix shift.",
        themes: ["org / people", "execution blockers"],
        sentiment: "mixed",
        quote: "The revenue mix improved faster than the delivery model."
      }
    ]
  },
  {
    id: "lattice-media",
    name: "Lattice Media",
    sector: "Media",
    businessModel: "Subscription Content",
    holdPeriodYears: 1.9,
    ownershipStage: "Platform",
    issueType: "slowing growth",
    description: "Digital media subscription platform focused on professional communities.",
    current: {
      arr: 68.7,
      growthRate: 11.8,
      churn: 6.8,
      grossMargin: 71.3,
      ebitdaMargin: 12.7,
      nrr: 101,
      upsellRate: 6.4,
      salesEfficiency: 0.69
    },
    plan: {
      arr: 72.1,
      growthRate: 18.6,
      churn: 5.7,
      grossMargin: 72.4,
      ebitdaMargin: 14.1,
      nrr: 104,
      upsellRate: 8.2,
      salesEfficiency: 0.88
    },
    trend: [
      { month: "Jan", arr: 65.9, growthRate: 16.4, churn: 5.6, grossMargin: 72.4, ebitdaMargin: 14.5, nrr: 104, upsellRate: 7.9, salesEfficiency: 0.86 },
      { month: "Feb", arr: 66.8, growthRate: 14.9, churn: 6.1, grossMargin: 72.1, ebitdaMargin: 13.9, nrr: 103, upsellRate: 7.2, salesEfficiency: 0.79 },
      { month: "Mar", arr: 67.6, growthRate: 13.2, churn: 6.5, grossMargin: 71.8, ebitdaMargin: 13.2, nrr: 102, upsellRate: 6.8, salesEfficiency: 0.74 },
      { month: "Apr", arr: 68.7, growthRate: 11.8, churn: 6.8, grossMargin: 71.3, ebitdaMargin: 12.7, nrr: 101, upsellRate: 6.4, salesEfficiency: 0.69 }
    ],
    notes: [
      {
        id: "lm-1",
        date: "2026-03-21",
        source: "Board meeting",
        text: "The new premium bundle is underpenetrating, and organic lead flow from community referrals is softer than expected.",
        themes: ["growth levers", "pricing / packaging", "risk factors"],
        sentiment: "mixed",
        quote: "We have a good product story, but the premium upsell message is not landing."
      },
      {
        id: "lm-2",
        date: "2026-04-06",
        source: "Customer call",
        text: "Subscribers like the content but are unclear on the difference between standard and premium membership benefits.",
        themes: ["pricing / packaging", "customer sentiment"],
        sentiment: "mixed",
        quote: "Premium feels like a nice-to-have instead of a must-have."
      }
    ]
  },
  {
    id: "summit-learning",
    name: "Summit Learning",
    sector: "Education",
    businessModel: "EdTech SaaS",
    holdPeriodYears: 3.3,
    ownershipStage: "Platform",
    issueType: "pricing / packaging",
    description: "Learning management and student engagement software for vocational programs.",
    current: {
      arr: 54.9,
      growthRate: 15.6,
      churn: 5.4,
      grossMargin: 69.8,
      ebitdaMargin: 16.1,
      nrr: 104,
      upsellRate: 7.5,
      salesEfficiency: 0.91
    },
    plan: {
      arr: 56.2,
      growthRate: 17.8,
      churn: 4.8,
      grossMargin: 70.1,
      ebitdaMargin: 17.3,
      nrr: 106,
      upsellRate: 10.2,
      salesEfficiency: 0.95
    },
    trend: [
      { month: "Jan", arr: 52.8, growthRate: 17.9, churn: 4.9, grossMargin: 70.2, ebitdaMargin: 17.6, nrr: 106, upsellRate: 9.9, salesEfficiency: 0.96 },
      { month: "Feb", arr: 53.3, growthRate: 17.3, churn: 5.1, grossMargin: 70, ebitdaMargin: 17.1, nrr: 105, upsellRate: 8.8, salesEfficiency: 0.94 },
      { month: "Mar", arr: 54.1, growthRate: 16.3, churn: 5.2, grossMargin: 69.9, ebitdaMargin: 16.8, nrr: 105, upsellRate: 8, salesEfficiency: 0.93 },
      { month: "Apr", arr: 54.9, growthRate: 15.6, churn: 5.4, grossMargin: 69.8, ebitdaMargin: 16.1, nrr: 104, upsellRate: 7.5, salesEfficiency: 0.91 }
    ],
    notes: [
      {
        id: "sl-1",
        date: "2026-03-29",
        source: "Operating review",
        text: "Management introduced a new district-level bundle, but field feedback suggests schools are confused about included analytics features.",
        themes: ["pricing / packaging", "execution blockers"],
        sentiment: "mixed",
        quote: "Our packaging is not wrong, but the packaging story is too hard to explain."
      }
    ]
  },
  {
    id: "harbor-health",
    name: "Harbor Health Services",
    sector: "Services",
    businessModel: "Tech-enabled Services",
    holdPeriodYears: 5.2,
    ownershipStage: "Exit prep",
    issueType: "healthy execution",
    description: "Revenue cycle management and patient support services for specialty providers.",
    current: {
      arr: 142.6,
      growthRate: 23.5,
      churn: 2.4,
      grossMargin: 58.1,
      ebitdaMargin: 24.7,
      nrr: 116,
      upsellRate: 14.8,
      salesEfficiency: 1.19
    },
    plan: {
      arr: 141.9,
      growthRate: 22.4,
      churn: 2.7,
      grossMargin: 57.6,
      ebitdaMargin: 23.9,
      nrr: 114,
      upsellRate: 13.2,
      salesEfficiency: 1.11
    },
    trend: [
      { month: "Jan", arr: 136.4, growthRate: 20.1, churn: 2.9, grossMargin: 56.7, ebitdaMargin: 22.1, nrr: 113, upsellRate: 12.5, salesEfficiency: 1.08 },
      { month: "Feb", arr: 138.3, growthRate: 21.4, churn: 2.8, grossMargin: 57.2, ebitdaMargin: 23.1, nrr: 114, upsellRate: 13.4, salesEfficiency: 1.13 },
      { month: "Mar", arr: 140.5, growthRate: 22.6, churn: 2.6, grossMargin: 57.8, ebitdaMargin: 24, nrr: 115, upsellRate: 14.1, salesEfficiency: 1.16 },
      { month: "Apr", arr: 142.6, growthRate: 23.5, churn: 2.4, grossMargin: 58.1, ebitdaMargin: 24.7, nrr: 116, upsellRate: 14.8, salesEfficiency: 1.19 }
    ],
    notes: [
      {
        id: "hh-1",
        date: "2026-04-07",
        source: "Board meeting",
        text: "Cross-sell into patient outreach continues to outperform plan, and customer satisfaction scores remain strong.",
        themes: ["growth levers", "customer sentiment"],
        sentiment: "positive",
        quote: "This is a good example of disciplined operational scaling."
      }
    ]
  },
  {
    id: "vector-grid",
    name: "Vector Grid",
    sector: "Software",
    businessModel: "Infrastructure SaaS",
    holdPeriodYears: 1.4,
    ownershipStage: "Add-on",
    issueType: "sales efficiency",
    description: "Observability and cloud cost platform for digital-native enterprises.",
    current: {
      arr: 97.8,
      growthRate: 28.4,
      churn: 4.9,
      grossMargin: 81.4,
      ebitdaMargin: 7.2,
      nrr: 113,
      upsellRate: 12.6,
      salesEfficiency: 0.63
    },
    plan: {
      arr: 100.6,
      growthRate: 31.5,
      churn: 4.4,
      grossMargin: 82.2,
      ebitdaMargin: 9.7,
      nrr: 115,
      upsellRate: 13.3,
      salesEfficiency: 0.88
    },
    trend: [
      { month: "Jan", arr: 92.1, growthRate: 31.9, churn: 4.2, grossMargin: 82.4, ebitdaMargin: 10.4, nrr: 115, upsellRate: 13.5, salesEfficiency: 0.87 },
      { month: "Feb", arr: 94.2, growthRate: 30.6, churn: 4.4, grossMargin: 82.1, ebitdaMargin: 9.4, nrr: 114, upsellRate: 13.1, salesEfficiency: 0.78 },
      { month: "Mar", arr: 96.1, growthRate: 29.3, churn: 4.6, grossMargin: 81.8, ebitdaMargin: 8.3, nrr: 114, upsellRate: 12.9, salesEfficiency: 0.7 },
      { month: "Apr", arr: 97.8, growthRate: 28.4, churn: 4.9, grossMargin: 81.4, ebitdaMargin: 7.2, nrr: 113, upsellRate: 12.6, salesEfficiency: 0.63 }
    ],
    notes: [
      {
        id: "vg-1",
        date: "2026-04-02",
        source: "Management check-in",
        text: "Pipeline quality is okay, but ramped AEs are taking longer to close multi-product deals and discounting is rising to hit volume targets.",
        themes: ["org / people", "growth levers", "risk factors"],
        sentiment: "mixed",
        quote: "We are adding reps faster than we are sharpening the sales motion."
      }
    ]
  },
  {
    id: "cinder-ops",
    name: "Cinder Ops",
    sector: "Services",
    businessModel: "Industrial Services",
    holdPeriodYears: 2.2,
    ownershipStage: "Platform",
    issueType: "margin compression",
    description: "Inspection and compliance services platform for distributed industrial sites.",
    current: {
      arr: 73.1,
      growthRate: 13.7,
      churn: 3.3,
      grossMargin: 43.6,
      ebitdaMargin: 11.2,
      nrr: 107,
      upsellRate: 9.6,
      salesEfficiency: 0.98
    },
    plan: {
      arr: 74.4,
      growthRate: 15.1,
      churn: 3.1,
      grossMargin: 47.8,
      ebitdaMargin: 15.6,
      nrr: 108,
      upsellRate: 10.1,
      salesEfficiency: 1.01
    },
    trend: [
      { month: "Jan", arr: 70.3, growthRate: 15.4, churn: 3, grossMargin: 47.2, ebitdaMargin: 15, nrr: 108, upsellRate: 10.4, salesEfficiency: 1.02 },
      { month: "Feb", arr: 71.1, growthRate: 14.9, churn: 3.1, grossMargin: 46.1, ebitdaMargin: 13.9, nrr: 108, upsellRate: 10.2, salesEfficiency: 1 },
      { month: "Mar", arr: 72.2, growthRate: 14.2, churn: 3.2, grossMargin: 44.7, ebitdaMargin: 12.5, nrr: 107, upsellRate: 9.8, salesEfficiency: 0.99 },
      { month: "Apr", arr: 73.1, growthRate: 13.7, churn: 3.3, grossMargin: 43.6, ebitdaMargin: 11.2, nrr: 107, upsellRate: 9.6, salesEfficiency: 0.98 }
    ],
    notes: [
      {
        id: "co-1",
        date: "2026-04-03",
        source: "Operating review",
        text: "Technician overtime and dispatch inefficiency remain the main causes of margin pressure despite solid retention.",
        themes: ["execution blockers", "risk factors"],
        sentiment: "negative",
        quote: "The issue is not demand. The issue is field productivity."
      }
    ]
  },
  {
    id: "meridian-edu",
    name: "Meridian Education",
    sector: "Education",
    businessModel: "Career Services Platform",
    holdPeriodYears: 3.8,
    ownershipStage: "Platform",
    issueType: "slowing growth",
    description: "Enrollment marketing and employer matching platform for career colleges.",
    current: {
      arr: 61.3,
      growthRate: 9.8,
      churn: 7,
      grossMargin: 63.2,
      ebitdaMargin: 10.6,
      nrr: 99,
      upsellRate: 5.2,
      salesEfficiency: 0.71
    },
    plan: {
      arr: 64.9,
      growthRate: 15.3,
      churn: 5.9,
      grossMargin: 64.4,
      ebitdaMargin: 12.8,
      nrr: 102,
      upsellRate: 6.7,
      salesEfficiency: 0.82
    },
    trend: [
      { month: "Jan", arr: 58.9, growthRate: 13.6, churn: 6.1, grossMargin: 64.2, ebitdaMargin: 12.6, nrr: 102, upsellRate: 6.4, salesEfficiency: 0.8 },
      { month: "Feb", arr: 59.6, growthRate: 12.1, churn: 6.5, grossMargin: 63.8, ebitdaMargin: 11.9, nrr: 101, upsellRate: 6, salesEfficiency: 0.77 },
      { month: "Mar", arr: 60.5, growthRate: 10.9, churn: 6.8, grossMargin: 63.5, ebitdaMargin: 11.2, nrr: 100, upsellRate: 5.6, salesEfficiency: 0.74 },
      { month: "Apr", arr: 61.3, growthRate: 9.8, churn: 7, grossMargin: 63.2, ebitdaMargin: 10.6, nrr: 99, upsellRate: 5.2, salesEfficiency: 0.71 }
    ],
    notes: [
      {
        id: "me-1",
        date: "2026-04-01",
        source: "Board meeting",
        text: "Admissions leaders say lead quality has softened and school operators are pushing back on pricing for the employer matching module.",
        themes: ["pricing / packaging", "growth levers", "customer sentiment"],
        sentiment: "negative",
        quote: "Customers like the platform, but they are questioning whether the new module is worth the price."
      }
    ]
  },
  {
    id: "atlas-commerce",
    name: "Atlas Commerce",
    sector: "Software",
    businessModel: "Commerce Enablement SaaS",
    holdPeriodYears: 2.5,
    ownershipStage: "Platform",
    issueType: "pricing / packaging",
    description: "B2B commerce infrastructure and merchandising tools for specialty retailers.",
    current: {
      arr: 88.4,
      growthRate: 18.7,
      churn: 5.8,
      grossMargin: 79.3,
      ebitdaMargin: 13.8,
      nrr: 104,
      upsellRate: 7.2,
      salesEfficiency: 0.87
    },
    plan: {
      arr: 90.2,
      growthRate: 21.1,
      churn: 5.1,
      grossMargin: 80.1,
      ebitdaMargin: 15.2,
      nrr: 106,
      upsellRate: 9.4,
      salesEfficiency: 0.92
    },
    trend: [
      { month: "Jan", arr: 84.6, growthRate: 21.9, churn: 5.1, grossMargin: 80.2, ebitdaMargin: 15.1, nrr: 106, upsellRate: 9.5, salesEfficiency: 0.94 },
      { month: "Feb", arr: 85.7, growthRate: 20.7, churn: 5.3, grossMargin: 79.9, ebitdaMargin: 14.7, nrr: 105, upsellRate: 8.6, salesEfficiency: 0.92 },
      { month: "Mar", arr: 87, growthRate: 19.6, churn: 5.5, grossMargin: 79.6, ebitdaMargin: 14.3, nrr: 105, upsellRate: 7.9, salesEfficiency: 0.89 },
      { month: "Apr", arr: 88.4, growthRate: 18.7, churn: 5.8, grossMargin: 79.3, ebitdaMargin: 13.8, nrr: 104, upsellRate: 7.2, salesEfficiency: 0.87 }
    ],
    notes: [
      {
        id: "at-1",
        date: "2026-04-09",
        source: "Customer call",
        text: "Merchants appreciate the core platform but said premium merchandising add-ons are priced like standalone modules while delivering limited immediate ROI.",
        themes: ["pricing / packaging", "customer sentiment"],
        sentiment: "mixed",
        quote: "The product is useful, but the add-on story feels ahead of the value realization."
      }
    ]
  },
  {
    id: "beacon-broadband",
    name: "Beacon Broadband",
    sector: "Media",
    businessModel: "Connectivity Services",
    holdPeriodYears: 4.6,
    ownershipStage: "Exit prep",
    issueType: "healthy execution",
    description: "Regional broadband platform with SMB and municipal connectivity contracts.",
    current: {
      arr: 109.5,
      growthRate: 16.9,
      churn: 2.8,
      grossMargin: 54.7,
      ebitdaMargin: 27.1,
      nrr: 112,
      upsellRate: 12.2,
      salesEfficiency: 1.08
    },
    plan: {
      arr: 108.8,
      growthRate: 16.1,
      churn: 3.2,
      grossMargin: 54.4,
      ebitdaMargin: 26.3,
      nrr: 111,
      upsellRate: 11.5,
      salesEfficiency: 1.03
    },
    trend: [
      { month: "Jan", arr: 104.1, growthRate: 14.2, churn: 3.4, grossMargin: 53.6, ebitdaMargin: 25.1, nrr: 110, upsellRate: 10.8, salesEfficiency: 1.01 },
      { month: "Feb", arr: 105.6, growthRate: 15.1, churn: 3.1, grossMargin: 54.1, ebitdaMargin: 25.7, nrr: 110, upsellRate: 11.2, salesEfficiency: 1.03 },
      { month: "Mar", arr: 107.3, growthRate: 16, churn: 2.9, grossMargin: 54.4, ebitdaMargin: 26.5, nrr: 111, upsellRate: 11.8, salesEfficiency: 1.05 },
      { month: "Apr", arr: 109.5, growthRate: 16.9, churn: 2.8, grossMargin: 54.7, ebitdaMargin: 27.1, nrr: 112, upsellRate: 12.2, salesEfficiency: 1.08 }
    ],
    notes: [
      {
        id: "bb-1",
        date: "2026-04-02",
        source: "Board meeting",
        text: "SMB upsell into managed services is tracking ahead of plan and installation efficiency continues to improve.",
        themes: ["growth levers", "execution blockers"],
        sentiment: "positive",
        quote: "The operating cadence is tight and the customer base is stable."
      }
    ]
  }
];

export const precedentCases: PrecedentCase[] = [
  {
    id: "prec-1",
    company: "HelioWorks",
    sector: "Software",
    businessModel: "Vertical SaaS",
    issueType: "churn spike",
    stage: "Platform",
    context: "Enterprise churn rose after a pricing architecture change created confusion around seat-based expansion and onboarding responsibilities.",
    metricPattern: ["Churn +2.4 pts", "NRR down 6 pts", "Upsell rate down 2.8 pts"],
    actionTaken: [
      "Redesigned onboarding handoff between sales and customer success",
      "Simplified pricing tiers and updated renewal communications",
      "Installed weekly churn recovery dashboard by cohort"
    ],
    outcome: "Gross churn improved within two quarters and NRR returned above 108 by quarter three.",
    timeframeMonths: 6,
    tags: ["onboarding", "pricing", "customer success", "enterprise"]
  },
  {
    id: "prec-2",
    company: "Crescent Education Tech",
    sector: "Education",
    businessModel: "EdTech SaaS",
    issueType: "pricing / packaging",
    stage: "Platform",
    context: "A district bundle relaunch hurt upsell rates because buyers could not see the ROI delta between standard and premium analytics.",
    metricPattern: ["Upsell -3.1 pts", "Growth miss -4.8 pts"],
    actionTaken: [
      "Reframed packaging around outcomes instead of features",
      "Added implementation success stories to the sales motion",
      "Created district-specific onboarding playbooks"
    ],
    outcome: "Upsell conversion improved over the following two selling cycles and premium adoption recovered.",
    timeframeMonths: 5,
    tags: ["packaging", "education", "value communication"]
  },
  {
    id: "prec-3",
    company: "Atlas Field Services",
    sector: "Services",
    businessModel: "Tech-enabled Services",
    issueType: "margin compression",
    stage: "Exit prep",
    context: "Margin compression followed enterprise customer wins because staffing and delivery workflows had not adapted to larger account complexity.",
    metricPattern: ["Gross margin -4.2 pts", "EBITDA margin -5.8 pts"],
    actionTaken: [
      "Segmented implementation model for complex accounts",
      "Introduced delivery utilization dashboard",
      "Repriced unprofitable service bundles"
    ],
    outcome: "Margin stabilized within one quarter and improved 3.5 pts over the next two quarters.",
    timeframeMonths: 4,
    tags: ["services", "utilization", "implementation"]
  },
  {
    id: "prec-4",
    company: "SignalPath Analytics",
    sector: "Software",
    businessModel: "Infrastructure SaaS",
    issueType: "sales efficiency",
    stage: "Add-on",
    context: "Sales efficiency dipped after aggressive hiring because messaging and enablement lagged product bundling complexity.",
    metricPattern: ["Sales efficiency -0.22", "Discounting up", "Growth slowing"],
    actionTaken: [
      "Reduced rep ramp scope to one product family",
      "Tightened deal qualification for multi-product bundles",
      "Added manager-led pipeline inspection cadence"
    ],
    outcome: "Sales efficiency improved above 0.8 within two quarters while preserving win rate.",
    timeframeMonths: 6,
    tags: ["sales", "enablement", "pricing"]
  },
  {
    id: "prec-5",
    company: "North Harbor Media",
    sector: "Media",
    businessModel: "Subscription Content",
    issueType: "slowing growth",
    stage: "Platform",
    context: "Subscriber growth slowed when the premium tier value proposition blurred and community referral volume weakened.",
    metricPattern: ["Growth miss -5.9 pts", "Churn +1.1 pts", "Upsell down"],
    actionTaken: [
      "Clarified tier messaging and premium member benefits",
      "Launched referral activation campaigns",
      "Tied product roadmap messaging to retention cohorts"
    ],
    outcome: "Growth reaccelerated by quarter three and churn normalized after the bundle reset.",
    timeframeMonths: 7,
    tags: ["media", "membership", "referrals", "packaging"]
  }
];
