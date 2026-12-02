"use client";
import { useState } from "react";
import { Button, Field, Input, Select, Textarea } from "./ui";

/** "Book a demo" form. Demo mode keeps requests in this browser; wire to email/CRM later. */
export function DemoForm() {
  const [sent, setSent] = useState(false);
  if (sent) return <p className="rounded-lg bg-emerald-500/10 p-4 text-emerald-200">Thanks! We&rsquo;ll be in touch within one business day.</p>;
  return (
    <form className="grid gap-4 sm:grid-cols-2" onSubmit={(e) => {
      e.preventDefault();
      const data = Object.fromEntries(new FormData(e.currentTarget));
      try { const k = "arrakis-demo-requests"; localStorage.setItem(k, JSON.stringify([...JSON.parse(localStorage.getItem(k) ?? "[]"), { ...data, at: new Date().toISOString() }])); } catch {}
      setSent(true);
    }}>
      <Field label="Name"><Input name="name" required /></Field>
      <Field label="Business"><Input name="business" required /></Field>
      <Field label="Email"><Input name="email" type="email" required /></Field>
      <Field label="Business type">
        <Select name="type"><option>Dispensary</option><option>Cultivation</option><option>Manufacturing</option><option>Delivery</option><option>Agency / marketer</option></Select>
      </Field>
      <div className="sm:col-span-2"><Field label="Anything we should know?"><Textarea name="notes" rows={3} /></Field></div>
      <div className="sm:col-span-2"><Button type="submit">Request a demo</Button></div>
    </form>
  );
}
