import { AppShell } from "@/components/AppShell";
import { Card, SectionTitle } from "@/components/Card";
import { SaveBar, TextArea } from "@/components/FormControls";
import { demoCompany } from "@/lib/data";

export default function ScriptsPage() {
  return (
    <AppShell title="Scripts/Templates" kicker={demoCompany.name}>
      <Card>
        <SectionTitle title="Editable Templates" description="Client-approved scripts and messages for Lead Management execution." />
        <div className="grid gap-4 lg:grid-cols-2">
          {demoCompany.scripts.map((script) => (
            <TextArea key={script.title} label={script.title} value={script.body} rows={6} />
          ))}
        </div>
      </Card>
      <SaveBar label="Save templates" />
    </AppShell>
  );
}
