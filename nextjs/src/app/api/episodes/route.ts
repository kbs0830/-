import { NextResponse } from "next/server";
import { AXES, SITE_INFO, getEpisodeIndex } from "@/lib/content";

export async function GET() {
  return NextResponse.json({
    ok: true,
    data: { site: SITE_INFO, axes: AXES, episodes: getEpisodeIndex() },
  });
}
