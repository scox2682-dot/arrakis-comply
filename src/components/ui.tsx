import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

const cx = (...c: (string | false | null | undefined)[]) => c.filter(Boolean).join(" ");

type BtnVariant = "primary" | "secondary" | "ghost" | "danger";
const btn: Record<BtnVariant, string> = {
  primary: "bg-desert-500 text-navy-950 hover:bg-desert-400 font-semibold",
  secondary: "border border-navy-600 bg-navy-800 text-sand-100 hover:bg-navy-700",
  ghost: "text-sand-300 hover:text-sand-100 hover:bg-navy-800",
  danger: "bg-red-600/90 text-white hover:bg-red-500 font-semibold",
};
const btnBase = "inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm transition disabled:opacity-50 disabled:cursor-not-allowed";

export function Button({ variant = "primary", className, ...p }: ComponentProps<"button"> & { variant?: BtnVariant }) {
  return <button className={cx(btnBase, btn[variant], className)} {...p} />;
}
export function ButtonLink({ variant = "primary", className, ...p }: ComponentProps<typeof Link> & { variant?: BtnVariant }) {
  return <Link className={cx(btnBase, btn[variant], className)} {...p} />;
}

export function Card({ className, ...p }: ComponentProps<"div">) {
  return <div className={cx("rounded-xl border border-navy-700 bg-navy-900/80 p-5", className)} {...p} />;
}

export function Field({ label, hint, children }: { label: string; hint?: string; children: ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1 block text-sm font-medium text-sand-100">{label}</span>
      {children}
      {hint && <span className="mt-1 block text-xs text-sand-300/70">{hint}</span>}
    </label>
  );
}

const inputCls = "w-full rounded-lg border border-navy-600 bg-navy-950 px-3 py-2 text-sm text-sand-100 placeholder:text-sand-300/40 focus:border-desert-500 focus:outline-none";
export const Input = (p: ComponentProps<"input">) => <input {...p} className={cx(inputCls, p.className)} />;
export const Textarea = (p: ComponentProps<"textarea">) => <textarea {...p} className={cx(inputCls, p.className)} />;
export const Select = (p: ComponentProps<"select">) => <select {...p} className={cx(inputCls, p.className)} />;

export function Badge({ tone = "neutral", children }: { tone?: "neutral" | "green" | "amber" | "red" | "orange" | "blue"; children: ReactNode }) {
  const t = {
    neutral: "bg-navy-700 text-sand-300",
    green: "bg-emerald-500/15 text-emerald-300 ring-emerald-500/30",
    amber: "bg-amber-500/15 text-amber-300 ring-amber-500/30",
    red: "bg-red-500/15 text-red-300 ring-red-500/30",
    orange: "bg-desert-500/15 text-desert-400 ring-desert-500/30",
    blue: "bg-sky-500/15 text-sky-300 ring-sky-500/30",
  }[tone];
  return <span className={cx("inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset ring-transparent", t)}>{children}</span>;
}

export function ErrorBox({ children }: { children: ReactNode }) {
  if (!children) return null;
  return <div className="rounded-lg border border-red-500/40 bg-red-500/10 px-3 py-2 text-sm text-red-200">{children}</div>;
}

export function PageHeader({ title, subtitle, actions }: { title: string; subtitle?: ReactNode; actions?: ReactNode }) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="text-2xl font-bold">{title}</h1>
        {subtitle && <p className="mt-1 text-sm text-sand-300">{subtitle}</p>}
      </div>
      {actions && <div className="flex flex-wrap gap-2">{actions}</div>}
    </div>
  );
}

export function GuidingStar({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={cx("text-desert-500", className)} fill="currentColor" aria-hidden>
      <path d="M12 0l2.6 9.4L24 12l-9.4 2.6L12 24l-2.6-9.4L0 12l9.4-2.6z" />
    </svg>
  );
}

export function Disclaimer({ className }: { className?: string }) {
  return (
    <p className={cx("text-xs text-sand-300/70", className)}>
      ⚖️ Compliance assistance tool, not legal advice. A person at your business makes every final decision.
    </p>
  );
}
