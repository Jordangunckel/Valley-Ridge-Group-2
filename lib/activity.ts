export type ActivityEvent = {
  companyId: string;
  actorId: string;
  action: string;
  entityType: string;
  entityId?: string;
  before?: unknown;
  after?: unknown;
};

export async function logActivity(event: ActivityEvent) {
  const response = await fetch("/api/activity-log", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(event)
  });

  if (!response.ok) {
    throw new Error("Activity log write failed");
  }

  return response.json();
}
