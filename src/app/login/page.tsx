"use client";
import { useState, type FormEvent } from "react";
import { createClient } from "@/lib/supabase/client";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setBusy(true); setMessage("");
    try {
      const supabase = createClient();
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) throw error;
      window.location.assign("/app");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Sign-in failed.");
    } finally { setBusy(false); }
  }

  return <main className="mx-auto flex min-h-screen max-w-md flex-col justify-center px-6">
    <h1 className="text-3xl font-semibold">PSM AI Company</h1>
    <p className="mt-2 text-sm text-slate-600">Secure team sign-in</p>
    <form className="mt-8 space-y-4" onSubmit={submit}>
      <label className="block text-sm font-medium">Email
        <input className="mt-1 w-full rounded-lg border p-3" type="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
      </label>
      <label className="block text-sm font-medium">Password
        <input className="mt-1 w-full rounded-lg border p-3" type="password" autoComplete="current-password" required value={password} onChange={(e) => setPassword(e.target.value)} />
      </label>
      <button className="w-full rounded-lg bg-slate-900 p-3 font-medium text-white disabled:opacity-50" disabled={busy} type="submit">{busy ? "Signing in…" : "Sign in"}</button>
    </form>
    {message ? <p role="alert" className="mt-4 text-sm text-red-700">{message}</p> : null}
    <p className="mt-6 text-xs text-slate-500">Corporate access requires an administrator-provisioned active membership. AI roles remain advisory.</p>
  </main>;
}
