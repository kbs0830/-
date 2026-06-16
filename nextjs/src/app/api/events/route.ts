import { NextResponse } from "next/server";
import { AXES, EVENTS } from "@/lib/content";

export async function GET() {
  return NextResponse.json({ ok: true, data: { axes: AXES, events: EVENTS } });
}
