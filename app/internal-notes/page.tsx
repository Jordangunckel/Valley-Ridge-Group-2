import { AppShell } from "@/components/AppShell";
import { Card, SectionTitle } from "@/components/Card";
import { SaveBar, TextArea } from "@/components/FormControls";
import { demoCompany } from "@/lib/data";

export default function InternalNotesPage() {
  return (
    <AppShell title="Internal Notes" kicker={demoCompany.name}>
      <div className="grid gap-5 lg:grid-cols-2">
        <Card>
          <SectionTitle title="Valley Ridge Internal Notes" description="Visible only to Valley Ridge Admins and permitted team members." />
          <TextArea label="Internal notes" value={demoCompany.internalNotes.join("\n\n")} rows={12} />
        </Card>
        <Card>
          <SectionTitle title="Client-Facing Notes" description="Separate onboarding notes the client can view." />
          <TextArea label="Client-facing notes" value={demoCompany.clientNotes} rows={12} />
        </Card>
      </div>
      <SaveBar label="Save notes" />
    </AppShell>
  );
}
