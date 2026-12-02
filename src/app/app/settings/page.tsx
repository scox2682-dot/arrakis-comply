"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Badge, Button, Card, ErrorBox, Field, Input, PageHeader, Select } from "@/components/ui";
import { ROLE_LABEL } from "@/components/status";
import { LICENSE_TYPES } from "@/config/license";
import { MODULES } from "@/modules/registry";
import { addMember, can, removeMember, resetDemo, setModule, setRole, updateOrg, uid, useSession, type LicenseType, type Role } from "@/lib/demo-store";

export default function Settings() {
  const { db, user, org, role } = useSession();
  const router = useRouter();
  const [msg, setMsg] = useState("");
  const [err, setErr] = useState("");
  const [memberErr, setMemberErr] = useState("");
  if (!org || !user) return null;
  const manage = can.manage(role);
  const members = db.memberships.filter((m) => m.orgId === org.id);
  const run = (fn: () => void, setE = setErr) => { try { setE(""); fn(); } catch (x) { setE((x as Error).message); } };

  return (
    <>
      <PageHeader title="Organization" subtitle={manage ? "Only Owners can change these settings." : "You can view these settings. Only Owners can change them."} />
      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <h2 className="mb-4 font-semibold">Business profile</h2>
          <form className="space-y-4" onSubmit={(e) => {
            e.preventDefault();
            const f = new FormData(e.currentTarget);
            run(() => { updateOrg(user.id, org.id, { name: String(f.get("name")), licenseNumber: String(f.get("license")), licenseType: f.get("type") as LicenseType }); setMsg("Saved."); });
          }}>
            <fieldset disabled={!manage} className="space-y-4">
              <Field label="Business name"><Input name="name" defaultValue={org.name} required /></Field>
              <Field label="ADHS license / registration number"><Input name="license" defaultValue={org.licenseNumber} required /></Field>
              <Field label="License type">
                <Select name="type" defaultValue={org.licenseType}>{LICENSE_TYPES.map((t) => <option key={t.id} value={t.id}>{t.label}</option>)}</Select>
              </Field>
              {manage && <Button type="submit">Save profile</Button>}
              {msg && <span className="ml-3 text-sm text-emerald-300">{msg}</span>}
              <ErrorBox>{err}</ErrorBox>
            </fieldset>
          </form>

          <h3 className="mt-8 mb-2 font-semibold">Locations</h3>
          <ul className="space-y-2 text-sm">
            {org.locations.map((l) => (
              <li key={l.id} className="flex items-center justify-between rounded-lg bg-navy-950 px-3 py-2">
                <span><b>{l.name}</b> <span className="text-sand-300">{l.address}</span></span>
                {manage && <button className="text-xs text-sand-300 hover:text-red-300" onClick={() => run(() => updateOrg(user.id, org.id, { locations: org.locations.filter((x) => x.id !== l.id) }))}>Remove</button>}
              </li>
            ))}
            {org.locations.length === 0 && <li className="text-sand-300">No locations yet.</li>}
          </ul>
          {manage && (
            <form className="mt-3 grid gap-2 sm:grid-cols-[1fr_1.5fr_auto]" onSubmit={(e) => {
              e.preventDefault(); const f = new FormData(e.currentTarget);
              run(() => updateOrg(user.id, org.id, { locations: [...org.locations, { id: uid(), name: String(f.get("n")), address: String(f.get("a")) }] }));
              e.currentTarget.reset();
            }}>
              <Input name="n" placeholder="Name" required /><Input name="a" placeholder="Address" /><Button variant="secondary" type="submit">Add</Button>
            </form>
          )}
        </Card>

        <div className="space-y-6">
          <Card>
            <h2 className="mb-1 font-semibold">Team & roles</h2>
            <p className="mb-4 text-xs text-sand-300"><b>Owner</b>: everything, including settings and billing. <b>Approver</b>: approves or rejects checks. <b>Member</b>: submits checks.</p>
            <ul className="space-y-2">
              {members.map((m) => {
                const u = db.users.find((x) => x.id === m.userId)!;
                return (
                  <li key={m.userId} className="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-navy-950 px-3 py-2 text-sm">
                    <span>{u.name} <span className="text-xs text-sand-300">{u.email}</span>{u.id === user.id && <Badge tone="orange">you</Badge>}</span>
                    {manage ? (
                      <span className="flex items-center gap-2">
                        <Select value={m.role} onChange={(e) => run(() => setRole(user.id, org.id, m.userId, e.target.value as Role), setMemberErr)} className="w-auto py-1">
                          {(["owner", "approver", "member"] as Role[]).map((r) => <option key={r} value={r}>{ROLE_LABEL[r]}</option>)}
                        </Select>
                        {u.id !== user.id && <button className="text-xs text-sand-300 hover:text-red-300" onClick={() => run(() => removeMember(user.id, org.id, m.userId), setMemberErr)}>Remove</button>}
                      </span>
                    ) : <Badge>{ROLE_LABEL[m.role]}</Badge>}
                  </li>
                );
              })}
            </ul>
            {manage && (
              <form className="mt-4 space-y-2" onSubmit={(e) => {
                e.preventDefault(); const f = new FormData(e.currentTarget); const form = e.currentTarget;
                run(() => { addMember(user.id, org.id, String(f.get("name")), String(f.get("email")), f.get("role") as Role); form.reset(); }, setMemberErr);
              }}>
                <div className="grid gap-2 sm:grid-cols-2">
                  <Input name="name" placeholder="Name" required /><Input name="email" type="email" placeholder="Email" required />
                </div>
                <div className="flex gap-2">
                  <Select name="role" defaultValue="member" className="w-auto">{(["member", "approver", "owner"] as Role[]).map((r) => <option key={r} value={r}>{ROLE_LABEL[r]}</option>)}</Select>
                  <Button type="submit" variant="secondary">Invite</Button>
                </div>
                <p className="text-xs text-sand-300/70">Demo: invited people are added right away. Use &ldquo;Acting as&rdquo; at the top to try their role. Email invites turn on with the real database.</p>
              </form>
            )}
            <div className="mt-2"><ErrorBox>{memberErr}</ErrorBox></div>
          </Card>

          <Card>
            <h2 className="mb-4 font-semibold">Modules</h2>
            <ul className="space-y-2">
              {MODULES.map((m) => (
                <li key={m.id} className="flex items-center justify-between rounded-lg bg-navy-950 px-3 py-2 text-sm">
                  <span>{m.icon} {m.name}</span>
                  {m.status === "coming_soon" ? <Badge>Coming soon</Badge> : (
                    <label className="flex items-center gap-2">
                      <input type="checkbox" disabled={!manage} checked={org.modules[m.id] !== false} onChange={(e) => setModule(user.id, org.id, m.id, e.target.checked)} className="h-4 w-4 accent-desert-500" />
                      {org.modules[m.id] !== false ? "On" : "Off"}
                    </label>
                  )}
                </li>
              ))}
            </ul>
          </Card>

          {manage && (
            <Card className="border-red-500/30">
              <h2 className="mb-2 font-semibold">Reset demo</h2>
              <p className="mb-3 text-sm text-sand-300">Erases all demo accounts, organizations and checks saved in this browser.</p>
              <Button variant="danger" onClick={() => { if (confirm("Erase all demo data in this browser?")) { resetDemo(); router.push("/"); } }}>Erase demo data</Button>
            </Card>
          )}
        </div>
      </div>
    </>
  );
}
