import Link from "next/link";
import { AppShell } from "@/components/AppShell";
import { Card, SectionTitle } from "@/components/Card";
import { Toggle } from "@/components/FormControls";
import { StatusBadge } from "@/components/StatusBadge";
import { demoCompany } from "@/lib/data";

export default function LeadManagementPage() {
  const enabledServices = demoCompany.services.filter((service) => service.enabled);

  return (
    <AppShell title="Lead Management" kicker={demoCompany.name}>
      <div className="grid gap-5 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <SectionTitle title="Module Overview" description="First-version configuration and audit hub for Lead Management services." />
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-md bg-slate-100 p-4">
              <p className="text-sm text-slate-600">CRM</p>
              <p className="mt-1 text-xl font-semibold">{demoCompany.crm}</p>
            </div>
            <div className="rounded-md bg-slate-100 p-4">
              <p className="text-sm text-slate-600">Speed-to-lead</p>
              <p className="mt-1 text-xl font-semibold">{demoCompany.preferences.speedToLead}</p>
            </div>
            <div className="rounded-md bg-slate-100 p-4">
              <p className="text-sm text-slate-600">Active services</p>
              <p className="mt-1 text-xl font-semibold">{enabledServices.length}</p>
            </div>
          </div>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            <Link className="rounded-md border border-slate-300 px-4 py-3 text-sm font-semibold text-slate-800" href="/crm-audit">CRM Audit Checklist</Link>
            <Link className="rounded-md border border-slate-300 px-4 py-3 text-sm font-semibold text-slate-800" href="/service-preferences">Service Preferences</Link>
            <Link className="rounded-md border border-slate-300 px-4 py-3 text-sm font-semibold text-slate-800" href="/scripts">Scripts/Templates</Link>
            <Link className="rounded-md border border-slate-300 px-4 py-3 text-sm font-semibold text-slate-800" href="/execution-summary">Execution Summary</Link>
          </div>
        </Card>
        <Card>
          <SectionTitle title="CRM Integration Placeholder" description="JobNimbus and AccuLynx connections will be added later." />
          <div className="rounded-md border border-dashed border-slate-300 p-4 text-sm text-slate-600">
            No CRM connection is active. This portal stores preferences and audit results only.
          </div>
        </Card>
      </div>
      <Card className="mt-5">
        <SectionTitle title="Recommended Walkthrough" description="Use these steps to review the full Lead Management setup from audit through execution." />
        <div className="grid gap-3 md:grid-cols-5">
          {[
            ["1", "CRM Audit", "/crm-audit"],
            ["2", "Preferences", "/service-preferences"],
            ["3", "Scripts", "/scripts"],
            ["4", "Internal Notes", "/internal-notes"],
            ["5", "Execution Summary", "/execution-summary"]
          ].map(([step, label, href]) => (
            <Link key={href} href={href} className="rounded-md border border-slate-200 bg-white p-4 hover:border-forest-600 hover:bg-forest-50">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-forest-700 text-sm font-semibold text-white">{step}</span>
              <span className="mt-3 block text-sm font-semibold text-slate-900">{label}</span>
            </Link>
          ))}
        </div>
      </Card>
      <Card className="mt-5">
        <SectionTitle title="Service Toggles" description="Client Admins can turn Lead Management services on or off." />
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {demoCompany.services.map((service) => <Toggle key={service.key} label={service.label} enabled={service.enabled} />)}
        </div>
      </Card>
      <Card className="mt-5">
        <SectionTitle title="Audit Status" />
        <div className="grid gap-3 md:grid-cols-3">
          {demoCompany.audits.map((audit) => (
            <div key={audit.title} className="rounded-md border border-slate-200 p-4">
              <div className="flex items-start justify-between gap-3">
                <h3 className="font-semibold text-slate-950">{audit.title}</h3>
                <StatusBadge status={audit.status} />
              </div>
              <p className="mt-2 text-sm text-slate-600">{audit.purpose}</p>
            </div>
          ))}
        </div>
      </Card>
    </AppShell>
  );
}
