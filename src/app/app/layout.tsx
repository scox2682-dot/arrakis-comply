"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";
import { APP } from "@/config/app";
import { actAs, logOut, useSession } from "@/lib/demo-store";
import { useMounted } from "@/lib/use-mounted";
import { GuidingStar } from "@/components/ui";
import { ROLE_LABEL } from "@/components/status";

const NAV = [
  { href: "/app", label: "Dashboard" },
  { href: "/app/ads-labels", label: "Ads & Labels" },
  { href: "/app/audit", label: "Audit log" },
  { href: "/app/rules", label: "Rule set" },
  { href: "/app/settings", label: "Organization" },
  { href: "/app/billing", label: "Billing" },
];

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const mounted = useMounted();
  const { db, user, org, role } = useSession();
  const router = useRouter();
  const path = usePathname();

  useEffect(() => {
    if (!mounted) return;
    if (!user) router.replace("/login");
    else if (!org && path !== "/app/onboarding") router.replace("/app/onboarding");
  }, [mounted, user, org, path, router]);

  if (!mounted || !user) return <div className="min-h-screen bg-navy-950" />;

  const members = org ? db.memberships.filter((m) => m.orgId === org.id) : [];

  return (
    <div className="min-h-screen bg-navy-950">
      <div className="bg-desert-500/10 px-4 py-1.5 text-center text-xs text-desert-400 print:hidden">
        Demo mode: your data is saved only in this browser. The AI reviewer, database and billing connect in a later step.
      </div>
      <header className="border-b border-navy-800 bg-navy-900 print:hidden">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-6 gap-y-3 px-4 py-3">
          <Link href="/app" className="flex items-center gap-2 font-bold">
            <GuidingStar className="h-5 w-5" /> {APP.name}
          </Link>
          {org && (
            <nav className="flex flex-wrap gap-1 text-sm">
              {NAV.map((n) => {
                const active = n.href === "/app" ? path === "/app" : path.startsWith(n.href);
                return (
                  <Link key={n.href} href={n.href} className={`rounded-md px-3 py-1.5 ${active ? "bg-navy-700 text-sand-100" : "text-sand-300 hover:text-sand-100"}`}>
                    {n.label}
                  </Link>
                );
              })}
            </nav>
          )}
          <div className="ml-auto flex items-center gap-3 text-sm">
            {org && members.length > 1 && (
              <label className="flex items-center gap-1 text-xs text-sand-300" title="Demo only: switch users to test roles">
                Acting as
                <select
                  value={user.id}
                  onChange={(e) => actAs(e.target.value)}
                  className="rounded-md border border-navy-600 bg-navy-950 px-2 py-1 text-sand-100"
                >
                  {members.map((m) => (
                    <option key={m.userId} value={m.userId}>
                      {db.users.find((u) => u.id === m.userId)?.name} ({ROLE_LABEL[m.role]})
                    </option>
                  ))}
                </select>
              </label>
            )}
            {!(org && members.length > 1) && (
              <span className="text-sand-300">
                {user.name}
                {role && <span className="ml-1 text-xs text-desert-400">· {ROLE_LABEL[role]}</span>}
              </span>
            )}
            <button onClick={() => { logOut(); router.push("/"); }} className="text-sand-300 hover:text-sand-100">
              Log out
            </button>
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-4 py-8">{children}</main>
    </div>
  );
}
