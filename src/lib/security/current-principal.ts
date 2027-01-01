import "server-only";
import type { AuthorizationPrincipal, CorporateRole } from "./authorization";
import { createClient } from "../supabase/server";

/** Identity is verified by Supabase; authority is loaded only from corporate DB rows. */
export async function getCurrentPrincipal(): Promise<AuthorizationPrincipal | null> {
  const supabase = await createClient();
  const { data: authData, error: authError } = await supabase.auth.getUser();
  if (authError || !authData.user) return null;

  const { data: internalUser, error: userError } = await supabase
    .from("users").select("id,status")
    .eq("identity_provider", "supabase")
    .eq("identity_subject", authData.user.id)
    .maybeSingle();
  if (userError || !internalUser || internalUser.status !== "active") return null;

  const { data: memberships, error: membershipError } = await supabase
    .from("memberships").select("id,organization_id,role,status")
    .eq("user_id", internalUser.id).eq("status", "active");
  if (membershipError || !memberships || memberships.length !== 1) return null;

  const membership = memberships[0];
  const [{ data: divisions }, { data: departments }] = await Promise.all([
    supabase.from("membership_divisions").select("division_id").eq("membership_id", membership.id),
    supabase.from("membership_departments").select("department_id").eq("membership_id", membership.id)
  ]);

  return {
    userId: internalUser.id,
    organizationId: membership.organization_id,
    role: membership.role as CorporateRole,
    divisionIds: (divisions ?? []).map((row) => row.division_id),
    departmentIds: (departments ?? []).map((row) => row.department_id),
    isActive: true
  };
}
