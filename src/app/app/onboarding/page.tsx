"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button, Card, ErrorBox, Field, Input, Select } from "@/components/ui";
import { createOrg, useSession, type LicenseType } from "@/lib/demo-store";
import { LICENSE_TYPES } from "@/config/license";


export default function Onboarding() {
  const { user, org } = useSession();
  const router = useRouter();
  const [err, setErr] = useState("");
  const [locs, setLocs] = useState([{ name: "", address: "" }]);
  if (!user) return null;
  if (org) { router.replace("/app"); return null; }

  return (
    <div className="mx-auto max-w-2xl">
      <h1 className="text-2xl font-bold">Set up your business</h1>
      <p className="mt-1 mb-6 text-sm text-sand-300">This appears on your compliance reports and is used to check that your ads identify you correctly.</p>
      <Card>
        <form
          className="space-y-4"
          onSubmit={(e) => {
            e.preventDefault();
            const f = new FormData(e.currentTarget);
            try {
              createOrg(user.id, {
                name: String(f.get("name")).trim(),
                licenseNumber: String(f.get("license")).trim(),
                licenseType: f.get("type") as LicenseType,
                locations: locs.filter((l) => l.name.trim()),
              });
              router.push("/app");
            } catch (x) { setErr((x as Error).message); }
          }}
        >
          <Field label="Business name" hint="Exactly as it should appear in your ads."><Input name="name" required placeholder="e.g. Saguaro Wellness" /></Field>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="ADHS license / registration number"><Input name="license" required placeholder="e.g. 00000123ESXX12345678" /></Field>
            <Field label="License type">
              <Select name="type" defaultValue="dispensary">
                {LICENSE_TYPES.map((t) => <option key={t.id} value={t.id}>{t.label}</option>)}
              </Select>
            </Field>
          </div>
          <div>
            <span className="mb-1 block text-sm font-medium">Locations</span>
            <div className="space-y-2">
              {locs.map((l, i) => (
                <div key={i} className="grid gap-2 sm:grid-cols-[1fr_2fr]">
                  <Input placeholder="Location name" value={l.name} onChange={(e) => setLocs(locs.map((x, j) => (j === i ? { ...x, name: e.target.value } : x)))} />
                  <Input placeholder="Address" value={l.address} onChange={(e) => setLocs(locs.map((x, j) => (j === i ? { ...x, address: e.target.value } : x)))} />
                </div>
              ))}
            </div>
            <button type="button" className="mt-2 text-sm text-desert-400 hover:underline" onClick={() => setLocs([...locs, { name: "", address: "" }])}>
              + Add another location
            </button>
          </div>
          <ErrorBox>{err}</ErrorBox>
          <Button type="submit">Create organization</Button>
        </form>
      </Card>
    </div>
  );
}
