export const CORPORATE_ROLES = [
  "chairman",
  "administrator",
  "division_manager",
  "department_manager",
  "staff",
  "auditor",
  "ai_advisor"
] as const;

export type CorporateRole = (typeof CORPORATE_ROLES)[number];

export type Permission =
  | "organization:read"
  | "organization:manage"
  | "division:read"
  | "division:manage"
  | "department:read"
  | "department:manage"
  | "audit:read"
  | "user:manage"
  | "approval:decide";

export interface AuthorizationPrincipal {
  userId: string;
  organizationId: string;
  role: CorporateRole;
  divisionIds: readonly string[];
  departmentIds: readonly string[];
  isActive: boolean;
}

const rolePermissions: Record<CorporateRole, readonly Permission[]> = {
  chairman: [
    "organization:read", "organization:manage", "division:read", "division:manage",
    "department:read", "department:manage", "audit:read", "user:manage", "approval:decide"
  ],
  administrator: [
    "organization:read", "division:read", "division:manage", "department:read",
    "department:manage", "audit:read", "user:manage"
  ],
  division_manager: ["division:read", "department:read"],
  department_manager: ["department:read"],
  staff: [],
  auditor: ["organization:read", "division:read", "department:read", "audit:read"],
  ai_advisor: ["organization:read", "division:read", "department:read"]
};

/**
 * This is a pure policy helper, not an authentication mechanism.
 * Call it only after a trusted server-side session has been validated.
 * Unknown, inactive, or cross-organization principals must be denied.
 */
export function hasPermission(
  principal: AuthorizationPrincipal | null | undefined,
  permission: Permission,
  resource?: { organizationId?: string; divisionId?: string; departmentId?: string }
): boolean {
  if (!principal || !principal.isActive || !principal.userId || !principal.organizationId) return false;
  if (resource?.organizationId && resource.organizationId !== principal.organizationId) return false;
  if (!rolePermissions[principal.role]?.includes(permission)) return false;

  if (resource?.divisionId && principal.role !== "chairman" && principal.role !== "administrator") {
    if (!principal.divisionIds.includes(resource.divisionId)) return false;
  }

  if (resource?.departmentId && principal.role !== "chairman" && principal.role !== "administrator") {
    if (!principal.departmentIds.includes(resource.departmentId)) return false;
  }

  return true;
}

export function assertPermission(
  principal: AuthorizationPrincipal | null | undefined,
  permission: Permission,
  resource?: { organizationId?: string; divisionId?: string; departmentId?: string }
): void {
  if (!hasPermission(principal, permission, resource)) {
    throw new Error("FORBIDDEN");
  }
}
