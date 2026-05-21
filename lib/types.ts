export type UserRole = "client_admin" | "valley_admin" | "team_member";
export type AuditStatus = "Not Started" | "Passed" | "Failed" | "Needs Work";

export type ServiceToggle = {
  key: string;
  label: string;
  enabled: boolean;
};

export type AuditCategory = {
  title: string;
  purpose: string;
  status: AuditStatus;
  fields: string[];
  issues: string;
  recommendedFix: string;
};

export type ScriptTemplate = {
  title: string;
  body: string;
};

export type LeadPreferences = {
  speedToLead: string;
  maxAttempts: number;
  callSchedule: string;
  voicemail: string;
  textAfterMissedCall: boolean;
  emailAfterMissedCall: boolean;
  appointmentGoal: string;
  requireDecisionMaker: boolean;
  requireSpouse: boolean;
  allowSameDay: boolean;
  afterHoursHandling: string;
  weekendHandling: string;
  escalationName: string;
  escalationPhone: string;
  escalationEmail: string;
};

export type Company = {
  id: string;
  name: string;
  crm: "JobNimbus" | "AccuLynx";
  market: string;
  status: string;
  clientNotes: string;
  internalNotes: string[];
  services: ServiceToggle[];
  preferences: LeadPreferences;
  qualificationQuestions: string[];
  customQuestions: string[];
  scripts: ScriptTemplate[];
  audits: AuditCategory[];
};
