# Arrakis Comply: Progress

> New session? Start with: "Read PROGRESS.md and continue."

## Live URL
- **https://arrakis-comply.vercel.app** (Vercel account team: "Dingo", Hobby plan)
- Code: https://github.com/scox2682-dot/arrakis-comply (branch `main`)

## Phase status
| Phase | Status |
|---|---|
| 1. Project setup + hello page on Vercel | ✅ Done, live |
| 2. Auth + organizations + roles | ⏳ Not started |
| 3. Ads & Labels Checker | ⏳ Not started |
| 4. Approval workflow + audit log + PDF export | ⏳ Not started |
| 5. Stripe billing (test mode) | ⏳ Not started |
| 6. Landing page + polish | ⏳ Not started |

## What's built
- Next.js 15 (App Router) + TypeScript + Tailwind 4, `src/` layout
- Brand colors (navy + desert orange) in `src/app/globals.css`
- Product name, tagline, disclaimer, and Claude model name in ONE place: `src/config/app.ts`
- `src/modules/` folder: one subfolder per module (starting in Phase 3)
- `.env.example` lists every environment variable the app will need (names only, no values)

## Accounts / keys still needed
- [x] GitHub account (username: scox2682-dot), repo `arrakis-comply` created
- [x] Claude GitHub App installed on `arrakis-comply`
- [x] Vercel account + project `arrakis-comply` created
- [ ] (Optional) Vercel ↔ GitHub auto-deploy: Vercel → Account Settings → Authentication → Connect GitHub. Until then, Claude deploys with the Vercel CLI (`vercel deploy --prod`), which needs a fresh `vercel login` each new session
- [ ] (Recommended) Turn on 2FA for Vercel: https://vercel.com/account/settings/authentication
- [ ] Supabase project (Phase 2)
- [ ] Anthropic API credits + key (Phase 3)
- [ ] Stripe account in test mode (Phase 5)

## Where secrets go
Never in code or chat. They go in Vercel → Project → Settings → Environment Variables
(or Claude sets them via the Vercel CLI after you paste them into a secure form).

## Notes / decisions
- HB 2179 effective date (July 1, 2026) has passed; the rules will be seeded from the statute as currently in force, each flagged "needs lawyer review".
- Vercel Hobby (free) is non-commercial; upgrade to Pro (~$20/mo) before taking paying customers.
- Vercel setup guide steps (vercel.com/get-started.md): CLI installed ✓; Vercel agent plugin and MCP connection skipped (blocked by a safety check because they change Claude's own setup; not needed to deploy).
