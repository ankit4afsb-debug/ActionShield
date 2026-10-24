import { createHash } from "node:crypto";
import type { EmailDraft } from "@/lib/types";

export function normalizeEmailDraft(input: Partial<EmailDraft>): EmailDraft {
  return {
    to: (typeof input.to === "string" ? input.to : "").slice(0, 2000),
    subject: (typeof input.subject === "string" ? input.subject : "").slice(0, 300),
    body: (typeof input.body === "string" ? input.body : "").slice(0, 20000),
    attachments: Array.isArray(input.attachments)
      ? input.attachments.filter((item): item is string => typeof item === "string").slice(0, 8).map((item) => item.slice(0, 180))
      : [],
  };
}

export function fingerprintDraft(draft: EmailDraft) {
  return createHash("sha256").update(JSON.stringify(draft)).digest("hex");
}
