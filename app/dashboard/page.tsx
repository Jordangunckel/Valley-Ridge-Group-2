import Link from "next/link";
import { AppShell } from "@/components/AppShell";
import { Card, SectionTitle } from "@/components/Card";
import { StatusBadge } from "@/components/StatusBadge";
import { demoCompany } from "@/lib/data";

export default function ClientDashboardPage() {
  return (
    <AppShell title="Client Dashboard" kicker={demoCompany.name}>
      <div className="grid gap-5 lg:grid-cols-3">
        <Card>
          <SectionTitle title="Lead Management" description="Services, call rules, scripts, and audit status." />
          <div className="flex items-center justify-between">
            <StatusBadge status="Onboarding" />
            <Link className="text-sm font-semibold text-forest-700" href="/lead-management">Open module</Link>
          </div>
        </Card>
        <Card>
          <SectionTitle title="CRM" description="Current system used by the client." />
          <p className="text-2xl font-semibold text-slate-950">{demoCompany.crm}</p>
          <p className="mt-2 text-sm text-slate-500">Integration placeholder only</p>
        </Card>
        <Card>
          <SectionTitle title="Onboarding" description="Audit readiness and setup progress." />
          <p className="text-2xl font-semibold text-slate-950">68%</p>
          <p className="mt-2 text-sm text-slate-500">Based on completed preference sections.</p>
        </Card>
      </div>
    </AppShell>
  );
}
