"use client";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { ReportFrame } from "@/components/report-frame";
import { channelLabel } from "@/modules/ads-labels/channels";
import { STATUS_LABEL } from "@/modules/ads-labels/types";
import { useSession, userName } from "@/lib/demo-store";

function Monthly() {
  const m = useSearchParams().get("m") ?? new Date().toISOString().slice(0, 7);
  const { db, org } = useSession();
  if (!org) return null;
  const checks = db.checks.filter((c) => c.orgId === org.id && c.createdAt.startsWith(m)).slice().reverse();
  const count = (f: (c: (typeof checks)[number]) => boolean) => checks.filter(f).length;
  const ruleHits = new Map<string, { title: string; n: number }>();
  checks.forEach((c) => c.result.findings.filter((f) => f.kind === "violation").forEach((f) => {
    const r = ruleHits.get(f.ruleId) ?? { title: f.ruleTitle, n: 0 }; r.n++; ruleHits.set(f.ruleId, r);
  }));
  const label = new Date(`${m}-01T12:00:00`).toLocaleDateString(undefined, { month: "long", year: "numeric" });

  return (
    <ReportFrame title={`Monthly Compliance Summary: ${label}`} org={org} backHref="/app/audit">
      <div className="mb-6 grid grid-cols-3 gap-3 text-center text-sm sm:grid-cols-6">
        {[
          ["Checks", checks.length],
          ["Approved", count((c) => c.status === "approved")],
          ["Rejected", count((c) => c.status === "rejected")],
          ["Pending", count((c) => c.status === "pending_approval")],
          ["High risk", count((c) => c.result.status === "high_risk")],
          ["Needs changes", count((c) => c.result.status === "needs_changes")],
        ].map(([k, v]) => <div key={k} className="rounded border border-gray-300 p-2"><div className="text-xl font-bold">{v}</div><div className="text-xs text-gray-600">{k}</div></div>)}
      </div>

      <h2 className="mb-2 text-lg font-bold">Most common issues</h2>
      {ruleHits.size === 0 ? <p className="mb-6 text-sm text-gray-600">None this month.</p> : (
        <ul className="mb-6 list-disc pl-5 text-sm">
          {[...ruleHits.entries()].sort((a, b) => b[1].n - a[1].n).map(([id, r]) => <li key={id}>{r.title} ({id}): {r.n}</li>)}
        </ul>
      )}

      <h2 className="mb-2 text-lg font-bold">All checks</h2>
      <table className="w-full text-xs">
        <thead><tr className="[&_th]:border [&_th]:border-gray-300 [&_th]:bg-gray-100 [&_th]:px-2 [&_th]:py-1 [&_th]:text-left">
          <th>Date</th><th>Item</th><th>Channel</th><th>AI result</th><th>Decision</th><th>Decided by</th><th>Rule set</th>
        </tr></thead>
        <tbody className="[&_td]:border [&_td]:border-gray-300 [&_td]:px-2 [&_td]:py-1">
          {checks.length === 0 && <tr><td colSpan={7}>No checks this month.</td></tr>}
          {checks.map((c) => (
            <tr key={c.id}>
              <td>{new Date(c.createdAt).toLocaleDateString()}</td>
              <td>{c.title}</td>
              <td>{channelLabel(c.channel)}</td>
              <td>{STATUS_LABEL[c.result.status]}</td>
              <td>{c.status === "pending_approval" ? "Pending" : c.status === "approved" ? "Approved" : "Rejected"}</td>
              <td>{c.decision ? `${userName(db, c.decision.by)}, ${new Date(c.decision.at).toLocaleDateString()}` : "-"}</td>
              <td>{c.result.ruleSetVersion}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="mt-6 text-xs text-gray-500">Generated {new Date().toLocaleString()}.</p>
    </ReportFrame>
  );
}

export default function Page() { return <Suspense><Monthly /></Suspense>; }
