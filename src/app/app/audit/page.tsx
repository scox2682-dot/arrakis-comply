"use client";
import Link from "next/link";
import { useState } from "react";
import { ButtonLink, Card, Disclaimer, Input, PageHeader, Select } from "@/components/ui";
import { useSession, userName } from "@/lib/demo-store";
import { actionLabel } from "@/lib/audit-labels";

function csvEscape(v: string) { return `"${v.replace(/"/g, '""')}"`; }

export default function AuditLog() {
  const { db, org } = useSession();
  const now = new Date();
  const [month, setMonth] = useState(`${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`);
  const [type, setType] = useState("all");
  if (!org) return null;
  const rows = db.audit.filter((a) => a.orgId === org.id && a.at.startsWith(month) && (type === "all" || a.action.startsWith(type)));

  function downloadCsv() {
    const lines = [["Timestamp", "Action", "Actor", "Check", "Details"].join(",")].concat(
      rows.map((r) => [r.at, actionLabel(r.action), userName(db, r.actorId), db.checks.find((c) => c.id === r.checkId)?.title ?? "", JSON.stringify(r.details ?? {})].map((v) => csvEscape(String(v))).join(","))
    );
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([lines.join("\n")], { type: "text/csv" }));
    a.download = `audit-log-${month}.csv`;
    a.click();
  }

  return (
    <>
      <PageHeader
        title="Audit log"
        subtitle="Every submission, AI result, rule-set version and human decision, with who did it and when. Entries can't be edited or deleted."
        actions={<>
          <button onClick={downloadCsv} className="rounded-lg border border-navy-600 bg-navy-800 px-4 py-2 text-sm hover:bg-navy-700">⬇ CSV</button>
          <ButtonLink href={`/app/audit/monthly?m=${month}`}>📄 Monthly summary PDF</ButtonLink>
        </>}
      />
      <div className="mb-4 flex flex-wrap gap-3 text-sm">
        <Input type="month" value={month} onChange={(e) => setMonth(e.target.value)} className="w-auto" />
        <Select value={type} onChange={(e) => setType(e.target.value)} className="w-auto">
          <option value="all">All activity</option>
          <option value="check.">Checks & decisions</option>
          <option value="member.">Team changes</option>
          <option value="org.">Organization changes</option>
          <option value="module.">Modules</option>
          <option value="billing.">Billing</option>
        </Select>
      </div>
      <Card className="overflow-x-auto p-0">
        <table className="w-full text-sm">
          <thead className="border-b border-navy-700 text-left text-xs uppercase tracking-wide text-sand-300">
            <tr><th className="px-4 py-3">When</th><th className="px-4 py-3">What</th><th className="px-4 py-3">Who</th><th className="px-4 py-3">Details</th></tr>
          </thead>
          <tbody className="divide-y divide-navy-800">
            {rows.length === 0 && <tr><td colSpan={4} className="px-4 py-8 text-center text-sand-300">No activity in this period.</td></tr>}
            {rows.map((r) => {
              const check = db.checks.find((c) => c.id === r.checkId);
              const d = r.details as Record<string, unknown> | undefined;
              return (
                <tr key={r.id}>
                  <td className="whitespace-nowrap px-4 py-2.5 text-sand-300">{new Date(r.at).toLocaleString()}</td>
                  <td className="px-4 py-2.5 font-medium">{actionLabel(r.action)}</td>
                  <td className="px-4 py-2.5">{userName(db, r.actorId)}</td>
                  <td className="px-4 py-2.5 text-xs text-sand-300">
                    {check && <Link className="text-desert-400 hover:underline" href={`/app/ads-labels/${check.id}`}>{check.title}</Link>}
                    {d?.ruleSetVersion ? <> · rules {String(d.ruleSetVersion)} · {String(d.status).replace("_", " ")}</> : null}
                    {d?.comment ? <> · &ldquo;{String(d.comment)}&rdquo;</> : null}
                    {d?.role ? <> · {String(d.email ?? "")} {String(d.role)}</> : null}
                    {d?.module ? <> · {String(d.module)}</> : null}
                    {d?.plan ? <> · {String(d.plan)} ({String(d.interval)})</> : null}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </Card>
      <Disclaimer className="mt-8" />
    </>
  );
}
