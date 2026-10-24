import { randomUUID } from "node:crypto";
import { NextResponse } from "next/server";
import { addActivity } from "@/lib/activity";
import { fingerprintDraft, normalizeEmailDraft } from "@/lib/draft";
import { claimPreview, getPreview } from "@/lib/preview-store";
import type { EmailDraft } from "@/lib/types";

export const runtime = "nodejs";

export async function POST(request: Request) {
  let input: { previewId?: unknown; fingerprint?: unknown; acknowledged?: unknown; draft?: Partial<EmailDraft> };
  try {
    input = await request.json();
  } catch {
    return NextResponse.json({ error: "Approval details are missing or invalid." }, { status: 400 });
  }

  if (typeof input.previewId !== "string" || typeof input.fingerprint !== "string" || !input.draft || typeof input.draft !== "object") {
    return NextResponse.json({ error: "Run a fresh preview before approving." }, { status: 400 });
  }
  if (input.acknowledged !== true) {
    return NextResponse.json({ error: "Review and acknowledge the exact draft before continuing." }, { status: 400 });
  }

  const preview = getPreview(input.previewId);
  const currentFingerprint = fingerprintDraft(normalizeEmailDraft(input.draft));
  if (!preview || preview.fingerprint !== input.fingerprint || preview.fingerprint !== currentFingerprint) {
    return NextResponse.json({ error: "This preview expired or no longer matches the draft. Run another preview." }, { status: 409 });
  }
  if (preview.analysis.level === "high") {
    return NextResponse.json({ error: "High-risk actions are blocked. Revise the draft and preview again." }, { status: 403 });
  }
  if (!claimPreview(input.previewId)) {
    return NextResponse.json({ error: "This preview has already been committed." }, { status: 409 });
  }

  const recipients = preview.draft.to.split(/[;,\n]/).map((item) => item.trim()).filter(Boolean);
  const record = {
    id: randomUUID(), previewId: input.previewId, createdAt: new Date().toISOString(),
    subject: preview.draft.subject || "(no subject)",
    recipientSummary: recipients.length === 1 ? recipients[0] : `${recipients.length} recipients`,
    score: preview.analysis.score, level: preview.analysis.level, outcome: "approved" as const,
    findingCount: preview.analysis.findings.length,
  };
  const records = await addActivity(record);
  return NextResponse.json({ record, records, message: "Simulation recorded. No email was sent." });
}
