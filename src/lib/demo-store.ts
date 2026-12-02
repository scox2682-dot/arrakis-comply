"use client";
/**
 * DEMO DATA LAYER (browser-only, localStorage).
 * Mirrors the database tables that Supabase will hold in production:
 * users, organizations, memberships, org_modules, checks, audit_log.
 * Every function here has a 1:1 server equivalent to build in the Supabase phase.
 */
import { useSyncExternalStore } from "react";
import type { CheckResult } from "@/modules/ads-labels/types";
import type { PlanId } from "@/config/plans";
import { TRIAL } from "@/config/plans";

export type Role = "owner" | "approver" | "member";
export type LicenseType = "cultivation" | "manufacturing" | "dispensary" | "dual";

export interface User { id: string; email: string; name: string; password: string; createdAt: string }
export interface Location { id: string; name: string; address: string }
export interface Org {
  id: string;
  name: string;
  licenseNumber: string;
  licenseType: LicenseType;
  locations: Location[];
  plan: PlanId;
  billingInterval: "monthly" | "annual";
  trialEndsAt: string;
  modules: Record<string, boolean>;
  createdAt: string;
}
export interface Membership { orgId: string; userId: string; role: Role }
export type CheckStatus = "pending_approval" | "approved" | "rejected";
export interface Check {
  id: string;
  orgId: string;
  locationId?: string;
  title: string;
  channel: string;
  text: string;
  imageDataUrl?: string;
  imageName?: string;
  createdBy: string;
  createdAt: string;
  result: CheckResult;
  status: CheckStatus;
  decision?: { by: string; at: string; decision: "approved" | "rejected"; comment: string };
}
export interface AuditEntry {
  id: string;
  orgId: string;
  at: string;
  actorId: string;
  action: string;
  checkId?: string;
  details?: Record<string, unknown>;
}
interface DB {
  users: User[];
  orgs: Org[];
  memberships: Membership[];
  checks: Check[];
  audit: AuditEntry[];
  session: { userId: string | null; orgId: string | null };
}

const KEY = "arrakis-demo-v1";
const empty: DB = { users: [], orgs: [], memberships: [], checks: [], audit: [], session: { userId: null, orgId: null } };
let cache: DB | null = null;
const listeners = new Set<() => void>();

function load(): DB {
  if (cache) return cache;
  if (typeof window === "undefined") return empty;
  try {
    const raw = window.localStorage.getItem(KEY);
    cache = raw ? { ...empty, ...JSON.parse(raw) } : structuredClone(empty);
  } catch {
    cache = structuredClone(empty);
  }
  return cache!;
}

function save(next: DB) {
  cache = next;
  try {
    window.localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    throw new Error("Your browser's demo storage is full. Try a smaller image, or reset the demo in Settings.");
  }
  listeners.forEach((l) => l());
}

function mutate(fn: (db: DB) => void) {
  const db = structuredClone(load());
  fn(db);
  save(db);
  return db;
}

export const uid = () => Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4);

export function useDB(): DB {
  return useSyncExternalStore(
    (cb) => {
      listeners.add(cb);
      const onStorage = (e: StorageEvent) => { if (e.key === KEY) { cache = null; cb(); } };
      window.addEventListener("storage", onStorage);
      return () => { listeners.delete(cb); window.removeEventListener("storage", onStorage); };
    },
    load,
    () => empty
  );
}

function log(db: DB, e: Omit<AuditEntry, "id" | "at">) {
  db.audit.unshift({ id: uid(), at: new Date().toISOString(), ...e });
}

// ---------- auth ----------
export function signUp(name: string, email: string, password: string) {
  const db = load();
  if (db.users.some((u) => u.email.toLowerCase() === email.toLowerCase())) throw new Error("An account with that email already exists. Log in instead.");
  if (password.length < 8) throw new Error("Password must be at least 8 characters.");
  const user: User = { id: uid(), email, name, password, createdAt: new Date().toISOString() };
  mutate((d) => { d.users.push(user); d.session = { userId: user.id, orgId: null }; });
  return user;
}

export function logIn(email: string, password: string) {
  const db = load();
  const user = db.users.find((u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password);
  if (!user) throw new Error("Email or password is incorrect.");
  const m = db.memberships.find((x) => x.userId === user.id);
  mutate((d) => { d.session = { userId: user.id, orgId: m?.orgId ?? null }; });
  return user;
}

export function logOut() { mutate((d) => { d.session = { userId: null, orgId: null }; }); }

/** Demo only: switch which org member you are acting as, to test roles. */
export function actAs(userId: string) { mutate((d) => { d.session.userId = userId; }); }

export function resetDemo() { save(structuredClone(empty)); }

// ---------- orgs ----------
export function createOrg(userId: string, input: { name: string; licenseNumber: string; licenseType: LicenseType; locations: Omit<Location, "id">[] }) {
  const now = new Date();
  const org: Org = {
    id: uid(),
    name: input.name,
    licenseNumber: input.licenseNumber,
    licenseType: input.licenseType,
    locations: input.locations.map((l) => ({ ...l, id: uid() })),
    plan: "trial",
    billingInterval: "monthly",
    trialEndsAt: new Date(now.getTime() + TRIAL.days * 864e5).toISOString(),
    modules: { "ads-labels": true },
    createdAt: now.toISOString(),
  };
  mutate((d) => {
    d.orgs.push(org);
    d.memberships.push({ orgId: org.id, userId, role: "owner" });
    d.session.orgId = org.id;
    log(d, { orgId: org.id, actorId: userId, action: "org.created", details: { name: org.name } });
  });
  return org;
}

export function updateOrg(actorId: string, orgId: string, patch: Partial<Org>) {
  mutate((d) => {
    const o = d.orgs.find((x) => x.id === orgId)!;
    Object.assign(o, patch);
    log(d, { orgId, actorId, action: "org.updated", details: { fields: Object.keys(patch) } });
  });
}

export function setModule(actorId: string, orgId: string, moduleId: string, on: boolean) {
  mutate((d) => {
    const o = d.orgs.find((x) => x.id === orgId)!;
    o.modules[moduleId] = on;
    log(d, { orgId, actorId, action: on ? "module.enabled" : "module.disabled", details: { module: moduleId } });
  });
}

export function addMember(actorId: string, orgId: string, name: string, email: string, role: Role) {
  mutate((d) => {
    let u = d.users.find((x) => x.email.toLowerCase() === email.toLowerCase());
    if (!u) { u = { id: uid(), email, name, password: "demo-password", createdAt: new Date().toISOString() }; d.users.push(u); }
    if (d.memberships.some((m) => m.orgId === orgId && m.userId === u!.id)) throw new Error("That person is already a member.");
    d.memberships.push({ orgId, userId: u.id, role });
    log(d, { orgId, actorId, action: "member.added", details: { email, role } });
  });
}

export function setRole(actorId: string, orgId: string, userId: string, role: Role) {
  mutate((d) => {
    const m = d.memberships.find((x) => x.orgId === orgId && x.userId === userId)!;
    if (m.role === "owner" && role !== "owner" && d.memberships.filter((x) => x.orgId === orgId && x.role === "owner").length === 1)
      throw new Error("An organization needs at least one Owner.");
    m.role = role;
    log(d, { orgId, actorId, action: "member.role_changed", details: { userId, role } });
  });
}

export function removeMember(actorId: string, orgId: string, userId: string) {
  mutate((d) => {
    const m = d.memberships.find((x) => x.orgId === orgId && x.userId === userId);
    if (m?.role === "owner" && d.memberships.filter((x) => x.orgId === orgId && x.role === "owner").length === 1)
      throw new Error("You can't remove the only Owner.");
    d.memberships = d.memberships.filter((x) => !(x.orgId === orgId && x.userId === userId));
    log(d, { orgId, actorId, action: "member.removed", details: { userId } });
  });
}

export function setPlan(actorId: string, orgId: string, plan: PlanId, interval: "monthly" | "annual", coupon?: string) {
  mutate((d) => {
    const o = d.orgs.find((x) => x.id === orgId)!;
    o.plan = plan; o.billingInterval = interval;
    log(d, { orgId, actorId, action: "billing.plan_changed", details: { plan, interval, coupon: coupon || undefined, mode: "demo" } });
  });
}

// ---------- checks ----------
export function createCheck(actorId: string, c: Omit<Check, "id" | "createdAt" | "createdBy" | "status">) {
  const check: Check = { ...c, id: uid(), createdAt: new Date().toISOString(), createdBy: actorId, status: "pending_approval" };
  mutate((d) => {
    d.checks.unshift(check);
    log(d, { orgId: c.orgId, actorId, action: "check.submitted", checkId: check.id, details: { channel: c.channel, title: c.title } });
    log(d, {
      orgId: c.orgId, actorId: "system", action: "check.ai_result", checkId: check.id,
      details: { status: c.result.status, findings: c.result.findings.length, engine: c.result.engine, ruleSetVersion: c.result.ruleSetVersion },
    });
  });
  return check;
}

export function decideCheck(actorId: string, checkId: string, decision: "approved" | "rejected", comment: string) {
  mutate((d) => {
    const c = d.checks.find((x) => x.id === checkId)!;
    c.status = decision;
    c.decision = { by: actorId, at: new Date().toISOString(), decision, comment };
    log(d, { orgId: c.orgId, actorId, action: decision === "approved" ? "check.approved" : "check.rejected", checkId, details: { comment } });
  });
}

export function logEvent(orgId: string, actorId: string, action: string, checkId?: string, details?: Record<string, unknown>) {
  mutate((d) => log(d, { orgId, actorId, action, checkId, details }));
}

// ---------- helpers ----------
export function useSession() {
  const db = useDB();
  const user = db.users.find((u) => u.id === db.session.userId) ?? null;
  const org = db.orgs.find((o) => o.id === db.session.orgId) ?? null;
  const membership = org && user ? db.memberships.find((m) => m.orgId === org.id && m.userId === user.id) ?? null : null;
  return { db, user, org, role: membership?.role ?? null };
}

export const can = {
  submit: (r: Role | null) => !!r,
  approve: (r: Role | null) => r === "owner" || r === "approver",
  manage: (r: Role | null) => r === "owner",
};

export function checksThisMonth(db: DB, orgId: string) {
  const now = new Date();
  return db.checks.filter((c) => {
    const d = new Date(c.createdAt);
    return c.orgId === orgId && d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
  }).length;
}

export const userName = (db: DB, id: string) => (id === "system" ? "System (AI review)" : db.users.find((u) => u.id === id)?.name ?? "Unknown user");
