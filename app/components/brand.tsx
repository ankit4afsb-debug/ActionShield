import { ShieldCheck } from "lucide-react";

export function Brand({ light = false }: { light?: boolean }) {
  return (
    <span className={`inline-flex items-center gap-2.5 font-semibold tracking-tight ${light ? "text-white" : "text-[var(--ink)]"}`}>
      <span className="grid h-9 w-9 place-items-center rounded-xl bg-blue-600 text-white shadow-sm shadow-blue-900/20"><ShieldCheck size={20} strokeWidth={2.1} /></span>
      <span className="text-[17px]">Action<span className={light ? "text-blue-300" : "text-blue-600"}> Shield</span></span>
    </span>
  );
}
