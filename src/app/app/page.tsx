import { redirect } from "next/navigation";
import { getCurrentPrincipal } from "@/lib/security/current-principal";

export const dynamic = "force-dynamic";

export default async function SecureWorkspacePage() {
  const principal = await getCurrentPrincipal();
  if (!principal) redirect("/login?reason=membership");
  return <main className="mx-auto max-w-5xl px-6 py-12">
    <p className="text-sm font-medium uppercase tracking-wide text-slate-500">Authenticated workspace</p>
    <h1 className="mt-2 text-3xl font-semibold">PSM AI Company</h1>
    <dl className="mt-8 grid gap-4 rounded-xl border p-6 sm:grid-cols-2">
      <div><dt className="text-sm text-slate-500">Corporate role</dt><dd className="mt-1 font-medium">{principal.role}</dd></div>
      <div><dt className="text-sm text-slate-500">Organization</dt><dd className="mt-1 font-medium">{principal.organizationId}</dd></div>
      <div><dt className="text-sm text-slate-500">Division scopes</dt><dd className="mt-1 font-medium">{principal.divisionIds.length}</dd></div>
      <div><dt className="text-sm text-slate-500">Department scopes</dt><dd className="mt-1 font-medium">{principal.departmentIds.length}</dd></div>
    </dl>
    <p className="mt-6 text-sm text-slate-600">Protected authentication checkpoint, not the completed executive dashboard.</p>
  </main>;
}
