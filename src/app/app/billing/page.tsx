"use client";
import { useState } from "react";
import { Badge, Button, Card, Input, PageHeader } from "@/components/ui";
import { ANNUAL_DISCOUNT, PLANS, annualPrice } from "@/config/plans";
import { can, setPlan, useSession } from "@/lib/demo-store";
import { usageGate } from "@/lib/usage";

export default function Billing() {
  const { db, user, org, role } = useSession();
  const [annual, setAnnual] = useState(false);
  const [coupon, setCoupon] = useState("");
  const [msg, setMsg] = useState("");
  if (!org || !user) return null;
  const manage = can.manage(role);
  const founding = coupon.trim().toUpperCase() === "FOUNDING";

  return (
    <>
      <PageHeader title="Billing" subtitle={usageGate(db, org).label} />
      <Card className="mb-6 border-sky-500/30 bg-sky-500/10 text-sm text-sky-100">
        Demo mode: choosing a plan here just switches the plan inside the demo. Secure checkout and a self-serve &ldquo;cancel anytime&rdquo; portal (Stripe) are connected in a later step.
      </Card>
      <div className="mb-6 flex flex-wrap items-center gap-4">
        <div className="inline-flex rounded-lg border border-navy-600 p-1 text-sm">
          <button onClick={() => setAnnual(false)} className={`rounded-md px-3 py-1.5 ${!annual ? "bg-navy-700" : "text-sand-300"}`}>Monthly</button>
          <button onClick={() => setAnnual(true)} className={`rounded-md px-3 py-1.5 ${annual ? "bg-navy-700" : "text-sand-300"}`}>Annual <span className="text-desert-400">save {ANNUAL_DISCOUNT * 100}%</span></button>
        </div>
        <div className="flex items-center gap-2">
          <Input value={coupon} onChange={(e) => setCoupon(e.target.value)} placeholder="Coupon code" className="w-40" />
          {founding && <Badge tone="green">Founding member coupon applied</Badge>}
        </div>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        {PLANS.map((p) => {
          const current = org.plan === p.id;
          return (
            <Card key={p.id} className={current ? "border-desert-500" : ""}>
              <div className="flex items-center justify-between"><h2 className="text-lg font-semibold">{p.name}</h2>{current && <Badge tone="orange">Current</Badge>}</div>
              <div className="mt-2 text-3xl font-bold">${annual ? Math.round(annualPrice(p.monthly) / 12) : p.monthly}<span className="text-sm font-normal text-sand-300">/mo</span></div>
              <div className="text-xs text-sand-300">{annual ? `$${annualPrice(p.monthly).toLocaleString()} billed yearly` : "billed monthly"}</div>
              <ul className="mt-4 space-y-1 text-sm">{p.features.map((f) => <li key={f}>✓ {f}</li>)}</ul>
              {manage && !current && (
                <Button className="mt-5 w-full" onClick={() => { setPlan(user.id, org.id, p.id, annual ? "annual" : "monthly", founding ? "FOUNDING" : undefined); setMsg(`Switched to ${p.name} (demo).`); }}>
                  Choose {p.name}
                </Button>
              )}
            </Card>
          );
        })}
      </div>
      {msg && <p className="mt-4 text-sm text-emerald-300">{msg}</p>}
      {!manage && <p className="mt-4 text-sm text-sand-300">Only Owners can change the plan.</p>}
      <p className="mt-6 text-xs text-sand-300/70">Extra modules will be offered as add-ons. Cancel anytime from the customer portal.</p>
    </>
  );
}
