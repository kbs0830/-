import { NextResponse } from "next/server";
import { AXES, SITE_INFO, getEpisode } from "@/lib/content";

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  const episode = getEpisode(slug);
  if (!episode) {
    return NextResponse.json({ ok: false, message: "找不到指定章節" }, { status: 404 });
  }
  return NextResponse.json({ ok: true, data: { site: SITE_INFO, axes: AXES, episode } });
}
