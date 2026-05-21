import { AppShell } from "@/components/AppShell";
import { Card, SectionTitle } from "@/components/Card";
import { SaveBar, StatusSelect, TextArea } from "@/components/FormControls";
import { demoCompany } from "@/lib/data";

export default function CrmAuditPage() {
  return (
    <AppShell title="CRM Audit" kicker={demoCompany.name}>
      <div className="space-y-5">
        {demoCompany.audits.map((audit) => (
          <Card key={audit.title}>
            <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <SectionTitle title={audit.title} description={audit.purpose} />
              <StatusSelect value={audit.status} />
            </div>
            <div className="grid gap-3 md:grid-cols-2">
              {audit.fields.map((field) => (
                <label key={field} className="flex items-center gap-3 rounded-md border border-slate-200 px-3 py-2 text-sm">
                  <input type="checkbox" className="h-4 w-4 accent-forest-700" defaultChecked={audit.status === "Passed"} />
                  <span>{field}</span>
                </label>
              ))}
            </div>
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              <TextArea label="Issues found" value={audit.issues} />
              <TextArea label="Recommended fix" value={audit.recommendedFix} />
            </div>
          </Card>
        ))}
      </div>
      <SaveBar label="Save audit updates" />
    </AppShell>
  );
}
