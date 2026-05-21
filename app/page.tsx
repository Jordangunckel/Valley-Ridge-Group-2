import Link from "next/link";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-white text-slate-950">
      <header className="border-b border-slate-200 bg-white">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
          <Link href="/" className="text-lg font-semibold text-forest-800">
            Valley Ridge SOP Hub
          </Link>
          <div className="flex items-center gap-3 text-sm font-medium">
            <Link href="/login" className="text-slate-700 hover:text-forest-800">
              Login
            </Link>
            <Link href="/admin" className="hidden rounded-md border border-slate-300 px-4 py-2 text-slate-700 hover:bg-slate-50 sm:inline-flex">
              Admin
            </Link>
          </div>
        </nav>
      </header>

      <section className="bg-slate-50">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:py-24">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-forest-700">Client onboarding and operating preferences</p>
            <h1 className="mt-4 max-w-3xl text-4xl font-semibold leading-tight text-slate-950 sm:text-5xl">
              A clean SOP hub for roofing and exterior service operations.
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600">
              Valley Ridge SOP Hub helps clients define how lead management should run, then gives Valley Ridge teams a clear operating sheet for work performed inside JobNimbus or AccuLynx.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/lead-management" className="rounded-md bg-forest-700 px-5 py-3 text-center text-sm font-semibold text-white shadow-soft hover:bg-forest-800">
                Open Lead Management Demo
              </Link>
              <Link href="/login" className="rounded-md border border-forest-700 bg-white px-5 py-3 text-center text-sm font-semibold text-forest-800 hover:bg-forest-50">
                Client Login
              </Link>
              <Link href="/admin" className="rounded-md border border-slate-300 bg-white px-5 py-3 text-center text-sm font-semibold text-slate-800 hover:bg-slate-100">
                Valley Ridge Admin
              </Link>
            </div>
          </div>

          <div className="rounded-md border border-slate-200 bg-white p-5 shadow-soft">
            <div className="rounded-md bg-forest-900 p-5 text-white">
              <p className="text-sm font-medium text-forest-100">Lead Management Module</p>
              <p className="mt-3 text-3xl font-semibold">Audit. Configure. Execute.</p>
            </div>
            <div className="mt-5 grid gap-3">
              {[
                "CRM audit checklists for website leads, phone handling, and automations",
                "Client-approved service toggles, call rules, and qualification questions",
                "Script and template library for consistent lead follow-up",
                "Internal execution summary for Valley Ridge team members"
              ].map((item) => (
                <div key={item} className="rounded-md border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium text-slate-700">
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-14">
        <div className="grid gap-5 md:grid-cols-3">
          <div className="rounded-md border border-slate-200 bg-white p-5">
            <h2 className="text-lg font-semibold text-slate-950">For Client Admins</h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">Review company settings, turn Lead Management services on or off, and submit onboarding details.</p>
          </div>
          <div className="rounded-md border border-slate-200 bg-white p-5">
            <h2 className="text-lg font-semibold text-slate-950">For Valley Ridge Admins</h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">View all clients, manage audits, update settings, and keep internal notes separate from client-facing notes.</p>
          </div>
          <div className="rounded-md border border-slate-200 bg-white p-5">
            <h2 className="text-lg font-semibold text-slate-950">For Team Members</h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">See assigned client preferences, scripts, call rules, escalation contacts, and execution guidance.</p>
          </div>
        </div>
      </section>
    </main>
  );
}
