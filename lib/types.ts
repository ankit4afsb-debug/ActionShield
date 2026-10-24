export type RiskLevel = "safe" | "warning" | "high";
export type Finding = {
  id: string;
  level: Exclude<RiskLevel, "safe">;
  title: string;
  detail: string;
  source: string;
};
export type EmailDraft = {
  to: string;
  subject: string;
  body: string;
  attachments: string[];
};
export type Analysis = {
  findings: Finding[];
  score: number;
  level: RiskLevel;
  summary: string;
  consequences: string[];
};
export type ActivityRecord = {
  id: string;
  previewId: string;
  createdAt: string;
  subject: string;
  recipientSummary: string;
  score: number;
  level: RiskLevel;
  outcome: "approved" | "blocked";
  findingCount: number;
};
