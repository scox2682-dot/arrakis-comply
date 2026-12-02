"use client";
import Link from "next/link";
import { useState } from "react";
import { ButtonLink, Card, Disclaimer, PageHeader, Select } from "@/components/ui";
import { ApprovalBadge, ResultBadge } from "@/components/status";
import { channelLabel } from "@/modules/ads-labels/channels";
import { useSession, userName } from "@/lib/demo-store";

export default function ChecksList() {
  const { db, org } = useSession();
  const [filter, setFilter] = useState("all");
  if (!org) return null;
  const checks = db.checks.filter((c) => c.orgId === org.id && (filter === "all" || c.status === filter));
  return (
    <>
      <PageHeader
        title="Ads & Labels Checker"
        subtitle="Upload an ad, post or label, get it reviewed against Arizona rules, then approve it."
        actions={<ButtonLink href="/app/ads-labels/new">+ New check</ButtonLink>}
      />
      <div className="mb-4 flex items-center gap-2 text-sm">
        <span className="text-sand-300">Show</span>
        <Select value={filter} onChange={(e) => setFilter(e.target.value)} className="w-auto">
          <option value="all">All checks</option>
          <option value="pending_approval">Awaiting approval</option>
          <option value="approved">Approved</option>
          <option value="rejected">Rejected</option>
        </Select>
      </div>
      {checks.length === 0 ? (
        <Card className="py-12 text-center">
          <div className="text-4xl">🔍</div>
          <p className="mt-3 font-semibold">No checks yet</p>
          <p className="mt-1 text-sm text-sand-300">Run your first check: paste a caption or upload an ad.</p>
          <ButtonLink href="/app/ads-labels/new" className="mt-5">Start a check</ButtonLink>
        </Card>
      ) : (
        <Card className="overflow-x-auto p-0">
          <table className="w-full text-sm">
            <thead className="border-b border-navy-700 text-left text-xs uppercase tracking-wide text-sand-300">
              <tr><th className="px-4 py-3">Item</th><th className="px-4 py-3">Channel</th><th className="px-4 py-3">Submitted</th><th className="px-4 py-3">AI review</th><th className="px-4 py-3">Decision</th></tr>
            </thead>
            <tbody className="divide-y divide-navy-800">
              {checks.map((c) => (
                <tr key={c.id} className="hover:bg-navy-800/50">
                  <td className="px-4 py-3"><Link href={`/app/ads-labels/${c.id}`} className="font-medium hover:text-desert-400">{c.title}</Link></td>
                  <td className="px-4 py-3 text-sand-300">{channelLabel(c.channel)}</td>
                  <td className="px-4 py-3 text-sand-300">{new Date(c.createdAt).toLocaleDateString()} · {userName(db, c.createdBy)}</td>
                  <td className="px-4 py-3"><ResultBadge status={c.result.status} /></td>
                  <td className="px-4 py-3"><ApprovalBadge status={c.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      )}
      <Disclaimer className="mt-8" />
    </>
  );
}
