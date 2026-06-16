import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "团‧鐵道 | Tuan Rail & Transit Society",
  description: "团‧鐵道：團結、鐵路文化與公共運輸的青年社群。",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-TW">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Noto+Sans+TC:wght@400;500;600;700&family=Noto+Serif+TC:wght@400;600;700&family=Shippori+Mincho+B1:wght@400;600&display=swap"
          rel="stylesheet"
        />
        <link rel="icon" href="/logo.jpg" type="image/jpeg" />
      </head>
      <body>
        <a className="skip-link" href="#mainContent">跳至主要內容</a>
        <div className="grain" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
