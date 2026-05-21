import { AppShell } from "@/components/AppShell";
import { Card, SectionTitle } from "@/components/Card";
import { demoCompany } from "@/lib/data";

export default function ExecutionSummaryPage() {
  const pref = demoCompany.preferences;

  return (
    <AppShell title="Execution Summary" kicker="Internal Valley Ridge operating sheet">
      <div className="space-y-5">
        <Card>
          <div className="grid gap-4 md:grid-cols-4">
            <div>
              <p className="text-sm text-slate-500">Client</p>
              <p className="font-semibold text-slate-950">{demoCompany.name}</p>
            </div>
            <div>
              <p className="text-sm text-slate-500">CRM used</p>
              <p className="font-semibold text-slate-950">{demoCompany.crm}</p>
            </div>
            <div>
              <p className="text-sm text-slate-500">Speed-to-lead</p>
              <p className="font-semibold text-slate-950">{pref.speedToLead}</p>
            </div>
            <div>
              <p className="text-sm text-slate-500">Escalation</p>
              <p className="font-semibold text-slate-950">{pref.escalationName}</p>
            </div>
          </div>
        </Card>
        <div className="grid gap-5 lg:grid-cols-2">
          <Card>
            <SectionTitle title="Services Turned On" />
            <ul className="space-y-2 text-sm">
              {demoCompany.services.filter((service) => service.enabled).map((service) => <li key={service.key} className="rounded-md bg-forest-50 px-3 py-2 font-medium text-forest-900">{service.label}</li>)}
            </ul>
          </Card>
          <Card>
            <SectionTitle title="Call and Appointment Rules" />
            <dl className="space-y-3 text-sm">
              <div><dt className="font-semibold">Call attempts</dt><dd className="text-slate-600">{pref.maxAttempts} attempts. {pref.callSchedule}</dd></div>
              <div><dt className="font-semibold">Voicemail</dt><dd className="text-slate-600">{pref.voicemail}</dd></div>
              <div><dt className="font-semibold">Appointment goal</dt><dd className="text-slate-600">{pref.appointmentGoal}</dd></div>
              <div><dt className="font-semibold">Rules</dt><dd className="text-slate-600">Decision maker: {pref.requireDecisionMaker ? "required" : "not required"}. Spouse: {pref.requireSpouse ? "required" : "not required"}. Same-day appointments: {pref.allowSameDay ? "allowed" : "not allowed"}.</dd></div>
            </dl>
          </Card>
          <Card>
            <SectionTitle title="Required Qualification Questions" />
            <ul className="space-y-2 text-sm text-slate-700">
              {[...demoCompany.qualificationQuestions, ...demoCompany.customQuestions].map((question) => <li key={question} className="rounded-md border border-slate-200 px-3 py-2">{question}</li>)}
            </ul>
          </Card>
          <Card>
            <SectionTitle title="Escalation Contact" />
            <p className="font-semibold text-slate-950">{pref.escalationName}</p>
            <p className="mt-1 text-sm text-slate-600">{pref.escalationPhone}</p>
            <p className="text-sm text-slate-600">{pref.escalationEmail}</p>
            <div className="mt-4 rounded-md bg-slate-100 p-3 text-sm text-slate-700">
              After hours: {pref.afterHoursHandling}
              <br />
              Weekend: {pref.weekendHandling}
            </div>
          </Card>
        </div>
        <Card>
          <SectionTitle title="Scripts" />
          <div className="grid gap-4 lg:grid-cols-2">
            {demoCompany.scripts.map((script) => (
              <div key={script.title} className="rounded-md border border-slate-200 p-4">
                <h3 className="font-semibold text-slate-950">{script.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-700">{script.body}</p>
              </div>
            ))}
          </div>
        </Card>
        <Card>
          <SectionTitle title="Internal Notes" />
          <ul className="space-y-2 text-sm text-slate-700">
            {demoCompany.internalNotes.map((note) => <li key={note} className="rounded-md bg-slate-100 px-3 py-2">{note}</li>)}
          </ul>
        </Card>
      </div>
    </AppShell>
  );
}
