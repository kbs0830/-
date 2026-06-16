import { NextResponse, NextRequest } from "next/server";
import { loadStations } from "@/lib/stations";

export async function GET(req: NextRequest) {
  const limit = req.nextUrl.searchParams.get("limit");
  const stations = loadStations(limit ? parseInt(limit, 10) : undefined);
  return NextResponse.json({ ok: true, data: { stations } });
}
