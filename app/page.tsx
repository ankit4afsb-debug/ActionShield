import Link from "next/link";
import { ArrowRight, Check, ChevronRight, CircleCheck, CircleDot, Clock3, Eye, Fingerprint, ShieldCheck, WandSparkles } from "lucide-react";
import { Brand } from "@/app/components/brand";
import { ThemeToggle } from "@/app/components/theme-toggle";

export default function HomePage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[var(--canvas)] text-[var(--ink)]">
      <header className="mx-auto flex max-w-[1240px] items-center justify-between px-6 py-5 lg:px-10">
        <Link href="/" aria-label="ActionShield home"><Brand /></Link>
        <nav className="hidden items-center gap-8 text-sm text-[var(--muted)] md:flex" aria-label="Main navigation">
          <a href="#how-it-works" className="hover:text-[var(--ink)]">How it works</a>
          <a href="#safety-model" className="hover:text-[var(--ink)]">Safety model</a>
          <Link href="/sandbox/email" className="hover:text-[var(--ink)]">Sandbox</Link>
        </nav>
        <div className="flex items-center gap-3"><ThemeToggle /><Link href="/sandbox/email" className="hidden rounded-xl bg-[var(--ink)] px-4 py-2.5 text-sm font-semibold text-white transition hover:opacity-90 dark:bg-blue-600 dark:hover:bg-blue-500 sm:inline-flex">Launch sandbox <ArrowRight size={15} className="ml-2" /></Link></div>
      </header>

      <section className="mx-auto grid max-w-[1240px] items-center gap-14 px-6 pb-20 pt-10 md:pt-16 lg:grid-cols-[.95fr_1.05fr] lg:px-10 lg:pb-28">
        <div className="relative z-10">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700 dark:border-blue-900 dark:bg-blue-950 dark:text-blue-200"><span className="h-1.5 w-1.5 rounded-full bg-blue-600" /> Safety layer for agent actions</div>
          <h1 className="max-w-[620px] text-[clamp(3rem,7vw,5.4rem)] font-semibold leading-[.99] tracking-[-.065em]">Simulate first.<br /><span className="text-blue-600 dark:text-blue-400">Commit with clarity.</span></h1>
          <p className="mt-7 max-w-[540px] text-lg leading-8 text-[var(--muted)]">Action Shield gives high-stakes agent actions a safe rehearsal. Inspect the recipients, content, and likely consequences before anything leaves the sandbox.</p>
          <div className="mt-9 flex flex-wrap items-center gap-4"><Link href="/sandbox/email" className="inline-flex items-center rounded-xl bg-blue-600 px-5 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-700">Launch Sandbox <ArrowRight size={16} className="ml-2" /></Link><a href="#how-it-works" className="inline-flex items-center gap-2 px-2 py-3 text-sm font-semibold text-[var(--ink)]">See how it works <ChevronRight size={16} /></a></div>
          <div className="mt-9 flex items-center gap-5 text-xs text-[var(--muted)]"><span className="inline-flex items-center gap-1.5"><Check size={14} className="text-emerald-600" /> Preview before commit</span><span className="inline-flex items-center gap-1.5"><Check size={14} className="text-emerald-600" /> No real sends in demo</span></div>
        </div>

        <div className="relative">
          <div className="absolute -inset-12 -z-10 rounded-[50%] bg-blue-400/10 blur-3xl" />
          <div className="overflow-hidden rounded-[22px] border border-slate-700 bg-[#0d1524] text-slate-200 shadow-2xl shadow-slate-900/20">
            <div className="flex items-center justify-between border-b border-slate-700 px-5 py-4"><div className="flex items-center gap-2 text-xs font-medium text-slate-300"><span className="flex gap-1"><i className="h-2 w-2 rounded-full bg-slate-600" /><i className="h-2 w-2 rounded-full bg-slate-600" /><i className="h-2 w-2 rounded-full bg-slate-600" /></span><span className="ml-2">Action rehearsal</span></div><span className="rounded-md border border-blue-900 bg-blue-950/80 px-2 py-1 font-mono text-[10px] text-blue-300">PREVIEW ONLY</span></div>
            <div className="grid gap-0 md:grid-cols-[1fr_1fr]">
              <div className="border-b border-slate-700 p-5 md:border-b-0 md:border-r"><div className="mb-4 flex items-center gap-2 text-xs font-semibold text-slate-300"><CircleDot size={14} className="text-blue-400" /> Proposed action</div><div className="rounded-xl border border-slate-700 bg-slate-900/60 p-4"><div className="text-[10px] uppercase tracking-[.14em] text-slate-500">Email · draft</div><div className="mt-3 font-mono text-xs leading-6 text-slate-300"><div><span className="text-slate-500">to</span>  team@northstar.co</div><div><span className="text-slate-500">subject</span>  Q3 planning notes</div><div className="mt-3 text-slate-400">Sharing the internal planning document before the review…</div></div></div><div className="mt-4 flex items-center gap-2 text-[11px] text-slate-500"><Clock3 size={13} /> Waiting for a safety preview</div></div>
              <div className="p-5"><div className="mb-4 flex items-center gap-2 text-xs font-semibold text-slate-300"><Eye size={14} className="text-amber-300" /> Consequence preview</div><div className="rounded-xl border border-amber-900/70 bg-amber-950/25 p-4"><div className="flex items-center justify-between"><span className="text-sm font-semibold text-amber-200">Review recommended</span><span className="rounded-md bg-amber-900/60 px-2 py-1 font-mono text-[10px] text-amber-200">72 / 100</span></div><div className="mt-4 space-y-3"><div className="flex gap-2 text-xs leading-5 text-slate-300"><CircleCheck size={14} className="mt-0.5 shrink-0 text-emerald-400" /> 2 recipients match the workspace domain</div><div className="flex gap-2 text-xs leading-5 text-slate-300"><WandSparkles size={14} className="mt-0.5 shrink-0 text-amber-300" /> Internal content detected; verify sharing intent</div></div></div><div className="mt-4 flex items-center gap-2 text-[11px] text-slate-500"><Fingerprint size={13} /> Approval is bound to this exact draft</div></div>
            </div>
            <div className="flex items-center justify-between border-t border-slate-700 bg-slate-900/60 px-5 py-3.5"><span className="text-[11px] text-slate-500">No external action has been taken</span><span className="rounded-lg border border-slate-700 px-3 py-2 text-[11px] font-semibold text-slate-500">Commit locked</span></div>
          </div>
          <p className="mt-3 text-right text-[10px] text-[var(--muted)]">Illustrative preview · synthetic data</p>
        </div>
      </section>

      <section id="how-it-works" className="border-y border-[var(--line)] bg-[var(--surface)]">
        <div className="mx-auto grid max-w-[1240px] gap-10 px-6 py-16 md:grid-cols-[.72fr_1.28fr] lg:px-10 lg:py-20">
          <div><p className="text-xs font-bold uppercase tracking-[.16em] text-blue-600">The Action Shield loop</p><h2 className="mt-4 max-w-sm text-3xl font-semibold leading-tight tracking-[-.04em]">A rehearsal before the point of no return.</h2><p className="mt-4 max-w-md text-sm leading-7 text-[var(--muted)]">The agent proposes. Action Shield checks. A person reviews the exact version before the commit step can continue.</p></div>
          <div className="grid gap-4 sm:grid-cols-3">
            <article className="border-t-2 border-blue-500 pt-4"><span className="font-mono text-xs text-blue-600">01</span><h3 className="mt-3 font-semibold">Propose</h3><p className="mt-2 text-sm leading-6 text-[var(--muted)]">Bring the action intent and its relevant context into the workspace.</p></article>
            <article className="border-t-2 border-amber-500 pt-4"><span className="font-mono text-xs text-amber-600">02</span><h3 className="mt-3 font-semibold">Preview</h3><p className="mt-2 text-sm leading-6 text-[var(--muted)]">Run checks and inspect a readable consequence breakdown before acting.</p></article>
            <article className="border-t-2 border-emerald-500 pt-4"><span className="font-mono text-xs text-emerald-600">03</span><h3 className="mt-3 font-semibold">Approve or stop</h3><p className="mt-2 text-sm leading-6 text-[var(--muted)]">Approval applies only to the reviewed draft. Edits require a fresh preview.</p></article>
          </div>
        </div>
      </section>

      <section id="safety-model" className="mx-auto grid max-w-[1240px] items-center gap-12 px-6 py-16 md:grid-cols-2 lg:px-10 lg:py-20">
        <div><div className="mb-4 grid h-12 w-12 place-items-center rounded-2xl bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300"><ShieldCheck size={23} /></div><h2 className="max-w-lg text-3xl font-semibold leading-tight tracking-[-.04em]">A safety layer that stays honest about what it knows.</h2><p className="mt-4 max-w-lg text-sm leading-7 text-[var(--muted)]">The first module uses explicit, inspectable email rules. Risk scores summarize findings; they are not guarantees. High-risk drafts are held for revision, while warnings require a deliberate acknowledgement.</p></div>
          <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6 md:p-8"><div className="flex items-start gap-4"><div className="mt-1 grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300"><Eye size={17} /></div><div><h3 className="font-semibold">Preview never performs the action</h3><p className="mt-2 text-sm leading-6 text-[var(--muted)]">The demo has no email provider, payment API, or code runner connected. Its commit endpoint writes a simulation record only.</p></div></div><div className="my-6 border-t border-[var(--line)]" /><Link href="/sandbox/email" className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600 hover:underline">Explore Email Draft Shield <ArrowRight size={15} /></Link></div>
      </section>

      <footer className="border-t border-[var(--line)]"><div className="mx-auto flex max-w-[1240px] flex-col gap-4 px-6 py-6 text-xs text-[var(--muted)] sm:flex-row sm:items-center sm:justify-between lg:px-10"><Brand /><span>Action Shield · Local simulation prototype</span></div></footer>
    </main>
  );
}
