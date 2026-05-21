import { LoginForm } from "@/components/LoginForm";

export default function LoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 px-5">
      <div className="w-full max-w-md rounded-md border border-slate-200 bg-white p-7 shadow-soft">
        <div className="mb-6">
          <p className="text-sm font-semibold uppercase tracking-wide text-forest-700">Valley Ridge Group</p>
          <h1 className="mt-2 text-2xl font-semibold text-slate-950">SOP Hub Login</h1>
          <p className="mt-2 text-sm text-slate-600">Access onboarding, service preferences, audits, and execution sheets.</p>
        </div>
        <LoginForm />
        <p className="mt-5 text-xs text-slate-500">Supabase Auth wiring is included; this demo login becomes live once env vars and auth policies are configured.</p>
      </div>
    </main>
  );
}
