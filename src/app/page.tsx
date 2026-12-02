import Link from "next/link";
import { APP } from "@/config/app";
import { ANNUAL_DISCOUNT, PLANS, TRIAL } from "@/config/plans";
import { ButtonLink, GuidingStar } from "@/components/ui";
import { DemoForm } from "@/components/demo-form";

const FAQ = [
  ["Is this legal advice?", "No. Arrakis Comply is a compliance assistance tool. It flags likely problems and suggests fixes; a person at your business makes every final decision, and we recommend your attorney reviews your marketing program."],
  ["Which rules does it check?", "Arizona's marijuana advertising statute (A.R.S. 36-2859, as amended by HB 2179), packaging restrictions (36-2860), and labeling requirements, including the required warning, license-number identification, under-21 appeal, potency claims, health claims and placement limits."],
  ["What are the penalties?", "Advertising violations are enforced by the Attorney General. Licensed establishments face ADHS disciplinary action against their license, and other individuals or entities that advertise in violation face civil penalties of $20,000 per violation."],
  ["Does it replace my POS or Metrc?", "No. It sits on top of the systems you already use. It never replaces your seed-to-sale or inventory system of record."],
  ["Can I cancel anytime?", "Yes. Manage or cancel your subscription yourself from the billing portal, with no phone call required."],
  ["What does the free trial include?", `${TRIAL.days} days or ${TRIAL.checks} checks, whichever comes first, with no card required.`],
];

export default function Landing() {
  return (
    <div className="bg-navy-950">
      <header className="sticky top-0 z-10 border-b border-navy-800/80 bg-navy-950/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <Link href="/" className="flex items-center gap-2 font-bold"><GuidingStar className="h-5 w-5" />{APP.name}</Link>
          <nav className="hidden gap-6 text-sm text-sand-300 md:flex">
            <a href="#how" className="hover:text-sand-100">How it works</a>
            <a href="#pricing" className="hover:text-sand-100">Pricing</a>
            <a href="#faq" className="hover:text-sand-100">FAQ</a>
            <a href="#demo" className="hover:text-sand-100">Book a demo</a>
          </nav>
          <div className="flex gap-2">
            <ButtonLink href="/login" variant="ghost">Log in</ButtonLink>
            <ButtonLink href="/signup">Start free trial</ButtonLink>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(232,121,43,0.18),transparent_60%)]" />
        <div className="relative mx-auto max-w-6xl px-4 pt-20 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-desert-400">{APP.company}</p>
          <h1 className="mx-auto mt-4 max-w-4xl text-4xl font-bold leading-tight sm:text-6xl">
            Spell-check for cannabis ad compliance, <span className="text-desert-500">built for Arizona.</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-sand-300">
            Upload an ad, social post or label. Get it checked against Arizona&rsquo;s advertising and labeling rules in seconds, with clear fixes and a human sign-off that&rsquo;s logged for your records.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <ButtonLink href="/signup" className="px-6 py-3 text-base">Start free trial</ButtonLink>
            <ButtonLink href="#demo" variant="secondary" className="px-6 py-3 text-base">Book a demo</ButtonLink>
          </div>
          <p className="mt-4 text-sm italic text-desert-400">{APP.tagline}</p>
          <svg viewBox="0 0 1200 120" className="mt-16 -mb-px w-full text-navy-900" fill="currentColor" preserveAspectRatio="none" aria-hidden>
            <path d="M0 120 L0 90 Q150 60 300 85 T600 80 T900 70 T1200 85 L1200 120 Z" />
            <path d="M880 80 v-50 a6 6 0 0 1 12 0 v50 M892 50 h12 v-14 a5 5 0 0 1 10 0 v22 h-22 M880 58 h-12 v-12 a5 5 0 0 1 10 0" className="text-navy-800" />
          </svg>
        </div>
      </section>

      {/* Problem */}
      <section className="border-y border-navy-800 bg-navy-900">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-16 md:grid-cols-3">
          <div className="md:col-span-1">
            <h2 className="text-3xl font-bold">One post can cost <span className="text-desert-500">$20,000.</span></h2>
          </div>
          <div className="space-y-4 text-sand-300 md:col-span-2">
            <p>Arizona&rsquo;s marijuana advertising law, as amended by <b className="text-sand-100">HB 2179</b>, is enforced by the Attorney General. It allows civil penalties of up to <b className="text-sand-100">$20,000 per violation</b> for unlicensed advertisers, and ADHS discipline against licensed establishments.</p>
            <p>The rules are specific: an exact printed warning, your name and license number on every ad, no cartoons or Santa, no candy look-alikes, no potency numbers, no health claims, and audience and placement limits. Busy marketing teams miss things.</p>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how" className="mx-auto max-w-6xl px-4 py-20">
        <h2 className="text-center text-3xl font-bold">How it works</h2>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {[
            ["1", "Upload", "Drop in an image of the ad, post or package, paste the caption, and pick where it will run."],
            ["2", "Review", "Each item is checked against Arizona's rule set. You get a clear status, every flagged issue, why it matters, and a suggested fix."],
            ["3", "Approve", "An approver at your business signs off or sends it back. Every decision is logged, and you can export a PDF report anytime."],
          ].map(([n, t, d]) => (
            <div key={n} className="rounded-2xl border border-navy-700 bg-navy-900 p-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-desert-500 font-bold text-navy-950">{n}</div>
              <h3 className="mt-4 text-xl font-semibold">{t}</h3>
              <p className="mt-2 text-sand-300">{d}</p>
            </div>
          ))}
        </div>
        <p className="mx-auto mt-10 max-w-2xl text-center text-sm text-sand-300">
          Human-in-the-loop by design: the software flags and suggests, and <b className="text-sand-100">your people decide</b>. It works alongside your POS, Metrc and QuickBooks, never in place of them.
        </p>
      </section>

      {/* Pricing */}
      <section id="pricing" className="border-y border-navy-800 bg-navy-900">
        <div className="mx-auto max-w-6xl px-4 py-20">
          <h2 className="text-center text-3xl font-bold">Simple pricing</h2>
          <p className="mt-2 text-center text-sand-300">Free trial: {TRIAL.days} days or {TRIAL.checks} checks. Save {ANNUAL_DISCOUNT * 100}% with annual billing. Cancel anytime.</p>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {PLANS.map((p) => (
              <div key={p.id} className={`rounded-2xl border p-6 ${p.id === "pro" ? "border-desert-500 bg-navy-800" : "border-navy-700 bg-navy-950"}`}>
                {p.id === "pro" && <div className="mb-2 text-xs font-semibold uppercase tracking-wide text-desert-400">Most popular</div>}
                <h3 className="text-xl font-semibold">{p.name}</h3>
                <p className="mt-1 text-sm text-sand-300">{p.blurb}</p>
                <div className="mt-4 text-4xl font-bold">${p.monthly}<span className="text-base font-normal text-sand-300">/mo</span></div>
                <ul className="mt-6 space-y-2 text-sm">{p.features.map((f) => <li key={f}><span className="text-desert-400">✓</span> {f}</li>)}</ul>
                <ButtonLink href="/signup" variant={p.id === "pro" ? "primary" : "secondary"} className="mt-6 w-full">Start free trial</ButtonLink>
              </div>
            ))}
          </div>
          <p className="mt-6 text-center text-xs text-sand-300/70">Founding member pricing available. Ask us. More modules (agent licenses, SOPs, delivery, security, QuickBooks, compliance calendar) coming as add-ons.</p>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="mx-auto max-w-3xl px-4 py-20">
        <h2 className="text-center text-3xl font-bold">Questions</h2>
        <div className="mt-10 space-y-3">
          {FAQ.map(([q, a]) => (
            <details key={q} className="group rounded-xl border border-navy-700 bg-navy-900 p-5">
              <summary className="cursor-pointer list-none font-semibold marker:hidden">{q}<span className="float-right text-desert-400 group-open:rotate-45">+</span></summary>
              <p className="mt-3 text-sm text-sand-300">{a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* Demo */}
      <section id="demo" className="border-t border-navy-800 bg-navy-900">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-20 md:grid-cols-2">
          <div>
            <h2 className="text-3xl font-bold">Book a demo</h2>
            <p className="mt-3 text-sand-300">See it check your own ads. We&rsquo;ll walk through your current marketing and show you exactly what would be flagged.</p>
            <p className="mt-6 text-sm italic text-desert-400">{APP.tagline}</p>
          </div>
          <div className="rounded-2xl border border-navy-700 bg-navy-950 p-6"><DemoForm /></div>
        </div>
      </section>

      <footer className="border-t border-navy-800 px-4 py-10 text-center text-xs text-sand-300/70">
        <div className="mb-2 flex items-center justify-center gap-2 text-sand-300"><GuidingStar className="h-4 w-4" />{APP.name} by {APP.company}</div>
        <p>{APP.disclaimer} Arrakis Comply is not affiliated with ADHS or the State of Arizona.</p>
        <p className="mt-1">© {new Date().getFullYear()} {APP.company}</p>
      </footer>
    </div>
  );
}
