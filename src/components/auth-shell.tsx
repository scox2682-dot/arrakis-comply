import Link from "next/link";
import { APP } from "@/config/app";
import { GuidingStar } from "./ui";

export function AuthShell({ title, children, footer }: { title: string; children: React.ReactNode; footer: React.ReactNode }) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-gradient-to-b from-navy-950 to-navy-900 px-4 py-12">
      <div className="w-full max-w-md">
        <Link href="/" className="mb-8 flex items-center justify-center gap-2 text-lg font-bold">
          <GuidingStar /> {APP.name}
        </Link>
        <div className="rounded-2xl border border-navy-700 bg-navy-900 p-8 shadow-2xl">
          <h1 className="mb-6 text-xl font-bold">{title}</h1>
          {children}
        </div>
        <div className="mt-6 text-center text-sm text-sand-300">{footer}</div>
        <p className="mt-4 text-center text-xs text-sand-300/60">Demo mode: accounts are stored only in this browser.</p>
      </div>
    </main>
  );
}
