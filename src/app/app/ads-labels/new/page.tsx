"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button, ButtonLink, Card, Disclaimer, ErrorBox, Field, Input, PageHeader, Select, Textarea } from "@/components/ui";
import { CHANNELS } from "@/modules/ads-labels/channels";
import { analyzeDemo } from "@/modules/ads-labels/analyze-demo";
import { getRuleSet } from "@/modules/ads-labels/rules";
import { createCheck, useSession } from "@/lib/demo-store";
import { downscaleImage } from "@/lib/image";
import { usageGate } from "@/lib/usage";

const SAMPLES = [
  {
    label: "Holiday post (risky)",
    channel: "instagram",
    title: "Holiday promo post",
    text: "🎅 Santa's sleigh is loaded! Our new Skittlez gummies hit 32% THC. Cures stress fast. Swing by this weekend! #holiday #cannabis",
  },
  {
    label: "Clean post",
    channel: "facebook",
    title: "Weekend hours post",
    text: "Extended weekend hours at Saguaro Wellness, open 9am to 10pm. Adults 21+ only. Saguaro Wellness, License #00000123ESXX12345678. Do not use marijuana if you are under twenty-one years of age or pregnant. Keep marijuana out of reach of children.",
  },
];

export default function NewCheck() {
  const { db, user, org } = useSession();
  const router = useRouter();
  const [image, setImage] = useState<{ dataUrl: string; name: string } | null>(null);
  const [text, setText] = useState("");
  const [title, setTitle] = useState("");
  const [channel, setChannel] = useState("instagram");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  if (!org || !user) return null;
  const gate = usageGate(db, org);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setErr("");
    if (!text.trim() && !image) return setErr("Add an image, some text, or both.");
    setBusy(true);
    await new Promise((r) => setTimeout(r, 900)); // feels like a review; real AI call goes here
    try {
      const ruleSet = getRuleSet("AZ");
      const result = analyzeDemo({ text, channel, hasImage: !!image, businessName: org!.name, licenseNumber: org!.licenseNumber }, ruleSet);
      const check = createCheck(user!.id, {
        orgId: org!.id,
        title: title.trim() || (image?.name ?? text.slice(0, 40)) || "Untitled check",
        channel, text, imageDataUrl: image?.dataUrl, imageName: image?.name, result,
      });
      router.push(`/app/ads-labels/${check.id}`);
    } catch (x) { setErr((x as Error).message); setBusy(false); }
  }

  return (
    <div className="mx-auto max-w-3xl">
      <PageHeader title="New check" subtitle={gate.label} />
      {gate.blocked ? (
        <Card className="text-center">
          <p className="font-semibold">{gate.blocked}</p>
          <ButtonLink href="/app/billing" className="mt-4">See plans</ButtonLink>
        </Card>
      ) : (
        <Card>
          <div className="mb-5 flex flex-wrap items-center gap-2 text-xs">
            <span className="text-sand-300">Try a sample:</span>
            {SAMPLES.map((s) => (
              <button key={s.label} type="button" className="rounded-full border border-navy-600 px-3 py-1 hover:border-desert-500"
                onClick={() => { setText(s.text.replaceAll("Saguaro Wellness", org.name).replaceAll("00000123ESXX12345678", org.licenseNumber)); setChannel(s.channel); setTitle(s.title); }}>
                {s.label}
              </button>
            ))}
          </div>
          <form onSubmit={submit} className="space-y-5">
            <Field label="Name this check" hint="So you can find it later, e.g. 'Dec IG post: holiday hours'.">
              <Input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Optional" />
            </Field>
            <Field label="Where will this run?">
              <Select value={channel} onChange={(e) => setChannel(e.target.value)}>
                {CHANNELS.map((c) => <option key={c.id} value={c.id}>{c.label}</option>)}
              </Select>
            </Field>
            <Field label="Image (ad, social post, jar, label or packaging)" hint="JPG or PNG.">
              <div className="flex flex-wrap items-center gap-4">
                <label className="cursor-pointer rounded-lg border border-dashed border-navy-600 px-4 py-6 text-center text-sm text-sand-300 hover:border-desert-500">
                  {image ? "Replace image" : "Click to upload"}
                  <input type="file" accept="image/*" className="hidden" onChange={async (e) => {
                    const f = e.target.files?.[0]; if (!f) return;
                    try { setImage({ dataUrl: await downscaleImage(f), name: f.name }); } catch (x) { setErr((x as Error).message); }
                  }} />
                </label>
                {image && (
                  <div className="flex items-center gap-3">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={image.dataUrl} alt="" className="h-20 rounded border border-navy-700" />
                    <button type="button" className="text-xs text-sand-300 hover:text-red-300" onClick={() => setImage(null)}>Remove</button>
                  </div>
                )}
              </div>
            </Field>
            <Field label="Ad copy, caption and hashtags" hint="Paste all the words that appear in or with the ad, including any fine print.">
              <Textarea rows={6} value={text} onChange={(e) => setText(e.target.value)} placeholder="Paste caption, ad text, hashtags, label text…" />
            </Field>
            <ErrorBox>{err}</ErrorBox>
            <Button type="submit" disabled={busy} className="w-full sm:w-auto">{busy ? "Reviewing against Arizona rules…" : "Run compliance check"}</Button>
          </form>
        </Card>
      )}
      <Disclaimer className="mt-6" />
    </div>
  );
}
