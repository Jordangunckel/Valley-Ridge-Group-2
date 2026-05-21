import Link from "next/link";
import { currentUser } from "@/lib/data";

const navItems = [
  ["Client Dashboard", "/dashboard"],
  ["Admin Dashboard", "/admin"],
  ["Company Profile", "/companies/ridgeway-roofing"],
  ["Lead Management", "/lead-management"],
  ["CRM Audit", "/crm-audit"],
  ["Service Preferences", "/service-preferences"],
  ["Scripts/Templates", "/scripts"],
  ["Internal Notes", "/internal-notes"],
  ["Execution Summary", "/execution-summary"]
];

export function AppShell({ children, title, kicker }: { children: React.ReactNode; title: string; kicker?: string }) {
  return (
    <div className="min-h-screen bg-slate-50">
      <aside className="fixed inset-y-0 left-0 hidden w-72 border-r border-slate-200 bg-white lg:block">
        <div className="border-b border-slate-200 px-6 py-5">
          <div className="text-lg font-semibold text-forest-800">Valley Ridge</div>
          <div className="text-sm text-slate-500">SOP Hub</div>
        </div>
        <nav className="space-y-1 px-3 py-4">
          {navItems.map(([label, href]) => (
            <Link key={href} href={href} className="block rounded-md px-3 py-2 text-sm font-medium text-slate-700 hover:bg-forest-50 hover:text-forest-800">
              {label}
            </Link>
          ))}
        </nav>
        <div className="absolute bottom-0 w-full border-t border-slate-200 px-6 py-4 text-sm">
          <div className="font-medium text-slate-900">{currentUser.name}</div>
          <div className="text-slate-500">Valley Ridge Admin</div>
        </div>
      </aside>

      <div className="lg:pl-72">
        <header className="border-b border-slate-200 bg-white">
          <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              {kicker ? <p className="text-sm font-semibold uppercase tracking-wide text-forest-700">{kicker}</p> : null}
              <h1 className="text-2xl font-semibold text-slate-950">{title}</h1>
            </div>
            <Link href="/login" className="w-fit rounded-md border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100">
              Switch role
            </Link>
          </div>
        </header>
        <nav className="border-b border-slate-200 bg-white px-5 py-3 lg:hidden">
          <div className="flex gap-2 overflow-x-auto pb-1">
            {navItems.map(([label, href]) => (
              <Link key={href} href={href} className="shrink-0 rounded-md border border-slate-200 px-3 py-2 text-sm font-medium text-slate-700 hover:bg-forest-50 hover:text-forest-800">
                {label}
              </Link>
            ))}
          </div>
        </nav>
        <main className="mx-auto max-w-7xl px-5 py-6">{children}</main>
      </div>
    </div>
  );
}
