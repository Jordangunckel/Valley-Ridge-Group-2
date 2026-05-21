import Link from "next/link";
import { AppShell } from "@/components/AppShell";
import { Card, SectionTitle } from "@/components/Card";
import { StatusBadge } from "@/components/StatusBadge";
import { companies } from "@/lib/data";

export default function AdminDashboardPage() {
  return (
    <AppShell title="Valley Ridge Admin Dashboard" kicker="All clients">
      <Card>
        <SectionTitle title="Client Accounts" description="View, edit, audit, or open the client-facing setup context." />
        <div className="overflow-hidden rounded-md border border-slate-200">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-100 text-slate-600">
              <tr>
                <th className="px-4 py-3">Client</th>
                <th className="px-4 py-3">CRM</th>
                <th className="px-4 py-3">Market</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {companies.map((company) => (
                <tr key={company.id} className="bg-white">
                  <td className="px-4 py-3 font-medium text-slate-950">{company.name}</td>
                  <td className="px-4 py-3">{company.crm}</td>
                  <td className="px-4 py-3">{company.market}</td>
                  <td className="px-4 py-3"><StatusBadge status={company.status} /></td>
                  <td className="px-4 py-3">
                    <Link href={`/companies/${company.id}`} className="font-semibold text-forest-700">View setup</Link>
                    <span className="mx-2 text-slate-300">|</span>
                    <Link href="/dashboard" className="font-semibold text-slate-700">Impersonate view</Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </AppShell>
  );
}
