import { redirect } from "next/navigation";
import { isAdminLoggedIn } from "@/lib/auth";
import Link from "next/link";

export default async function AdminLogsPage() {
  if (!(await isAdminLoggedIn())) redirect("/admin");

  return (
    <div className="admin-wrap">
      <header className="admin-header">
        <span className="admin-logo-text">団・鐵・道 後台</span>
        <form method="POST" action="/api/admin/logout">
          <button type="submit" className="btn-ghost">登出</button>
        </form>
      </header>
      <main className="admin-main">
        <h2>系統日誌</h2>
        <p className="org-caption">目前無日誌記錄。</p>
        <div className="support-links" style={{ marginTop: "2rem" }}>
          <Link href="/" className="ghost-link">← 返回網站</Link>
        </div>
      </main>
    </div>
  );
}
