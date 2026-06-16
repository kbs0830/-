import { NextResponse } from "next/server";
import { AXES, MEMBERS } from "@/lib/content";

export async function GET() {
  return NextResponse.json({ ok: true, data: { axes: AXES, members: MEMBERS } });
}
