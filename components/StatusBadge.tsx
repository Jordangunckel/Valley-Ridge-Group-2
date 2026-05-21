export function StatusBadge({ status }: { status: string }) {
  const styles: Record<string, string> = {
    Passed: "bg-forest-100 text-forest-800",
    Failed: "bg-red-100 text-red-800",
    "Needs Work": "bg-amber-100 text-amber-800",
    "Not Started": "bg-slate-100 text-slate-700",
    Live: "bg-forest-100 text-forest-800",
    Onboarding: "bg-blue-100 text-blue-800",
    "Audit Scheduled": "bg-amber-100 text-amber-800"
  };

  return <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${styles[status] ?? "bg-slate-100 text-slate-700"}`}>{status}</span>;
}
