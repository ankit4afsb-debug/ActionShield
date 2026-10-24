"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, ChevronDown, Code2, CreditCard, Mail, ShieldCheck, Workflow } from "lucide-react";
import { Brand } from "@/app/components/brand";

export function SandboxSidebar() {
  const pathname = usePathname();
  const active = pathname === "/sandbox/email";

  return (
    <aside className="flex w-full flex-col border-r border-[var(--line)] bg-[var(--surface)] px-4 py-5 lg:sticky lg:top-0 lg:h-screen lg:min-h-screen lg:w-[248px] lg:shrink-0">
      <Link href="/" className="px-2"><Brand /></Link>
      <button className="mt-8 flex items-center gap-2 rounded-xl border border-[var(--line)] bg-[var(--surface-muted)] px-3 py-2.5 text-left text-xs font-medium text-[var(--muted)]">
        <span className="grid h-6 w-6 place-items-center rounded-md bg-white text-blue-600 shadow-sm"><Workflow size={14} /></span>
        <span className="min-w-0 flex-1"><span className="block text-[10px] uppercase tracking-[.12em]">Workspace</span><span className="block truncate text-[var(--ink)]">Personal sandbox</span></span>
        <ChevronDown size={14} />
      </button>

      <div className="mt-8 px-3 text-[10px] font-semibold uppercase tracking-[.16em] text-[var(--muted)]">Action modules</div>
      <nav className="mt-2 space-y-1" aria-label="Action modules">
        <Link href="/sandbox/email" aria-current={active ? "page" : undefined} className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${active ? "bg-[var(--accent-soft)] text-[var(--accent)]" : "text-[var(--muted)] hover:bg-[var(--surface-muted)] hover:text-[var(--ink)]"}`}>
          <Mail size={17} /><span className="flex-1">Email Draft Shield</span><span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
        </Link>
        <div className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-[var(--muted)] opacity-65" aria-disabled="true" title="Coming soon">
          <Code2 size={17} /><span className="flex-1">Code Sandbox</span><span className="rounded-md border border-[var(--line)] px-1.5 py-0.5 text-[9px] font-semibold uppercase tracking-wide">Soon</span>
        </div>
        <div className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-[var(--muted)] opacity-65" aria-disabled="true" title="Coming soon">
          <CreditCard size={17} /><span className="flex-1">Payment Gateway Shield</span><span className="rounded-md border border-[var(--line)] px-1.5 py-0.5 text-[9px] font-semibold uppercase tracking-wide">Soon</span>
        </div>
      </nav>

      <div className="mt-auto rounded-2xl border border-[var(--line)] bg-[var(--surface-muted)] p-4">
        <div className="flex items-center gap-2 text-xs font-semibold text-[var(--ink)]"><ShieldCheck size={15} className="text-emerald-600" /> Simulation mode</div>
        <p className="mb-3 mt-2 text-[11px] leading-5 text-[var(--muted)]">Actions stay local. No email is sent and no external service is contacted.</p>
        <Link href="/" className="inline-flex items-center gap-1 text-[11px] font-semibold text-[var(--accent)] hover:underline">How Action Shield works <ArrowUpRight size={13} /></Link>
      </div>
    </aside>
  );
}
