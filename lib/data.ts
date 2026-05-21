import type { Company } from "./types";

export const demoCompany: Company = {
  id: "ridgeway-roofing",
  name: "Ridgeway Roofing Co.",
  crm: "JobNimbus",
  market: "Central Indiana",
  status: "Onboarding",
  clientNotes: "Prefers concise call updates and weekly service summaries.",
  internalNotes: [
    "Confirm dispatch handoff rules before outbound calling goes live.",
    "Client wants emergency leak leads escalated to ownership after 6 PM."
  ],
  services: [
    { key: "website_lead_sync_monitoring", label: "Website lead sync monitoring", enabled: true },
    { key: "phone_answering_support", label: "Phone answering support", enabled: true },
    { key: "email_text_automation_setup", label: "Email/text automation setup", enabled: true },
    { key: "outbound_lead_calling", label: "Outbound lead calling", enabled: true },
    { key: "appointment_setting", label: "Appointment setting", enabled: true },
    { key: "missed_call_follow_up", label: "Missed call follow-up", enabled: false },
    { key: "after_hours_lead_follow_up", label: "After-hours lead follow-up", enabled: true }
  ],
  preferences: {
    speedToLead: "5 minutes",
    maxAttempts: 4,
    callSchedule: "Attempt 1 immediately, attempt 2 after 15 minutes, attempt 3 same day, attempt 4 next morning.",
    voicemail: "First attempt only",
    textAfterMissedCall: true,
    emailAfterMissedCall: true,
    appointmentGoal: "Book inspection",
    requireDecisionMaker: true,
    requireSpouse: false,
    allowSameDay: true,
    afterHoursHandling: "Text immediately, call next business morning, escalate leaks.",
    weekendHandling: "Call Saturday leads until 2 PM. Sunday leads receive text and Monday callback.",
    escalationName: "Morgan Lee",
    escalationPhone: "(317) 555-0188",
    escalationEmail: "morgan@example.com"
  },
  qualificationQuestions: [
    "Are you the homeowner?",
    "What is the property address?",
    "Is this storm damage, retail, repair, or unknown?",
    "Have you filed an insurance claim?",
    "Do you have a leak?",
    "What days/times work best for an inspection?"
  ],
  customQuestions: ["Is the roof currently tarped?", "Is there interior ceiling damage?"],
  scripts: [
    {
      title: "New lead call script",
      body: "Hi, this is Valley Ridge calling on behalf of Ridgeway Roofing. I saw you requested help with your roof. Are you the homeowner at the property?"
    },
    {
      title: "Voicemail script",
      body: "Hi, this is Valley Ridge calling for Ridgeway Roofing about your roofing request. We will also send a quick text so you can choose a time that works."
    },
    {
      title: "Missed call text",
      body: "Thanks for reaching out to Ridgeway Roofing. We tried calling and can help schedule your inspection. What time works best today?"
    },
    {
      title: "New lead email",
      body: "Thanks for contacting Ridgeway Roofing. Our team is reviewing your request and will reach out shortly to help with next steps."
    },
    {
      title: "Appointment confirmation text",
      body: "Your Ridgeway Roofing inspection is confirmed for {{appointment_time}}. Please reply here if anything changes."
    },
    {
      title: "Appointment reminder text",
      body: "Reminder: Ridgeway Roofing will be at {{property_address}} on {{appointment_time}} for your inspection."
    },
    {
      title: "No answer follow-up",
      body: "We were not able to reach you yet. Reply with a good time and Ridgeway Roofing can help get your inspection scheduled."
    },
    {
      title: "No-show follow-up",
      body: "We missed you at the scheduled inspection time. Would you like us to help reschedule?"
    }
  ],
  audits: [
    {
      title: "Website Lead Sync Audit",
      purpose: "Confirm website leads flow directly into the CRM correctly.",
      status: "Needs Work",
      fields: [
        "Website form connected to CRM?",
        "Lead source tracked?",
        "Required fields captured? Name, phone, email, address, source",
        "Leads entering correct pipeline?",
        "Leads entering correct stage?",
        "Duplicate lead prevention in place?",
        "Sales rep notification working?",
        "Admin notification working?",
        "Test lead submitted?",
        "Test lead result"
      ],
      issues: "Lead source is not consistently mapped for landing-page forms.",
      recommendedFix: "Add hidden source fields and confirm CRM source mapping before launch."
    },
    {
      title: "Phone Answering Audit",
      purpose: "Determine how inbound calls are handled.",
      status: "Not Started",
      fields: [
        "Current phone system",
        "Main business phone number",
        "Call tracking provider",
        "Calls logged in CRM?",
        "Missed call process exists?",
        "After-hours process exists?",
        "Voicemail script reviewed?",
        "Call recordings available?",
        "Emergency/leak calls routed correctly?"
      ],
      issues: "",
      recommendedFix: ""
    },
    {
      title: "Email/Text Automation Audit",
      purpose: "Review existing lead follow-up automations.",
      status: "Passed",
      fields: [
        "CRM automation enabled?",
        "New lead auto-text enabled?",
        "New lead auto-email enabled?",
        "Appointment confirmation text enabled?",
        "Missed appointment follow-up enabled?",
        "Long-term nurture enabled?",
        "Templates reviewed?",
        "Opt-out language included?",
        "Automation timing reviewed?"
      ],
      issues: "No blocking issues.",
      recommendedFix: "Review message timing again after first two weeks of service."
    }
  ]
};

export const companies = [
  demoCompany,
  { ...demoCompany, id: "summit-exteriors", name: "Summit Exteriors", crm: "AccuLynx" as const, market: "Northern Kentucky", status: "Audit Scheduled" },
  { ...demoCompany, id: "cedar-valley-restoration", name: "Cedar Valley Restoration", market: "Louisville", status: "Live" }
];

export const currentUser = {
  name: "Jordan Admin",
  email: "admin@valleyridge.example",
  role: "valley_admin" as const,
  assignedCompanyIds: ["ridgeway-roofing", "summit-exteriors"]
};
