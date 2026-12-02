# Arrakis Comply: Progress

> New session? Start with: "Read PROGRESS.md and continue."

## Live URL
- **https://arrakis-comply.vercel.app**: clickable DEMO (no accounts or keys needed)
- Code: https://github.com/scox2682-dot/arrakis-comply (branch `main`)
- Vercel: project `arrakis-comply` under team "Dingo" (Hobby plan)

## Current approach (decided 2026-12-02)
The owner wants a **click-through demo to show people first**, then to connect real services.
So the whole UI is built and works in **demo mode**: data lives in the visitor's browser (localStorage),
the checker uses a **rule-driven text scan** (no AI yet), and billing switches plans without charging.
Each demo piece has a clean swap-in point (below), so screens do not need rebuilding.

## Phase status
| Phase | Status |
|---|---|
| 1. Project setup + deploy | ✅ Done |
| 2. Auth + orgs + roles | 🟡 UI + logic done in demo mode; **Supabase (real DB, RLS, magic link) not connected** |
| 3. Ads & Labels Checker | 🟡 Upload/text/channel/results done; AZ rule set seeded as data; **Claude vision review not connected** (demo text engine) |
| 4. Approval workflow + audit log + PDF | ✅ Works in demo (role-gated approve/reject w/ comments, immutable log, per-check PDF, monthly PDF, CSV) |
| 5. Stripe billing | 🟡 Plans/annual 20%/FOUNDING coupon/trial (7 days or 3 checks)/Starter 25-check cap done in demo; **Stripe not connected** |
| 6. Landing page + polish | ✅ First version done (hero, problem, how it works, pricing, FAQ, book-a-demo form) |

## Where things live
- `src/config/app.ts`: product name, tagline, disclaimer, **Claude model name** (single value)
- `src/config/plans.ts`: prices, limits, trial, annual discount
- `src/modules/registry.ts`: module list (active / coming soon). One folder per module in `src/modules/<id>/`
- `src/modules/ads-labels/rules/az.json`: **Arizona rule set (editable data)**; `rules/index.ts` registers states
- `src/modules/ads-labels/analyze-demo.ts`: demo engine. Replace with a server route calling Claude that returns the same `CheckResult` type (`types.ts`)
- `src/lib/demo-store.ts`: demo data layer; each function maps 1:1 to a future Supabase table/action
  (users, organizations, memberships, org modules, checks, audit_log)
- `src/lib/usage.ts`: trial/plan limits

## Rule set notes (needs lawyer review)
- Version `AZ-2026.12.02-draft1`: 20 rules. 14 advertising rules from A.R.S. 36-2859 (current amended text fetched from azleg.gov),
  plus packaging/labeling rules from 36-2860 and 36-2854. Every rule is flagged `needsLegalReview: true`.
- **AZ-PKG-06 (ADHS label contents, A.A.C. Title 9 Ch. 18) is a placeholder**: the rule text lives on apps.azsos.gov,
  which this workspace could not reach. Fetch it and replace that rule. (`sourceVerified: false`)
- Penalty accuracy: 36-2859(K)'s $20,000/violation civil penalty applies to individuals/entities **other than** licensed
  establishments; licensees face ADHS discipline via AG enforcement. Landing page and FAQ word it this way.

## Next steps (in order)
1. Owner: review demo; adjust wording/pricing.
2. Connect Supabase: tables + Row Level Security per org, email/password + magic link, Storage for uploads.
   Easiest path: owner creates a Supabase **access token** (supabase.com → Account → Access Tokens) and saves it via the secure
   credential form; Claude then creates tables and sets Vercel env vars itself.
3. Connect Claude API (`ANTHROPIC_API_KEY` in Vercel env), server route for vision+text review, using rules JSON in the prompt.
4. Stripe test mode: products/prices, Checkout, customer portal, webhook, FOUNDING coupon.
5. Wire "Book a demo" form to email (currently stored only in the visitor's browser).

## Accounts / keys
- [x] GitHub (scox2682-dot), Claude GitHub App installed on `arrakis-comply`
- [x] Vercel account + project
- [x] Supabase project created ("Arrakis Comply"); not connected yet
- [ ] Anthropic API credits + key (later)
- [ ] Stripe test mode (later)
- [ ] (Optional) Vercel → Account Settings → Authentication → Connect GitHub (auto-deploy on push)
- [ ] (Recommended) Vercel 2FA

## Deploying
Claude deploys with the Vercel CLI (`vercel deploy --prod`). Each new cloud session needs a fresh `vercel login`
(Claude shows a link; the owner clicks Allow). The cloud environment "arrakis-comply" allows vercel.com, azleg.gov,
azdhs.gov and api.supabase.com.
