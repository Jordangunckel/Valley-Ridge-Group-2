insert into public.companies (id, name, crm, market, status, client_notes)
values ('11111111-1111-1111-1111-111111111111', 'Ridgeway Roofing Co.', 'jobnimbus', 'Central Indiana', 'Onboarding', 'Prefers concise call updates and weekly service summaries.');

insert into public.service_modules (company_id, key, name, enabled)
values ('11111111-1111-1111-1111-111111111111', 'lead_management', 'Lead Management', true);

insert into public.service_toggles (company_id, key, label, enabled)
values
  ('11111111-1111-1111-1111-111111111111', 'website_lead_sync_monitoring', 'Website lead sync monitoring', true),
  ('11111111-1111-1111-1111-111111111111', 'phone_answering_support', 'Phone answering support', true),
  ('11111111-1111-1111-1111-111111111111', 'email_text_automation_setup', 'Email/text automation setup', true),
  ('11111111-1111-1111-1111-111111111111', 'outbound_lead_calling', 'Outbound lead calling', true),
  ('11111111-1111-1111-1111-111111111111', 'appointment_setting', 'Appointment setting', true),
  ('11111111-1111-1111-1111-111111111111', 'missed_call_follow_up', 'Missed call follow-up', false),
  ('11111111-1111-1111-1111-111111111111', 'after_hours_lead_follow_up', 'After-hours lead follow-up', true);

insert into public.lead_management_preferences (
  company_id,
  speed_to_lead_goal,
  max_call_attempts,
  call_attempt_schedule,
  voicemail_rule,
  appointment_booking_goal,
  require_decision_maker,
  allow_same_day_appointments,
  after_hours_handling,
  weekend_handling,
  escalation_contact_name,
  escalation_contact_phone,
  escalation_contact_email
)
values (
  '11111111-1111-1111-1111-111111111111',
  '5 minutes',
  4,
  'Attempt 1 immediately, attempt 2 after 15 minutes, attempt 3 same day, attempt 4 next morning.',
  'First attempt only',
  'Book inspection',
  true,
  true,
  'Text immediately, call next business morning, escalate leaks.',
  'Call Saturday leads until 2 PM. Sunday leads receive text and Monday callback.',
  'Morgan Lee',
  '(317) 555-0188',
  'morgan@example.com'
);
