"use client";
import Link from "next/link";
import { Badge, ButtonLink, Card, Disclaimer, PageHeader } from "@/components/ui";
import { ApprovalBadge, ResultBadge } from "@/components/status";
import { MODULES } from "@/modules/registry";
import { channelLabel } from "@/modules/ads-labels/channels";
import { can, checksThisMonth, useSession, userName } from "@/lib/demo-store";
import { usageGate } from "@/lib/usage";

export default function Dashboard() {
  const { db, user, org, role } = useSession();
  if (!org || !user) return null;
  const checks = db.checks.filter((c) => c.orgId === org.id);
  const pending = checks.filter((c) => c.status === "pending_approval");
  const gate = usageGate(db, org);

  return (
    <>
      <PageHeader
        title={`Welcome, ${user.name.split(" ")[0]}`}
        subtitle={<>{org.name} · License {org.licenseNumber} · <span className="text-desert-400">{gate.label}</span></>}
        actions={<ButtonLink href="/app/ads-labels/new">+ New check</ButtonLink>}
      />

      <div className="mb-8 grid gap-4 sm:grid-cols-3">
        <Card><div className="text-3xl font-bold">{checksThisMonth(db, org.id)}</div><div className="text-sm text-sand-300">Checks this month</div></Card>
        <Card>
          <div className="text-3xl font-bold">{pending.length}</div>
          <div className="text-sm text-sand-300">{can.approve(role) ? "Waiting for your approval" : "Waiting for approval"}</div>
        </Card>
        <Card><div className="text-3xl font-bold">{checks.filter((c) => c.status === "approved").length}</div><div className="text-sm text-sand-300">Approved (all time)</div></Card>
      </div>

      {pending.length > 0 && (
        <Card className="mb-8">
          <h2 className="mb-3 font-semibold">Needs a decision</h2>
          <ul className="divide-y divide-navy-700">
            {pending.slice(0, 5).map((c) => (
              <li key={c.id} className="flex flex-wrap items-center justify-between gap-2 py-2.5">
                <Link href={`/app/ads-labels/${c.id}`} className="hover:text-desert-400">
                  {c.title} <span className="text-xs text-sand-300">· {channelLabel(c.channel)} · by {userName(db, c.createdBy)}</span>
                </Link>
                <div className="flex gap-2"><ResultBadge status={c.result.status} /><ApprovalBadge status={c.status} /></div>
              </li>
            ))}
          </ul>
        </Card>
      )}

      <h2 className="mb-3 text-lg font-semibold">Your modules</h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {MODULES.map((m) => {
          const on = m.status === "active" && org.modules[m.id] !== false;
          const body = (
            <Card className={`h-full ${on ? "hover:border-desert-500" : "opacity-70"}`}>
              <div className="mb-2 flex items-start justify-between">
                <span className="text-2xl">{m.icon}</span>
                {m.status === "coming_soon" ? <Badge>Coming soon</Badge> : on ? <Badge tone="green">Active</Badge> : <Badge>Off</Badge>}
              </div>
              <div className="font-semibold">{m.name}</div>
              <p className="mt-1 text-sm text-sand-300">{m.description}</p>
            </Card>
          );
          return on && m.href ? <Link key={m.id} href={m.href}>{body}</Link> : <div key={m.id}>{body}</div>;
        })}
      </div>
      <Disclaimer className="mt-10" />
    </>
  );
}
