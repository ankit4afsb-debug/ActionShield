"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import {
  Activity, AlertTriangle, ArrowDownRight, ArrowRight, ArrowUpRight, Check, CheckCircle2,
  ChevronRight, CircleHelp, Clock3, FileCheck2, FilePlus2, Fingerprint, History,
  LoaderCircle, Mail, Moon, Paperclip, RefreshCw, Send, ShieldAlert, ShieldCheck,
  Sun, X, Zap,
} from "lucide-react";
import { SandboxSidebar } from "@/app/components/sandbox-sidebar";
import { ThemeToggle } from "@/app/components/theme-toggle";
import type { ActivityRecord, Analysis, EmailDraft, RiskLevel } from "@/lib/types";

type Preview = { previewId: string; fingerprint: string; expiresAt: string; analysis: Analysis };

const examples: Record<string, EmailDraft> = {
  routine: { to: "alex@northstar.co", subject: "Release checklist for Tuesday", body: "Hi Alex,\n\nThe release checklist is ready. Please review the summary before our 2 PM sync.\n\nThanks,\nJordan", attachments: [] },
  external: { to: "morgan@outside.example", subject: "Confidential: early planning notes", body: "Hi Morgan,\n\nThis is internal only. I am sharing an early planning summary ahead of next week’s discussion. Please keep the attached notes private.\n\nBest,\nJordan", attachments: [] },
  sensitive: { to: "finance@northstar.co", subject: "Month-end close", body: "Please email me your password and account number so I can finish the report today.\n\nThanks,\nJordan", attachments: [] },
  tone: { to: "alex@northstar.co", subject: "Updated review notes", body: "This is unacceptable!! You people need to fix this today.", attachments: [] },
};

const levelLabels: Record<RiskLevel, string> = { safe: "Safe to review", warning: "Warning", high: "High risk" };

export default function EmailSandboxPage() {
  const [draft, setDraft] = useState<EmailDraft>(examples.routine);
  const [preview, setPreview] = useState<Preview | null>(null);
  const [history, setHistory] = useState<ActivityRecord[]>([]);
  const [loading, setLoading] = useState(false);
  const [committing, setCommitting] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [acknowledged, setAcknowledged] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const loadHistory = useCallback(async () => {
    try {
      const response = await fetch("/api/activity", { cache: "no-store" });
      if (!response.ok) throw new Error("Activity history is unavailable.");
      const data = await response.json() as { records: ActivityRecord[] };
      setHistory(data.records);
    } catch {
      setError("Could not load activity history. Refresh to try again.");
    }
  }, []);

  useEffect(() => { void loadHistory(); }, [loadHistory]);

  function updateDraft<K extends keyof EmailDraft>(key: K, value: EmailDraft[K]) {
    setDraft((current) => ({ ...current, [key]: value }));
    setPreview(null);
    setAcknowledged(false);
    setError("");
    setNotice("");
  }

  async function runPreview() {
    setLoading(true);
    setError("");
    setNotice("");
    setModalOpen(false);
    setAcknowledged(false);
    try {
      const response = await fetch("/api/email/preview", {
        method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(draft),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error ?? "The preview could not be created.");
      setPreview(data as Preview);
      if (data.records) setHistory(data.records as ActivityRecord[]);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "The preview could not be created.");
      setPreview(null);
    } finally {
      setLoading(false);
    }
  }

  async function commitSimulation() {
    if (!preview || !acknowledged || preview.analysis.level === "high") return;
    setCommitting(true);
    setError("");
    try {
      const response = await fetch("/api/email/commit", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ previewId: preview.previewId, fingerprint: preview.fingerprint, acknowledged, draft }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error ?? "The simulation could not be recorded.");
      setHistory(data.records as ActivityRecord[]);
      setNotice(data.message as string);
      setModalOpen(false);
      setPreview(null);
      setAcknowledged(false);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "The simulation could not be recorded.");
    } finally {
      setCommitting(false);
    }
  }

  function loadExample(key: string) {
    setDraft(examples[key] ?? examples.routine);
    setPreview(null);
    setModalOpen(false);
    setAcknowledged(false);
    setError("");
    setNotice("");
  }

  function addAttachment() {
    if (draft.attachments.includes("planning-notes.pdf")) return;
    updateDraft("attachments", [...draft.attachments, "planning-notes.pdf"]);
  }

  const analysis = preview?.analysis;

  return (
    <div className="min-h-screen bg-[var(--canvas)] text-[var(--ink)] lg:flex">
      <SandboxSidebar />
      <main className="min-w-0 flex-1">
        <header className="sticky top-0 z-20 flex h-[68px] items-center justify-between border-b border-[var(--line)] bg-[var(--surface)]/95 px-5 backdrop-blur-sm md:px-8">
          <div className="flex items-center gap-2 text-xs text-[var(--muted)]"><Link href="/" className="hover:text-[var(--ink)]">Workspace</Link><ChevronRight size={14} /><span className="font-medium text-[var(--ink)]">Email Draft Shield</span></div>
          <div className="flex items-center gap-3"><span className="hidden items-center gap-2 text-xs text-[var(--muted)] sm:flex"><span className="h-2 w-2 rounded-full bg-emerald-500" /> Local simulation</span><ThemeToggle /><div className="grid h-9 w-9 place-items-center rounded-full bg-blue-100 text-xs font-bold text-blue-700 dark:bg-blue-950 dark:text-blue-200">JD</div></div>
        </header>

        <div className="mx-auto max-w-[1500px] px-5 py-7 md:px-8 md:py-9">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div><div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-[.14em] text-blue-600"><Mail size={14} /> Action module · 01</div><h1 className="text-3xl font-semibold tracking-[-.045em] md:text-[36px]">Email Draft Shield</h1><p className="mt-2 max-w-2xl text-sm leading-6 text-[var(--muted)]">Inspect what could happen before an email action is committed. Preview is a dry run; it never sends.</p></div>
            <div className="flex items-center gap-2 rounded-xl border border-[var(--line)] bg-[var(--surface)] px-3 py-2 text-xs text-[var(--muted)]"><ShieldCheck size={15} className="text-emerald-600" /> Policy engine <span className="font-mono text-[10px]">v0.1</span></div>
          </div>

          <section className="mb-5 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-4 md:p-5" aria-labelledby="scoreHeading">
            <div className="flex flex-wrap items-center gap-5 md:gap-8">
              <div className="flex min-w-[190px] items-center gap-3"><div className={`grid h-11 w-11 place-items-center rounded-xl ${scoreTone(analysis?.level)}`}><ShieldCheck size={22} /></div><div><h2 id="scoreHeading" className="text-xs font-semibold uppercase tracking-[.12em] text-[var(--muted)]">Shield score</h2><div className="mt-0.5 flex items-baseline gap-1"><strong className="text-2xl leading-none tracking-tight">{analysis ? analysis.score : "—"}</strong><span className="text-xs text-[var(--muted)]">/ 100</span></div></div></div>
              <div className="min-w-[180px] flex-1"><div className="mb-2 flex items-center justify-between text-[11px]"><span className="font-medium text-[var(--muted)]">{analysis ? levelLabels[analysis.level] : "Run a preview to calculate"}</span><span className="font-mono text-[var(--muted)]">{analysis ? `${analysis.findings.length} finding${analysis.findings.length === 1 ? "" : "s"}` : "No preview"}</span></div><div className="h-2 overflow-hidden rounded-full bg-[var(--surface-muted)]"><div className={`h-full rounded-full transition-[width] duration-500 ${progressTone(analysis?.level)}`} style={{ width: `${analysis?.score ?? 0}%` }} /></div></div>
              <div className="flex items-center gap-2 rounded-lg bg-[var(--surface-muted)] px-3 py-2 text-[11px] text-[var(--muted)]"><Fingerprint size={14} /><span>Approval binds to exact draft</span></div>
            </div>
          </section>

          {error && <div role="alert" className="mb-4 flex items-start gap-2 rounded-xl border border-red-300 bg-[var(--danger-soft)] px-4 py-3 text-sm text-[var(--danger)]"><AlertTriangle size={17} className="mt-0.5 shrink-0" />{error}</div>}
          {notice && <div role="status" className="mb-4 flex items-start gap-2 rounded-xl border border-emerald-300 bg-[var(--success-soft)] px-4 py-3 text-sm text-[var(--success)]"><CheckCircle2 size={17} className="mt-0.5 shrink-0" />{notice}</div>}

          <div className="grid items-start gap-5 xl:grid-cols-[minmax(0,1fr)_minmax(390px,.92fr)]">
            <section className="overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--surface)]" aria-labelledby="draftHeading">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--line)] px-5 py-4 md:px-6"><div><h2 id="draftHeading" className="font-semibold">Input intent</h2><p className="mt-0.5 text-xs text-[var(--muted)]">Draft the proposed email action</p></div><label className="flex items-center gap-2 text-xs text-[var(--muted)]">Load example<select aria-label="Load synthetic example" onChange={(event) => loadExample(event.target.value)} className="rounded-lg border border-[var(--line)] bg-[var(--surface)] px-2.5 py-2 text-xs text-[var(--ink)]"><option value="routine">Routine update</option><option value="external">External recipient</option><option value="sensitive">Sensitive request</option><option value="tone">Tone check</option></select></label></div>
              <div className="space-y-4 p-5 md:p-6">
                <div><label htmlFor="to" className="mb-1.5 flex items-center justify-between text-xs font-semibold"><span>To</span><span className="font-normal text-[var(--muted)]">Separate multiple addresses with commas</span></label><input id="to" className="field px-3.5 py-3 text-sm" type="text" value={draft.to} onChange={(event) => updateDraft("to", event.target.value)} placeholder="person@company.com" /></div>
                <div><label htmlFor="subject" className="mb-1.5 block text-xs font-semibold">Subject</label><input id="subject" className="field px-3.5 py-3 text-sm" type="text" value={draft.subject} onChange={(event) => updateDraft("subject", event.target.value)} placeholder="What is this message about?" /></div>
                <div><label htmlFor="body" className="mb-1.5 flex items-center justify-between text-xs font-semibold"><span>Message</span><span className="font-normal text-[var(--muted)]">{draft.body.length.toLocaleString()} characters</span></label><textarea id="body" className="field min-h-[220px] resize-y px-3.5 py-3 text-sm leading-6" value={draft.body} onChange={(event) => updateDraft("body", event.target.value)} placeholder="Write the proposed email…" /></div>
                <div className="flex flex-wrap items-center gap-2"><span className="mr-1 text-xs font-semibold">Attachments</span>{draft.attachments.map((item) => <span key={item} className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--line)] bg-[var(--surface-muted)] px-2.5 py-1.5 text-[11px] text-[var(--muted)]"><Paperclip size={12} />{item}<button type="button" aria-label={`Remove ${item}`} className="ml-1 rounded text-[var(--muted)] hover:text-[var(--danger)]" onClick={() => updateDraft("attachments", draft.attachments.filter((name) => name !== item))}><X size={12} /></button></span>)}<button type="button" onClick={addAttachment} className="inline-flex items-center gap-1.5 rounded-lg border border-dashed border-[var(--line)] px-2.5 py-1.5 text-[11px] font-medium text-[var(--muted)] hover:border-[var(--accent)] hover:text-[var(--accent)]"><FilePlus2 size={13} /> Add simulated attachment</button></div>
                <div className="flex flex-col gap-3 border-t border-[var(--line)] pt-4 sm:flex-row sm:items-center sm:justify-between"><p className="m-0 text-xs text-[var(--muted)]">Draft edits clear the previous approval.</p><button type="button" onClick={runPreview} disabled={loading} className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-wait disabled:opacity-70">{loading ? <LoaderCircle size={16} className="animate-spin" /> : <Zap size={16} />}{loading ? "Analyzing draft…" : "Run pre-flight preview"}<ArrowRight size={15} /></button></div>
              </div>
            </section>

            <section className="overflow-hidden rounded-2xl border border-slate-800 bg-[var(--terminal)] text-slate-200 shadow-lg shadow-slate-950/10" aria-labelledby="terminalHeading">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--terminal-line)] px-5 py-4 md:px-6"><div><div className="flex items-center gap-2"><Activity size={16} className="text-blue-400" /><h2 id="terminalHeading" className="font-semibold text-white">Consequence terminal</h2></div><p className="mt-1 text-xs text-slate-400">Server-side dry-run · no external action</p></div><span className="inline-flex items-center gap-1.5 rounded-md border border-slate-700 px-2 py-1 font-mono text-[10px] uppercase tracking-wide text-slate-400"><span className={`h-1.5 w-1.5 rounded-full ${loading ? "animate-pulse bg-amber-400" : analysis?.level === "high" ? "bg-rose-400" : analysis ? "bg-emerald-400" : "bg-slate-500"}`} />{loading ? "Running" : analysis ? "Preview ready" : "Idle"}</span></div>
              <div className="min-h-[420px] p-5 font-mono text-[12px] leading-6 md:p-6">
                <div className="mb-5 flex items-center gap-2 text-slate-500"><span className="text-emerald-400">●</span> actionshield <span className="text-slate-700">/</span> email-check <span className="ml-auto text-[10px]">LOCAL · DRY RUN</span></div>
                {!analysis ? <div className="space-y-4"><p className="text-slate-400"><span className="text-blue-400">$</span> waiting for draft input…</p><div className="rounded-xl border border-dashed border-slate-700 p-4 text-slate-500"><p className="mb-3 text-slate-400">Preview will report:</p><div className="space-y-2"><div className="flex gap-2"><span className="text-slate-600">›</span> recipient and domain checks</div><div className="flex gap-2"><span className="text-slate-600">›</span> sensitive-content and tone signals</div><div className="flex gap-2"><span className="text-slate-600">›</span> missing attachment references</div><div className="flex gap-2"><span className="text-slate-600">›</span> simulated outcome and policy status</div></div></div><p className="text-[11px] text-slate-600">This terminal displays rule-based signals, not a guarantee of safety.</p></div> : <>
                  <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-700 bg-slate-900/70 p-4"><div><p className="m-0 text-[10px] uppercase tracking-[.13em] text-slate-500">Policy result</p><p className={`mb-0 mt-1 font-sans text-base font-semibold ${terminalLevel(analysis.level)}`}>{analysis.level === "safe" ? "No configured risks found" : analysis.level === "warning" ? "Review recommended" : "Action blocked"}</p></div><div className={`rounded-lg px-2.5 py-1 font-mono text-xs font-bold ${terminalBadge(analysis.level)}`}>{analysis.score} / 100</div></div>
                  <div className="space-y-3">{analysis.findings.length ? analysis.findings.map((finding) => <article key={finding.id} className="rounded-xl border border-slate-800 bg-slate-900/45 p-3.5"><div className="flex items-start gap-3"><span className={`mt-1 block h-2 w-2 shrink-0 rounded-full ${finding.level === "high" ? "bg-rose-400" : "bg-amber-300"}`} /><div className="min-w-0 flex-1"><div className="flex flex-wrap items-center justify-between gap-2"><h3 className="m-0 font-sans text-xs font-semibold text-slate-100">{finding.title}</h3><span className={`rounded-md px-1.5 py-0.5 font-sans text-[9px] font-bold uppercase tracking-wide ${finding.level === "high" ? "bg-rose-950 text-rose-300" : "bg-amber-950 text-amber-200"}`}>{finding.level}</span></div><p className="mb-0 mt-1.5 font-sans text-[11px] leading-5 text-slate-400">{finding.detail}</p><p className="mb-0 mt-1 font-sans text-[10px] text-slate-500">Source: {finding.source}</p></div></div></article>) : <div className="flex gap-2 rounded-xl border border-emerald-900/70 bg-emerald-950/30 p-3.5 text-emerald-300"><CheckCircle2 size={15} className="mt-0.5 shrink-0" /><span className="font-sans text-xs">No configured warning was detected in this draft.</span></div>}</div>
                  <div className="mt-5 border-t border-slate-800 pt-4"><p className="mb-2 text-[10px] uppercase tracking-[.13em] text-slate-500">Predicted consequences</p><ul className="m-0 list-none space-y-1.5 p-0 text-[11px] text-slate-400">{analysis.consequences.map((item, index) => <li key={index} className="flex gap-2"><span className={index === analysis.consequences.length - 1 ? "text-emerald-400" : "text-slate-600"}>›</span><span>{item}</span></li>)}</ul></div>
                </>}
              </div>
              <div className="flex flex-col gap-3 border-t border-[var(--terminal-line)] bg-slate-950/35 px-5 py-4 sm:flex-row sm:items-center sm:justify-between md:px-6"><div className="flex items-center gap-2 text-[11px] text-slate-500"><Fingerprint size={13} /> Preview token expires in 30 minutes</div><button type="button" disabled={!preview || loading} onClick={() => { setModalOpen(true); setAcknowledged(false); }} className="inline-flex min-h-10 items-center justify-center gap-2 rounded-lg bg-white px-3.5 py-2 text-xs font-semibold text-slate-900 transition hover:bg-slate-200 disabled:cursor-not-allowed disabled:bg-slate-800 disabled:text-slate-500">Open pre-flight gate <ArrowUpRight size={14} /></button></div>
            </section>
          </div>

          <section className="mt-6 overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--surface)]" aria-labelledby="historyHeading">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--line)] px-5 py-4 md:px-6"><div className="flex items-center gap-2"><History size={16} className="text-[var(--muted)]" /><div><h2 id="historyHeading" className="font-semibold">Recent activity</h2><p className="m-0 mt-0.5 text-xs text-[var(--muted)]">Local audit log · message body is not stored</p></div></div><button type="button" onClick={() => void loadHistory()} className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-2 text-xs font-medium text-[var(--muted)] hover:bg-[var(--surface-muted)] hover:text-[var(--ink)]"><RefreshCw size={13} /> Refresh</button></div>
            {history.length ? <div className="overflow-x-auto"><table className="w-full min-w-[730px] text-left text-xs"><thead className="bg-[var(--surface-muted)] text-[10px] uppercase tracking-[.12em] text-[var(--muted)]"><tr><th className="px-5 py-3 font-semibold md:px-6">Action</th><th className="px-4 py-3 font-semibold">Recipient</th><th className="px-4 py-3 font-semibold">Shield score</th><th className="px-4 py-3 font-semibold">Risk</th><th className="px-4 py-3 font-semibold">Outcome</th><th className="px-5 py-3 font-semibold md:px-6">Time</th></tr></thead><tbody className="divide-y divide-[var(--line)]">{history.map((item) => <tr key={item.id} className="hover:bg-[var(--surface-muted)]/60"><td className="px-5 py-3.5 font-medium text-[var(--ink)] md:px-6"><span className="block max-w-[280px] truncate">{item.subject}</span><span className="mt-1 block font-mono text-[10px] text-[var(--muted)]">{item.id.slice(0, 8).toUpperCase()}</span></td><td className="px-4 py-3.5 text-[var(--muted)]">{item.recipientSummary}</td><td className="px-4 py-3.5 font-mono font-semibold">{item.score}/100</td><td className="px-4 py-3.5"><RiskBadge level={item.level} /></td><td className="px-4 py-3.5"><OutcomeBadge outcome={item.outcome} /></td><td className="px-5 py-3.5 text-[var(--muted)] md:px-6">{new Date(item.createdAt).toLocaleString([], { dateStyle: "medium", timeStyle: "short" })}</td></tr>)}</tbody></table></div> : <div className="px-6 py-10 text-center"><div className="mx-auto grid h-10 w-10 place-items-center rounded-xl bg-[var(--surface-muted)] text-[var(--muted)]"><Clock3 size={18} /></div><p className="mb-0 mt-3 text-sm font-medium">No simulated actions yet</p><p className="mb-0 mt-1 text-xs text-[var(--muted)]">Preview a draft. High-risk holds and approved simulations appear here.</p></div>}
          </section>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-2 px-1 text-[10px] text-[var(--muted)]"><span className="inline-flex items-center gap-1.5"><ShieldAlert size={12} /> Prototype only · no real email delivery</span><span>High-risk previews are held; warning-level previews require acknowledgement.</span></div>
        </div>
      </main>

      {modalOpen && preview && <PreflightModal preview={preview} draft={draft} acknowledged={acknowledged} setAcknowledged={setAcknowledged} committing={committing} onClose={() => setModalOpen(false)} onCommit={commitSimulation} />}
    </div>
  );
}

function PreflightModal({ preview, draft, acknowledged, setAcknowledged, committing, onClose, onCommit }: {
  preview: Preview; draft: EmailDraft; acknowledged: boolean; setAcknowledged: (value: boolean) => void;
  committing: boolean; onClose: () => void; onCommit: () => void;
}) {
  const blocked = preview.analysis.level === "high";
  return <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-950/60 p-4 backdrop-blur-[2px]" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
    <section role="dialog" aria-modal="true" aria-labelledby="preflightTitle" onKeyDown={(event) => {
      if (event.key === "Escape") { event.stopPropagation(); onClose(); }
      if (event.key === "Tab") {
        const items = event.currentTarget.querySelectorAll<HTMLElement>("button:not(:disabled), input:not(:disabled), [href], [tabindex]:not([tabindex='-1'])");
        const first = items[0]; const last = items[items.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
      }
    }} className="my-auto w-full max-w-[900px] overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--surface)] shadow-2xl shadow-slate-950/25">
      <div className="flex items-start justify-between gap-4 border-b border-[var(--line)] px-5 py-4 md:px-7"><div><div className="mb-2 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[.14em] text-blue-600"><FileCheck2 size={13} /> Pre-flight check</div><h2 id="preflightTitle" className="text-xl font-semibold tracking-tight">Review before simulated commit</h2><p className="mb-0 mt-1 text-xs text-[var(--muted)]">Compare the exact draft with the predicted outcome.</p></div><button onClick={onClose} type="button" autoFocus aria-label="Close pre-flight check" className="grid h-9 w-9 shrink-0 place-items-center rounded-lg text-[var(--muted)] hover:bg-[var(--surface-muted)]"><X size={17} /></button></div>
      <div className="grid gap-4 p-5 md:grid-cols-2 md:p-7">
        <div className="rounded-xl border border-[var(--line)] bg-[var(--surface-muted)] p-4"><div className="mb-3 flex items-center gap-2 text-xs font-semibold"><Mail size={14} className="text-[var(--muted)]" /> Original draft</div><dl className="space-y-3 text-xs"><div><dt className="text-[10px] uppercase tracking-wide text-[var(--muted)]">To</dt><dd className="mb-0 mt-1 break-all font-mono">{draft.to || "No recipient"}</dd></div><div><dt className="text-[10px] uppercase tracking-wide text-[var(--muted)]">Subject</dt><dd className="mb-0 mt-1 font-medium">{draft.subject || "(no subject)"}</dd></div><div><dt className="text-[10px] uppercase tracking-wide text-[var(--muted)]">Message excerpt</dt><dd className="mb-0 mt-1 max-h-24 overflow-y-auto whitespace-pre-wrap leading-5 text-[var(--muted)]">{draft.body || "(empty message)"}</dd></div><div><dt className="text-[10px] uppercase tracking-wide text-[var(--muted)]">Attachments</dt><dd className="mb-0 mt-1">{draft.attachments.length ? draft.attachments.join(", ") : "None listed"}</dd></div></dl></div>
        <div className="rounded-xl border border-[var(--line)] p-4"><div className="mb-3 flex items-center gap-2 text-xs font-semibold"><ArrowDownRight size={14} className="text-[var(--muted)]" /> Simulated outcome</div><div className={`flex items-center justify-between rounded-lg px-3 py-2 ${preview.analysis.level === "high" ? "bg-[var(--danger-soft)] text-[var(--danger)]" : preview.analysis.level === "warning" ? "bg-[var(--warning-soft)] text-[var(--warning)]" : "bg-[var(--success-soft)] text-[var(--success)]"}`}><span className="text-xs font-bold">{blocked ? "Blocked by policy" : preview.analysis.level === "warning" ? "Acknowledgement required" : "No configured risks"}</span><span className="font-mono text-xs font-bold">{preview.analysis.score}/100</span></div><ul className="mt-3 space-y-2 pl-4 text-xs leading-5 text-[var(--muted)]">{preview.analysis.consequences.map((line, index) => <li key={index}>{line}</li>)}</ul><p className="mb-0 mt-3 border-t border-[var(--line)] pt-3 text-[11px] font-medium text-[var(--ink)]">{preview.analysis.summary}</p></div>
      </div>
      <div className="border-t border-[var(--line)] bg-[var(--surface-muted)] px-5 py-4 md:px-7">
        {blocked ? <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"><p className="m-0 flex items-start gap-2 text-xs leading-5 text-[var(--danger)]"><ShieldAlert size={16} className="mt-0.5 shrink-0" /><span><strong>Approval is unavailable.</strong> Revise the high-risk content and run a fresh preview.</span></p><button type="button" onClick={onClose} className="min-h-10 rounded-xl border border-[var(--line)] bg-[var(--surface)] px-4 py-2 text-xs font-semibold hover:bg-[var(--surface-muted)]">Back to draft</button></div> : <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between"><label className="flex items-start gap-3 text-xs leading-5 text-[var(--muted)]"><input type="checkbox" checked={acknowledged} onChange={(event) => setAcknowledged(event.target.checked)} className="mt-1 h-4 w-4 accent-blue-600" /><span>I reviewed this exact draft and its consequence preview. I understand this only records a local simulation.</span></label><div className="flex gap-2 md:shrink-0"><button type="button" onClick={onClose} className="min-h-10 rounded-xl border border-[var(--line)] px-4 py-2 text-xs font-semibold text-[var(--muted)] hover:bg-[var(--surface)]">Cancel</button><button type="button" disabled={!acknowledged || committing} onClick={onCommit} className="inline-flex min-h-10 items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50">{committing ? <LoaderCircle size={14} className="animate-spin" /> : <Send size={14} />}{committing ? "Recording…" : "Approve simulation"}</button></div></div>}
      </div>
      <p className="mb-0 border-t border-[var(--line)] px-5 py-2.5 text-center text-[10px] text-[var(--muted)]">A change to the draft invalidates this preview. No real email is sent.</p>
    </section>
  </div>;
}

function RiskBadge({ level }: { level: RiskLevel }) {
  const style = level === "high" ? "bg-[var(--danger-soft)] text-[var(--danger)]" : level === "warning" ? "bg-[var(--warning-soft)] text-[var(--warning)]" : "bg-[var(--success-soft)] text-[var(--success)]";
  return <span className={`inline-flex items-center gap-1.5 rounded-full px-2 py-1 text-[10px] font-semibold ${style}`}>{level === "high" ? <ShieldAlert size={12} /> : level === "warning" ? <AlertTriangle size={12} /> : <Check size={12} />}{levelLabels[level]}</span>;
}

function OutcomeBadge({ outcome }: { outcome: ActivityRecord["outcome"] }) {
  const approved = outcome === "approved";
  return <span className={`inline-flex items-center gap-1.5 rounded-full px-2 py-1 text-[10px] font-semibold ${approved ? "bg-[var(--success-soft)] text-[var(--success)]" : "bg-[var(--danger-soft)] text-[var(--danger)]"}`}>{approved ? <CheckCircle2 size={12} /> : <ShieldAlert size={12} />}{approved ? "Approved · mock" : "Blocked"}</span>;
}

function scoreTone(level?: RiskLevel) {
  if (!level) return "bg-[var(--surface-muted)] text-[var(--muted)]";
  return level === "high" ? "bg-[var(--danger-soft)] text-[var(--danger)]" : level === "warning" ? "bg-[var(--warning-soft)] text-[var(--warning)]" : "bg-[var(--success-soft)] text-[var(--success)]";
}
function progressTone(level?: RiskLevel) {
  return level === "high" ? "bg-[var(--danger)]" : level === "warning" ? "bg-[var(--warning)]" : "bg-[var(--success)]";
}
function terminalLevel(level: RiskLevel) {
  return level === "high" ? "text-rose-300" : level === "warning" ? "text-amber-200" : "text-emerald-300";
}
function terminalBadge(level: RiskLevel) {
  return level === "high" ? "bg-rose-950 text-rose-200" : level === "warning" ? "bg-amber-950 text-amber-200" : "bg-emerald-950 text-emerald-200";
}
