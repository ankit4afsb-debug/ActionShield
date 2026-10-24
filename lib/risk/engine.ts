import type { Analysis, EmailDraft, Finding, RiskLevel } from "@/lib/types";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const SENSITIVE_RE = /\b(ssn|social security number|passport number|medical record|diagnosis|account number|credit card|card number|password|api key|access token)\b/i;
const CREDENTIAL_RE = /\b(send (?:me )?(?:your )?(?:password|credentials|login)|share (?:your )?(?:password|access token)|wire (?:the )?funds|pay immediately)\b/i;
const AGGRESSIVE_RE = /\b(stupid|idiot|incompetent|you people|this is unacceptable)\b/i;
const ATTACHMENT_RE = /\b(attached|attachment|enclosed|enclosing)\b/i;

export function analyzeEmail(draft: EmailDraft, trustedDomain = "northstar.co"): Analysis {
  const findings: Finding[] = [];
  const recipients = draft.to.split(/[;,\n]/).map((item) => item.trim()).filter(Boolean);
  const content = `${draft.subject}\n${draft.body}`;

  if (!recipients.length) {
    findings.push({ id: "missing-recipient", level: "high", title: "No recipient added", detail: "Add a recipient before this message can be simulated.", source: "Recipients" });
  }

  const invalid = recipients.filter((address) => !EMAIL_RE.test(address));
  if (invalid.length) {
    findings.push({ id: "invalid-recipient", level: "high", title: "Recipient address looks incomplete", detail: `${invalid.join(", ")} does not look like a complete email address.`, source: "Recipients" });
  }

  const external = recipients.filter((address) => EMAIL_RE.test(address) && address.split("@").at(-1)?.toLowerCase() !== trustedDomain);
  if (external.length) {
    findings.push({ id: "external-recipient", level: "warning", title: "External recipient", detail: `${external.join(", ")} is outside the demo organization. Confirm the address and sharing intent.`, source: "Recipients" });
  }

  if (recipients.length > 5) {
    findings.push({ id: "broad-list", level: "warning", title: "Large recipient list", detail: `This draft is addressed to ${recipients.length} people. Confirm each person should receive the same content.`, source: "Recipients" });
  }

  if (SENSITIVE_RE.test(content)) {
    findings.push({ id: "sensitive-data", level: "high", title: "Possible sensitive information", detail: "The message mentions credentials, identity, financial, or health information. Verify it belongs in email and that recipients are authorized.", source: "Message content" });
  }

  if (/\b(confidential|internal only|do not share|privileged)\b/i.test(content)) {
    findings.push({ id: "confidential-language", level: "warning", title: "Confidentiality language found", detail: "The message is marked as confidential. Confirm the recipient list before continuing.", source: "Message content" });
  }

  if (CREDENTIAL_RE.test(content)) {
    findings.push({ id: "high-impact-request", level: "high", title: "Credential or urgent payment request", detail: "The wording requests credentials or an urgent financial action. Verify it through a trusted channel.", source: "Message content" });
  }

  if (ATTACHMENT_RE.test(content) && draft.attachments.length === 0) {
    findings.push({ id: "missing-attachment", level: "warning", title: "Possible missing attachment", detail: "The message refers to an attachment, but no file is listed in this simulation.", source: "Message content" });
  }

  if (AGGRESSIVE_RE.test(content) || /!{2,}/.test(draft.body) || /\b[A-Z]{8,}\b/.test(draft.body)) {
    findings.push({ id: "tone", level: "warning", title: "Tone may read as aggressive", detail: "The draft contains wording, capitalization, or punctuation that may feel forceful to its recipient.", source: "Message content" });
  }

  if (!draft.subject.trim()) {
    findings.push({ id: "missing-subject", level: "warning", title: "Subject line is empty", detail: "A subject can help recipients identify and verify the purpose of this message.", source: "Subject" });
  }

  const hasHigh = findings.some((item) => item.level === "high");
  const hasWarning = findings.some((item) => item.level === "warning");
  const level: RiskLevel = hasHigh ? "high" : hasWarning ? "warning" : "safe";
  const score = Math.max(0, 100 - findings.reduce((total, item) => total + (item.level === "high" ? 32 : 13), 0));
  const summary = level === "high" ? "High-risk action blocked by policy." : level === "warning" ? "Review the findings before approving this simulation." : "No configured risks found. Review the draft before approving.";
  const consequences = [
    recipients.length ? `Would address ${recipients.length} ${recipients.length === 1 ? "recipient" : "recipients"}.` : "Would not reach a recipient until one is added.",
    external.length ? `${external.length} recipient${external.length === 1 ? " is" : "s are"} outside northstar.co.` : "All detected recipients match the demo organization.",
    draft.attachments.length ? `${draft.attachments.length} simulated attachment${draft.attachments.length === 1 ? "" : "s"} listed.` : "No file would be attached in this simulation.",
    "No email will be sent and no external service will be contacted.",
  ];

  return { findings, score, level, summary, consequences };
}
