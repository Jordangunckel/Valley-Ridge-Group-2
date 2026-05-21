"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import type { UserRole } from "@/lib/types";

const roleDestinations: Record<UserRole, string> = {
  client_admin: "/dashboard",
  valley_admin: "/admin",
  team_member: "/execution-summary"
};

export function LoginForm() {
  const router = useRouter();
  const [role, setRole] = useState<UserRole>("valley_admin");

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    document.cookie = `vr_demo_role=${role}; path=/; max-age=86400; SameSite=Lax`;
    router.push(roleDestinations[role]);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <label className="block">
        <span className="text-sm font-medium text-slate-700">Email</span>
        <input className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2" defaultValue="admin@valleyridge.example" />
      </label>
      <label className="block">
        <span className="text-sm font-medium text-slate-700">Password</span>
        <input className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2" type="password" defaultValue="password" />
      </label>
      <label className="block">
        <span className="text-sm font-medium text-slate-700">Demo role</span>
        <select className="mt-1 w-full rounded-md border border-slate-300 bg-white px-3 py-2" value={role} onChange={(event) => setRole(event.target.value as UserRole)}>
          <option value="valley_admin">Valley Ridge Admin</option>
          <option value="client_admin">Client Admin</option>
          <option value="team_member">Valley Ridge Team Member</option>
        </select>
      </label>
      <button className="w-full rounded-md bg-forest-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-forest-800" type="submit">
        Continue
      </button>
    </form>
  );
}
