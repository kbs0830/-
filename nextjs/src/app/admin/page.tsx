import { redirect } from "next/navigation";
import { isAdminLoggedIn } from "@/lib/auth";

export default async function AdminPage() {
  if (await isAdminLoggedIn()) redirect("/admin/logs");

  return (
    <div className="admin-login-wrap">
      <div className="admin-login-card">
        <div className="admin-login-header">
          <span className="admin-logo-text">団・鐵・道</span>
          <span className="admin-login-title">後台管理</span>
        </div>
        <form method="POST" action="/api/admin/login" className="admin-login-form">
          <div className="form-group">
            <label htmlFor="username" className="form-label">帳號</label>
            <input id="username" name="username" type="text" className="form-input"
              autoComplete="username" required />
          </div>
          <div className="form-group">
            <label htmlFor="password" className="form-label">密碼</label>
            <input id="password" name="password" type="password" className="form-input"
              autoComplete="current-password" required />
          </div>
          <button type="submit" className="btn-primary admin-login-btn">登入</button>
        </form>
      </div>
    </div>
  );
}
