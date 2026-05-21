# Valley Ridge SOP Hub

Valley Ridge SOP Hub is a client onboarding and service-preference portal for roofing and exterior companies. This first version focuses only on the Lead Management module. It is not a CRM and it does not connect to JobNimbus or AccuLynx yet.

## What is included

- Next.js App Router scaffold with TypeScript and Tailwind CSS
- Supabase client setup and SQL schema
- Public click-through demo path for the Lead Management module
- Login page placeholder for Supabase Auth
- Client dashboard
- Valley Ridge admin dashboard
- Company profile page
- Lead Management module page
- CRM Audit checklist
- Service Preferences form
- Scripts/Templates editor
- Internal Notes page with internal/client-facing separation
- Execution Summary view for Valley Ridge team members
- Activity log API endpoint for saving setting-change events
- Placeholder areas for future JobNimbus and AccuLynx integrations

## Local setup

Install dependencies:

```bash
npm install
```

Create `.env.local`:

```bash
NEXT_PUBLIC_SUPABASE_URL=your-supabase-project-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
```

Run the app:

```bash
npm run dev
```

Open `http://localhost:3000`.

## GitHub and Vercel deployment

When uploading to GitHub, extract the zip first and upload the project files, not the zip file itself. The repository root must contain:

- `package.json`
- `app/page.tsx`
- `app/layout.tsx`
- `next.config.mjs`
- `vercel.json`

In Vercel project settings, leave Root Directory blank if those files are at the top level of the repository. If you placed this project inside a subfolder, set Root Directory to that subfolder name.

If Vercel shows a successful deployment but the site returns `404_NOT_FOUND`, the most common cause is that Vercel is pointed at the wrong root directory or the GitHub repository contains only the zip file instead of the extracted app files.

## Demo mode

The prototype is set to demo mode by default so visitors can click directly into the Lead Management module before Supabase Auth is connected. To require login for the module screens, add this environment variable in Vercel:

```bash
NEXT_PUBLIC_REQUIRE_AUTH=true
```

## Supabase setup

1. Create a Supabase project.
2. Open the SQL editor.
3. Run `supabase/schema.sql`.
4. Optionally run `supabase/seed.sql` for sample company/module data.
5. Enable email/password auth in Supabase Auth.
6. Create users, then insert matching profile rows in `public.users`.
7. Assign users to companies through `public.company_users`.

## Roles

- `client_admin`: can view/edit their company preferences, toggle Lead Management services, and submit onboarding/audit information.
- `valley_admin`: can view all clients, edit settings, complete CRM audits, manage statuses, add internal notes, and use the client-facing setup view.
- `team_member`: can view assigned client preferences, scripts, call rules, and internal execution context. Editing core settings requires the `can_edit_core_settings` flag and additional policy expansion.

## Activity logging

The app includes `/api/activity-log`, which writes setting-change events into `activity_log` when Supabase env vars are configured. Without env vars, it accepts events in demo mode so the UI can still be exercised locally.

The schema includes `before_value` and `after_value` JSON columns so future forms can record detailed diffs for every setting change.

## Future integration placeholders

This version intentionally does not connect to JobNimbus or AccuLynx. Recommended next steps:

1. Replace demo data in `lib/data.ts` with Supabase queries.
2. Add real Supabase Auth session handling and route protection middleware.
3. Expand form save handlers to write each table and log field-level before/after values.
4. Add Valley Ridge Admin impersonation context that records who viewed a client setup.
5. Add JobNimbus and AccuLynx integration tables for OAuth tokens, webhook status, sync jobs, and CRM object mapping.
6. Add tests for RBAC, activity logging, and audit status transitions.
