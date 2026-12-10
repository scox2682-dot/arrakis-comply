# Arrakis Comply

**Spell-check for cannabis ad compliance, built for Arizona.** Dispensaries paste in an ad, a social post or a package label and get back a list of what would break state advertising and labeling rules, before it goes out.

🔗 **Live demo:** https://arrakis-comply.vercel.app (click-through, no account or key needed)

---

## The problem

Cannabis marketing in Arizona is tightly regulated (A.R.S. 36-2859 and related rules), and one bad post can bring a penalty or disciplinary action. Most dispensaries have no compliance staff, so ads are checked by whoever has time, if they are checked at all. There is no written record of who approved what.

## What it does

- **Ads & Labels Checker.** Upload an image or paste text, pick the channel (Instagram, billboard, packaging and so on), and get findings tied to the specific rule they break.
- **Rules as data.** The Arizona rule set (20 rules from the statutes) is an editable file, so new states or rule changes don't need code changes. Every rule is marked for lawyer review.
- **Approval workflow.** Staff submit, managers approve or reject with comments. Permissions depend on each person's role.
- **Audit trail.** A permanent log of every check and decision, with PDF reports per check, a monthly summary PDF and CSV export, ready for an inspector.
- **Teams and plans.** Organizations, roles, a free trial, three paid plans (Starter $149, Pro $299, Multi-location $499 a month) with an annual discount and a founding-customer coupon.
- **Landing page.** Problem, how it works, pricing, FAQ and a book-a-demo form.

## Status

This is a **working demo** built to put in front of prospective customers first, before paying for infrastructure. Everything is clickable. Data lives in the visitor's browser, and the checker uses a rule-driven text scan for now.

Each demo piece has a clean swap-in point for the real service:

| Piece | Demo now | Next |
|---|---|---|
| Accounts and data | Browser storage | Supabase (database, row-level security, magic-link login) |
| Checker | Rule-driven text scan | Claude reading the image and text against the rule set |
| Billing | Plan switching, no charge | Stripe |

Progress notes are in [`PROGRESS.md`](PROGRESS.md).

## Built with

Designed by me and built with [Claude Code](https://claude.com/claude-code). Next.js, TypeScript, Tailwind CSS, deployed on Vercel.

*Compliance assistance tool, not legal advice.*
