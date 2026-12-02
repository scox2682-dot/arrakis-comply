"use client";
import { Badge, Card, Disclaimer, PageHeader } from "@/components/ui";
import { SeverityBadge } from "@/components/status";
import { getRuleSet } from "@/modules/ads-labels/rules";
import { channelLabel } from "@/modules/ads-labels/channels";

export default function Rules() {
  const rs = getRuleSet("AZ");
  return (
    <>
      <PageHeader title="Rule set" subtitle={<>{rs.name} · version <b>{rs.version}</b> · {rs.effectiveNote}</>} />
      <Card className="mb-6 border-amber-500/40 bg-amber-500/10 text-sm text-amber-100">
        ⚠️ Draft rule set: every rule below still needs review by a licensed Arizona attorney before it is relied on.
        Rules are stored as data, so updates and new states do not require code changes.
      </Card>
      <Card className="mb-6 text-sm">
        <b>Required warning (A.R.S. 36-2859(D)):</b> &ldquo;{rs.requiredWarning}&rdquo;
      </Card>
      <div className="space-y-3">
        {rs.rules.map((r) => (
          <Card key={r.id}>
            <div className="flex flex-wrap items-center gap-2">
              <SeverityBadge severity={r.severity} />
              <span className="font-semibold">{r.title}</span>
              <span className="text-xs text-sand-300">{r.id}</span>
              {r.needsLegalReview && <Badge tone="amber">Needs lawyer review</Badge>}
              {!r.sourceVerified && <Badge tone="red">Source text not yet verified</Badge>}
            </div>
            <p className="mt-2 text-sm text-sand-300">{r.description}</p>
            <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-sand-300/80">
              <span>📖 <a href={r.sourceUrl} target="_blank" rel="noreferrer" className="text-desert-400 hover:underline">{r.citation}</a></span>
              <span>Applies to: {r.appliesTo === "both" ? "ads & packaging" : r.appliesTo}</span>
              <span>Channels: {r.channels.includes("all") ? "all" : r.channels.map(channelLabel).join(", ")}</span>
            </div>
          </Card>
        ))}
      </div>
      <Disclaimer className="mt-8" />
    </>
  );
}
