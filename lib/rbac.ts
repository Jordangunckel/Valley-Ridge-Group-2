import type { UserRole } from "./types";

const roleAccess: Record<UserRole, string[]> = {
  client_admin: ["/dashboard", "/companies", "/lead-management", "/crm-audit", "/service-preferences", "/scripts"],
  valley_admin: ["/admin", "/dashboard", "/companies", "/lead-management", "/crm-audit", "/service-preferences", "/scripts", "/internal-notes", "/execution-summary"],
  team_member: ["/dashboard", "/companies", "/lead-management", "/service-preferences", "/scripts", "/internal-notes", "/execution-summary"]
};

export function canAccessPath(role: UserRole, pathname: string) {
  return roleAccess[role].some((prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`));
}
