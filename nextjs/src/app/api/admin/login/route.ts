import { NextResponse, NextRequest } from "next/server";
import { verifyCredentials, COOKIE_NAME } from "@/lib/auth";

export async function POST(req: NextRequest) {
  const body = await req.formData().catch(() => null);
  const username = (body?.get("username") as string ?? "").trim();
  const password = (body?.get("password") as string ?? "");

  if (!verifyCredentials(username, password)) {
    return NextResponse.json({ ok: false, message: "帳號或密碼錯誤" }, { status: 401 });
  }

  const res = NextResponse.redirect(new URL("/admin/logs", req.url));
  res.cookies.set(COOKIE_NAME, "1", { httpOnly: true, sameSite: "lax", path: "/" });
  return res;
}
