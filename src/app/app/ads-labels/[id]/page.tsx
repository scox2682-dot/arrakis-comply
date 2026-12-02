"use client";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useState } from "react";
import { Button, ButtonLink, Card, Disclaimer, ErrorBox, Field, PageHeader, Textarea } from "@/components/ui";
import { ApprovalBadge, ResultBadge } from "@/components/status";
import { FindingsList } from "@/modules/ads-labels/FindingsList";
import { channelLabel } from "@/modules/ads-labels/channels";
import { can, decideCheck, useSession, userName } from "@/lib/demo-store";
import { approvalWorkflowEnabled } from "@/lib/usage";

export default function CheckDetail() {
  const { id } = useParams<{ id: string }>();
  const { db, user, org, role } = useSession();
  const [comment, setComment] = useState("");
  const [err, setErr] = useState("");
  if (!org || !user) return null;
  const c = db.checks.find((x) => x.id === id && x.orgId === org.id);
  if (!c) return <Card>Check not found. <Link href="/app/ads-labels" className="text-desert-400">Back to checks</Link></Card>;

  const workflow = approvalWorkflowEnabled(org);
  const mayDecide = workflow ? can.approve(role) : true;
  const history = db.audit.filter((a) => a.checkId === c.id).slice().reverse();

  function decide(d: "approved" | "rejected") {
    setErr("");
    if (d === "rejected" && !comment.trim()) return setErr("Please add a comment explaining what needs to change.");
    if (d === "approved" && c!.result.status === "high_risk" && !comment.trim())
      return setErr("This item was rated High risk. Add a comment explaining why you're approving it anyway.");
    decideCheck(user!.id, c!.id, d, comment.trim());
    setComment("");
  }

  return (
    <>
      <PageHeader
        title={c.title}
        subtitle={<>{channelLabel(c.channel)} · submitted {new Date(c.createdAt).toLocaleString()} by {userName(db, c.createdBy)}</>}
        actions={<><ButtonLink variant="secondary" href={`/app/ads-labels/${c.id}/report`}>📄 PDF report</ButtonLink><ButtonLink variant="ghost" href="/app/ads-labels">All checks</ButtonLink></>}
      />
      <div className="grid gap-6 lg:grid-cols-[2fr_1fr]">
        <div className="space-y-6">
          <Card>
            <div className="mb-4 flex flex-wrap items-center gap-3">
              <span className="text-sm text-sand-300">AI review result:</span>
              <ResultBadge status={c.result.status} />
              <span className="text-xs text-sand-300/70">Rule set {c.result.ruleSetVersion} · {c.result.engine === "demo-rules" ? "demo engine" : c.result.model}</span>
            </div>
            <p className="mb-5 text-sm">{c.result.summary}</p>
            {c.result.notes.map((n, i) => <p key={i} className="mb-4 rounded-lg bg-sky-500/10 p-3 text-xs text-sky-200">ℹ️ {n}</p>)}
            <FindingsList result={c.result} />
          </Card>
          <Card>
            <h3 className="mb-3 font-semibold">What was submitted</h3>
            {c.imageDataUrl && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={c.imageDataUrl} alt={c.imageName ?? "Submitted image"} className="mb-4 max-h-96 rounded border border-navy-700" />
            )}
            {c.text ? <p className="whitespace-pre-wrap rounded-lg bg-navy-950 p-3 text-sm">{c.text}</p> : <p className="text-sm text-sand-300">No text submitted.</p>}
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <h3 className="mb-3 font-semibold">Human decision</h3>
            <div className="mb-3"><ApprovalBadge status={c.status} /></div>
            {c.decision && (
              <div className="mb-4 text-sm">
                <p>{c.decision.decision === "approved" ? "Approved" : "Rejected"} by <b>{userName(db, c.decision.by)}</b></p>
                <p className="text-xs text-sand-300">{new Date(c.decision.at).toLocaleString()}</p>
                {c.decision.comment && <p className="mt-2 rounded bg-navy-950 p-2 italic">&ldquo;{c.decision.comment}&rdquo;</p>}
              </div>
            )}
            {c.status === "pending_approval" && (mayDecide ? (
              <div className="space-y-3">
                <Field label="Comment" hint="Required to reject, or to approve a High risk item.">
                  <Textarea rows={3} value={comment} onChange={(e) => setComment(e.target.value)} />
                </Field>
                <ErrorBox>{err}</ErrorBox>
                <div className="flex gap-2">
                  <Button onClick={() => decide("approved")}>Approve</Button>
                  <Button variant="danger" onClick={() => decide("rejected")}>Reject</Button>
                </div>
                <p className="text-xs text-sand-300/70">Your name, the time and your comment are saved to the audit log.</p>
              </div>
            ) : (
              <p className="text-sm text-sand-300">An Approver or Owner must review this. (Demo tip: use &ldquo;Acting as&rdquo; at the top to switch users.)</p>
            ))}
          </Card>
          <Card>
            <h3 className="mb-3 font-semibold">History</h3>
            <ol className="space-y-2 text-xs">
              {history.map((h) => (
                <li key={h.id} className="border-l-2 border-navy-600 pl-3">
                  <div className="font-medium text-sand-100">{h.action.replace("check.", "").replace("_", " ")}</div>
                  <div className="text-sand-300">{userName(db, h.actorId)} · {new Date(h.at).toLocaleString()}</div>
                </li>
              ))}
            </ol>
          </Card>
        </div>
      </div>
      <Disclaimer className="mt-8" />
    </>
  );
}
