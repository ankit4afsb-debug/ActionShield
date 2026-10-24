import type { Analysis, EmailDraft } from "@/lib/types";

type PreviewRecord = { draft: EmailDraft; fingerprint: string; analysis: Analysis; expiresAt: number };
const root = globalThis as typeof globalThis & { actionShieldPreviews?: Map<string, PreviewRecord> };
const previews = root.actionShieldPreviews ??= new Map<string, PreviewRecord>();
const committedRoot = globalThis as typeof globalThis & { actionShieldCommittedPreviews?: Set<string> };
const committed = committedRoot.actionShieldCommittedPreviews ??= new Set<string>();

export function savePreview(id: string, record: PreviewRecord) {
  for (const [key, value] of previews) if (value.expiresAt < Date.now()) previews.delete(key);
  previews.set(id, record);
}

export function getPreview(id: string) {
  const record = previews.get(id);
  if (!record || record.expiresAt < Date.now()) {
    previews.delete(id);
    return null;
  }
  return record;
}

export function claimPreview(id: string) {
  if (committed.has(id)) return false;
  committed.add(id);
  return true;
}
