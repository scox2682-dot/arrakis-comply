"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { AuthShell } from "@/components/auth-shell";
import { Button, ErrorBox, Field, Input } from "@/components/ui";
import { logIn } from "@/lib/demo-store";

export default function Login() {
  const router = useRouter();
  const [err, setErr] = useState("");
  const [magic, setMagic] = useState(false);
  return (
    <AuthShell title="Log in" footer={<>New here? <Link className="text-desert-400 hover:underline" href="/signup">Start a free trial</Link></>}>
      <form
        className="space-y-4"
        onSubmit={(e) => {
          e.preventDefault();
          const f = new FormData(e.currentTarget);
          try { logIn(String(f.get("email")), String(f.get("password"))); router.push("/app"); }
          catch (x) { setErr((x as Error).message); }
        }}
      >
        <Field label="Email"><Input name="email" type="email" required autoComplete="email" /></Field>
        <Field label="Password"><Input name="password" type="password" required autoComplete="current-password" /></Field>
        <ErrorBox>{err}</ErrorBox>
        <Button className="w-full" type="submit">Log in</Button>
        <button type="button" onClick={() => setMagic(true)} className="w-full text-center text-xs text-sand-300 hover:text-sand-100">
          Email me a sign-in link instead
        </button>
        {magic && <p className="text-center text-xs text-desert-400">Sign-in links turn on when the real database is connected.</p>}
      </form>
    </AuthShell>
  );
}
