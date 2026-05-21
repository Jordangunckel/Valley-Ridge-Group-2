import { NextResponse } from "next/server";
import { getSupabaseClient } from "@/lib/supabase";

export async function POST(request: Request) {
  const payload = await request.json();
  const supabase = getSupabaseClient();
  const uuidPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

  if (!supabase) {
    return NextResponse.json({
      ok: true,
      mode: "demo",
      message: "Supabase env vars are not configured; activity event accepted in demo mode.",
      payload
    });
  }

  const { error } = await supabase.from("activity_log").insert({
    company_id: uuidPattern.test(payload.companyId) ? payload.companyId : null,
    actor_id: uuidPattern.test(payload.actorId) ? payload.actorId : null,
    action: payload.action,
    entity_type: payload.entityType,
    entity_id: payload.entityId,
    before_value: payload.before ?? null,
    after_value: payload.after ?? null
  });

  if (error) {
    return NextResponse.json({ ok: false, error: error.message }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}
