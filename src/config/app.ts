/**
 * Central app settings. Rename the product here and it updates everywhere.
 */
export const APP = {
  name: "Arrakis Comply",
  company: "Arrakis Consulting",
  tagline: "Your judgment, amplified.",
  headline: "Spell-check for cannabis ad compliance, built for Arizona.",
  disclaimer: "Compliance assistance tool, not legal advice.",
} as const;

/** The Claude model used by the Ads & Labels Checker. Change it in one place. */
export const CLAUDE_MODEL = process.env.CLAUDE_MODEL ?? "claude-sonnet-5-5";
