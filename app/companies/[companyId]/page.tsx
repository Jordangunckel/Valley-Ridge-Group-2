import Link from "next/link";
import { AppShell } from "@/components/AppShell";
import { Card, SectionTitle } from "@/components/Card";
import { TextArea, TextField } from "@/components/FormControls";
import { StatusBadge } from "@/components/StatusBadge";
import { companies, demoCompany } from "@/lib/data";

export default function CompanyProfilePage({ params }: { params: { companyId: string } }) {
  const company = companies.find((item) => item.id === params.companyId) ?? demoCompany;

  return (
    <AppShell title="Company Profile" kicker={company.name}>
      <div className="grid gap-5 lg:grid-cols-[1.4fr_0.8fr]">
        <Card>
          <SectionTitle title="Company Details" description="Client profile information used during onboarding and service delivery." />
          <div className="grid gap-4 sm:grid-cols-2">
            <TextField label="Company name" value={company.name} />
            <TextField label="Primary CRM" value={company.crm} />
            <TextField label="Market" value={company.market} />
            <label className="block">
              <span className="text-sm font-medium text-slate-700">Status</span>
              <select className="mt-1 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm" defaultValue={company.status}>
                <option>Onboarding</option>
                <option>Audit Scheduled</option>
                <option>Live</option>
                <option>Paused</option>
              </select>
            </label>
            <div className="sm:col-span-2">
              <TextArea label="Client-facing onboarding notes" value={company.clientNotes} />
            </div>
          </div>
        </Card>
        <Card>
          <SectionTitle title="Module Status" />
          <div className="space-y-3">
            <div className="flex items-center justify-between rounded-md border border-slate-200 p-3">
              <span className="text-sm font-medium">Lead Management</span>
              <StatusBadge status={company.status} />
            </div>
            <Link href="/lead-management" className="block rounded-md bg-forest-700 px-4 py-2.5 text-center text-sm font-semibold text-white">Open Lead Management</Link>
            <Link href="/execution-summary" className="block rounded-md border border-slate-300 px-4 py-2.5 text-center text-sm font-semibold text-slate-700">View Execution Summary</Link>
          </div>
        </Card>
      </div>
    </AppShell>
  );
}
