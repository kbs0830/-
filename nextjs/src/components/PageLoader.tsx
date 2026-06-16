"use client";
import { useEffect, useState } from "react";
import Image from "next/image";

export default function PageLoader() {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const id = setTimeout(() => setHidden(true), 800);
    return () => clearTimeout(id);
  }, []);

  if (hidden) return null;

  return (
    <div id="pageLoader" className="page-loader" aria-live="polite" aria-label="頁面載入中">
      <div className="loader-card">
        <Image src="/logo.jpg" alt="团‧鐵道" width={64} height={64} className="loader-logo" priority />
        <p className="loader-title">团‧鐵道 檔案載入中</p>
        <div className="loader-bar"><span className="loader-progress" /></div>
      </div>
    </div>
  );
}
