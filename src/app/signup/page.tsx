"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { AuthShell } from "@/components/auth-shell";
import { Button, ErrorBox, Field, Input } from "@/components/ui";
import { signUp } from "@/lib/demo-store";
import { TRIAL } from "@/config/plans";

export default function SignUp() {
  const router = useRouter();
  const [err, setErr] = useState("");
  return (
    <AuthShell title="Start your free trial" footer={<>Already have an account? <Link className="text-desert-400 hover:underline" href="/login">Log in</Link></>}>
      <p className="-mt-3 mb-5 text-sm text-sand-300">{TRIAL.days} days or {TRIAL.checks} checks, whichever comes first. No card needed.</p>
      <form
        className="space-y-4"
        onSubmit={(e) => {
          e.preventDefault();
          const f = new FormData(e.currentTarget);
          try {
            signUp(String(f.get("name")), String(f.get("email")), String(f.get("password")));
            router.push("/app/onboarding");
          } catch (x) { setErr((x as Error).message); }
        }}
      >
        <Field label="Your name"><Input name="name" required autoComplete="name" /></Field>
        <Field label="Work email"><Input name="email" type="email" required autoComplete="email" /></Field>
        <Field label="Password" hint="At least 8 characters."><Input name="password" type="password" required minLength={8} autoComplete="new-password" /></Field>
        <ErrorBox>{err}</ErrorBox>
        <Button className="w-full" type="submit">Create account</Button>
      </form>
    </AuthShell>
  );
}
