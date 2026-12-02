import az from "./az.json";
import type { RuleSet } from "../types";

/** Rule sets by state. Add a new state by adding a JSON file and registering it here. */
export const RULE_SETS: Record<string, RuleSet> = { AZ: az as RuleSet };
export const getRuleSet = (state = "AZ") => RULE_SETS[state];
