import { randomUUID } from "node:crypto";
import { NextResponse } from "next/server";
import { addActivity } from "@/lib/activity";
import { fingerprintDraft, normalizeEmailDraft } from "@/lib/draft";
import { analyzeEmail } from "@/lib/risk/engine";
import { savePreview } from "@/lib/preview-store";
import type { EmailDraft } from "@/lib/types";

export const runtime = "nodejs";

export async function POST(request: Request) {
  let input: Partial<EmailDraft>;
  try {
    input = await request.json();
  } catch {
    return NextResponse.json({ error: "Send a valid email draft to preview." }, { status: 400 });
  }

  if (typeof input.to !== "string" || typeof input.subject !== "string" || typeof input.body !== "string") {
    return NextResponse.json({ error: "Recipient, subject, and body must be text fields." }, { status: 400 });
  }

  const draft = normalizeEmailDraft(input);
  const fingerprint = fingerprintDraft(draft);
  const analysis = analyzeEmail(draft);
  const id = randomUUID();
  const expiresAt = Date.now() + 30 * 60 * 1000;
  savePreview(id, { draft, fingerprint, analysis, expiresAt });

  if (analysis.level === "high") {
    const records = await addActivity({
      id: randomUUID(), previewId: id, createdAt: new Date().toISOString(),
      subject: draft.subject || "(no subject)", recipientSummary: summarizeRecipients(draft.to),
      score: analysis.score, level: analysis.level, outcome: "blocked", findingCount: analysis.findings.length,
    });
    return NextResponse.json({ previewId: id, fingerprint, expiresAt: new Date(expiresAt).toISOString(), analysis, records });
  }

  return NextResponse.json({ previewId: id, fingerprint, expiresAt: new Date(expiresAt).toISOString(), analysis });
}

function summarizeRecipients(value: string) {
  const addresses = value.split(/[;,\n]/).map((item) => item.trim()).filter(Boolean);
  return addresses.length === 1 ? addresses[0] : `${addresses.length} recipients`;
}
