"use client";
import Link from "next/link";
import { APP } from "@/config/app";
import type { Org } from "@/lib/demo-store";

/** White, print-friendly page. "Save as PDF" uses the browser's print dialog. */
export function ReportFrame({ title, org, backHref, children }: { title: string; org: Org; backHref: string; children: React.ReactNode }) {
  return (
    <div className="-mx-4 -my-8 min-h-screen bg-gray-100 py-8 print:m-0 print:bg-white print:p-0">
      <div className="mx-auto mb-4 flex max-w-3xl justify-between px-4 print:hidden">
        <Link href={backHref} className="text-sm text-gray-700 hover:underline">← Back</Link>
        <button onClick={() => window.print()} className="rounded-lg bg-desert-500 px-4 py-2 text-sm font-semibold text-navy-950 hover:bg-desert-400">
          Download PDF
        </button>
      </div>
      <p className="mx-auto mb-3 max-w-3xl px-4 text-xs text-gray-500 print:hidden">Tip: in the print window, choose &ldquo;Save as PDF&rdquo; as the destination.</p>
      <article className="mx-auto max-w-3xl bg-white p-10 text-gray-900 shadow print:max-w-none print:p-0 print:shadow-none">
        <header className="mb-6 flex items-start justify-between border-b-4 border-desert-500 pb-4">
          <div>
            <div className="text-xs font-semibold uppercase tracking-widest text-desert-600">{APP.name} · {APP.company}</div>
            <h1 className="text-2xl font-bold">{title}</h1>
          </div>
          <div className="text-right text-xs">
            <div className="font-semibold">{org.name}</div>
            <div>License {org.licenseNumber}</div>
          </div>
        </header>
        <p className="mb-6 rounded border border-amber-400 bg-amber-50 p-2 text-xs">
          <b>{APP.disclaimer}</b> This report records an automated review and the human decision made by the business. It is not a determination by any regulator.
        </p>
        {children}
      </article>
    </div>
  );
}
