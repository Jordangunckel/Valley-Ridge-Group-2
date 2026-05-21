import { NextRequest, NextResponse } from "next/server";
import { canAccessPath } from "@/lib/rbac";
import type { UserRole } from "@/lib/types";

const publicPaths = ["/", "/login", "/api/activity-log"];
const demoModulePaths = [
  "/dashboard",
  "/companies",
  "/lead-management",
  "/crm-audit",
  "/service-preferences",
  "/scripts",
  "/internal-notes",
  "/execution-summary"
];

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const demoMode = process.env.NEXT_PUBLIC_REQUIRE_AUTH !== "true";

  if (pathname === "/" || publicPaths.some((path) => path !== "/" && pathname.startsWith(path))) {
    return NextResponse.next();
  }

  if (demoMode && demoModulePaths.some((path) => pathname === path || pathname.startsWith(`${path}/`))) {
    return NextResponse.next();
  }

  const role = request.cookies.get("vr_demo_role")?.value as UserRole | undefined;

  if (!role) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  if (!canAccessPath(role, pathname)) {
    return NextResponse.redirect(new URL(role === "valley_admin" ? "/admin" : "/dashboard", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"]
};
