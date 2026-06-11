/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export enum TargetType {
  INTERNAL_ALIGNED = "INTERNAL_ALIGNED", // Alibaba internal aligned with technical business
  INTERNAL_GROUP = "INTERNAL_GROUP",     // Alibaba Group general finance
  EXTERNAL_TARGET = "EXTERNAL_TARGET",   // Outside competitors' active targets
}

export enum PersonStatus {
  STABLE = "STABLE",
  OBSERVING = "OBSERVING", // Open to new opportunities
  HIGH_RISK = "HIGH_RISK", // Active in market / restructuring impact
}

export interface EmployeeProfile {
  id: string;
  name: string;
  englishName?: string;
  title: string;
  pLevel?: string;
  department: string;
  parentDept: string;
  head?: string;
  status: PersonStatus;
  isRedDot: boolean; // Flagged target on the map
  tags: string[];
  bio: string;
  achievements: string[];
  marketValueRating: number; // 1-5 stars
  mobilityReason?: string; // Why they might move
  potentialNextMove?: string;
}

export interface OrgNode {
  id: string;
  label: string;
  headName?: string;
  headLevel?: string;
  isRedDot?: boolean;
  department?: string;
  children?: OrgNode[];
  highlight?: boolean;
  roles?: { name: string; pLevel?: string; isRedDot: boolean; status: PersonStatus; tags: string[] }[];
}

export interface MarketFlowData {
  company: string;
  inflowCount: number;
  outflowCount: number;
  avgSalaryPremium: string;
  primaryReasons: string[];
  hotPLevels: string[];
}

export interface Candidate {
  id: string;
  name: string;
  currentCompany: string;
  currentTitle: string;
  pLevelEquivalent: string;
  matchScore: number; // 0-100
  yearsOfExp: number;
  status: "ACTIVE" | "IDLE" | "OFFER_STAGE" | "CONTACTED";
  tags: string[];
  contactNum: string;
  email: string;
  lastActive: string;
  notes: string;
  education: string;
}

export interface IntelligenceAlert {
  id: string;
  type: "RESTRUCTURING" | "RISK_ALERT" | "HEADCOUNT_FREEZE" | "TALENT_OUTFLOW";
  title: string;
  date: string;
  severity: "HIGH" | "MEDIUM" | "INFO";
  source: string;
  content: string;
  implicatedDepts: string[];
  actionRecommendation: string;
}

export interface RecruitmentStrategy {
  id: string;
  targetRole: string;
  urgency: "CRITICAL" | "HIGH" | "MEDIUM";
  currentGap: string;
  keyTargetPool: string[]; // Companies/depts to poach from
  offeringSlogan: string;
  actionSteps: string[];
}
