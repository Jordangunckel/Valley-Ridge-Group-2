"use client";

import { logActivity } from "@/lib/activity";
import type { AuditStatus } from "@/lib/types";

export function TextField({ label, value, type = "text" }: { label: string; value: string | number; type?: string }) {
  return (
    <label className="block">
      <span className="text-sm font-medium text-slate-700">{label}</span>
      <input className="mt-1 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900" type={type} defaultValue={value} />
    </label>
  );
}

export function TextArea({ label, value, rows = 4 }: { label: string; value: string; rows?: number }) {
  return (
    <label className="block">
      <span className="text-sm font-medium text-slate-700">{label}</span>
      <textarea className="mt-1 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900" rows={rows} defaultValue={value} />
    </label>
  );
}

export function Toggle({ label, enabled }: { label: string; enabled: boolean }) {
  return (
    <label className="flex items-center justify-between gap-4 rounded-md border border-slate-200 px-3 py-3">
      <span className="text-sm font-medium text-slate-800">{label}</span>
      <input className="h-5 w-5 accent-forest-700" type="checkbox" defaultChecked={enabled} />
    </label>
  );
}

export function StatusSelect({ value }: { value: AuditStatus }) {
  return (
    <select className="rounded-md border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-800" defaultValue={value}>
      {["Not Started", "Passed", "Failed", "Needs Work"].map((status) => (
        <option key={status}>{status}</option>
      ))}
    </select>
  );
}

export function SaveBar({ label = "Save changes" }: { label?: string }) {
  async function handleSave() {
    await logActivity({
      companyId: "ridgeway-roofing",
      actorId: "demo-user",
      action: label,
      entityType: "lead_management_setting",
      after: { savedFromDemoUi: true, savedAt: new Date().toISOString() }
    });
  }

  return (
    <div className="sticky bottom-4 mt-6 flex justify-end">
      <button onClick={handleSave} className="rounded-md bg-forest-700 px-5 py-2.5 text-sm font-semibold text-white shadow-soft hover:bg-forest-800">{label}</button>
    </div>
  );
}
