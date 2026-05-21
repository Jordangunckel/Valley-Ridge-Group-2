import { AppShell } from "@/components/AppShell";
import { Card, SectionTitle } from "@/components/Card";
import { SaveBar, TextArea, TextField, Toggle } from "@/components/FormControls";
import { demoCompany } from "@/lib/data";

const allQuestions = [
  "Are you the homeowner?",
  "What is the property address?",
  "Is this storm damage, retail, repair, or unknown?",
  "Have you filed an insurance claim?",
  "Has an adjuster already inspected?",
  "Do you have a leak?",
  "How old is the roof?",
  "Is anyone else involved in the decision?",
  "What days/times work best for an inspection?"
];

export default function ServicePreferencesPage() {
  const pref = demoCompany.preferences;

  return (
    <AppShell title="Service Preferences" kicker={demoCompany.name}>
      <div className="grid gap-5 lg:grid-cols-[1fr_0.9fr]">
        <Card>
          <SectionTitle title="Lead Calling Preferences" description="Rules Valley Ridge follows while working leads inside the client's CRM." />
          <div className="grid gap-4 sm:grid-cols-2">
            <TextField label="Desired speed-to-lead goal" value={pref.speedToLead} />
            <TextField label="Maximum call attempts per lead" value={pref.maxAttempts} type="number" />
            <div className="sm:col-span-2"><TextArea label="Call attempt schedule" value={pref.callSchedule} /></div>
            <TextField label="Leave voicemail" value={pref.voicemail} />
            <TextField label="Appointment booking goal" value={pref.appointmentGoal} />
            <Toggle label="Send text after missed call?" enabled={pref.textAfterMissedCall} />
            <Toggle label="Send email after missed call?" enabled={pref.emailAfterMissedCall} />
            <Toggle label="Require decision maker present?" enabled={pref.requireDecisionMaker} />
            <Toggle label="Require spouse present?" enabled={pref.requireSpouse} />
            <Toggle label="Allow same-day appointments?" enabled={pref.allowSameDay} />
            <div className="sm:col-span-2"><TextArea label="After-hours lead handling preference" value={pref.afterHoursHandling} /></div>
            <div className="sm:col-span-2"><TextArea label="Weekend lead handling preference" value={pref.weekendHandling} /></div>
            <TextField label="Escalation contact name" value={pref.escalationName} />
            <TextField label="Escalation contact phone" value={pref.escalationPhone} />
            <TextField label="Escalation contact email" value={pref.escalationEmail} />
          </div>
        </Card>
        <Card>
          <SectionTitle title="Qualification Questions" description="Select the questions required before appointment booking or transfer." />
          <div className="space-y-2">
            {allQuestions.map((question) => (
              <label key={question} className="flex items-center gap-3 rounded-md border border-slate-200 px-3 py-2 text-sm">
                <input type="checkbox" className="h-4 w-4 accent-forest-700" defaultChecked={demoCompany.qualificationQuestions.includes(question)} />
                <span>{question}</span>
              </label>
            ))}
          </div>
          <div className="mt-4">
            <TextArea label="Custom questions" value={demoCompany.customQuestions.join("\n")} rows={5} />
          </div>
        </Card>
      </div>
      <SaveBar label="Save service preferences" />
    </AppShell>
  );
}
