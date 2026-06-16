# Tuan Rail & Transit Society — 团‧鐵道

以台灣日本鐵道風格為主軸，結合 Solari 翻牌看板美學，介紹団‧鐵道創社故事與理念的網站。

- 正式英文名稱：Tuan Rail & Transit Society
- 中文名稱：团‧鐵道
- 標語：Linking City, Rail, and Transit in Unity

## 技術棧

| 層次 | 技術 |
|---|---|
| 前端框架 | Next.js 15 + React 19 |
| 語言 | TypeScript |
| 後端 | Next.js API Routes（Node.js）|
| 樣式 | 模組化 CSS（8 層載入順序）|
| 部署 | Vercel / Render（Node.js）|

## 專案結構

```
nextjs/                        ← 主開發目錄
  src/
    app/                       頁面與 API Routes（Next.js App Router）
      layout.tsx
      page.tsx                 首頁
      activities/page.tsx
      partners/page.tsx
      admin/page.tsx           後台登入
      admin/logs/page.tsx      後台日誌（需登入）
      api/                     API 端點
    lib/
      content.ts               內容資料（episodes、members、events）
      stations.ts              車站資料讀取
      auth.ts                  Admin cookie 認證
    components/
      Header.tsx               頂部導覽
      Footer.tsx               頁尾
      StationClock.tsx         Split-Flap 翻牌時鐘
      TrainBoard.tsx           出發看板
      ScrollEffects.tsx        滾動效果
      sections/                首頁各 Section 元件
    styles/                    模組化 CSS（與舊版結構相同）
    data/
      stations.json            台鐵車站資料
  public/
    logo.jpg
    organization-chart.png

backend/                       ← 舊 Flask 程式碼（保留參考，未來可刪除）
frontend/                      ← 舊 HTML/CSS/JS（保留參考，未來可刪除）
```

## 本機啟動

```bash
cd nextjs
cp .env.example .env.local
npm install
npm run dev
# → http://localhost:3000
```

## 環境變數（nextjs/.env.local）

```env
SITE_URL=https://example.com
ADMIN_USERNAME=admin
ADMIN_PASSWORD=admin
```

> `.env.local` 已在 `.gitignore`，請勿提交真實憑證。

## API 端點

| 方法 | 路徑 | 說明 |
|---|---|---|
| GET | `/api/episodes` | 章節清單 |
| GET | `/api/episodes/:slug` | 指定章節完整內容 |
| GET | `/api/members` | 成員資料 |
| GET | `/api/events` | 活動資料 |
| GET | `/api/stations` | 台鐵車站資料（支援 `?limit=N`）|
| POST | `/api/admin/login` | 後台登入（form data）|
| POST | `/api/admin/logout` | 後台登出 |

## 頁面路由

| 路徑 | 說明 |
|---|---|
| `/` | 首頁（8 大 Platform Section）|
| `/activities` | 活動展廊 |
| `/partners` | 合作夥伴 |
| `/admin` | 後台登入（已登入則 redirect `/admin/logs`）|
| `/admin/logs` | 後台日誌（未登入則 redirect `/admin`）|
| `/robots.txt` | 搜尋引擎爬取規則 |

## 設計風格

- 配色：台鐵藍淺色系（底色 `#eef4fb`、主色 `#0a50a0`）
- 「裝置」例外：站板看板、翻牌時鐘、頁尾時鐘維持深色 Solari 風格（`#0a0d16` + 琥珀字 `#f0a830`）
- 字體：Noto Sans TC（內文）、Noto Serif TC / Shippori Mincho B1（標題）
- 動效：Split-Flap 翻牌時鐘、出發看板、滾動進場、卡片聚光燈

## 聯絡方式

- 合作及服務信箱：a380.500er@gmail.com
- 投訴與建議表單：https://docs.google.com/forms/d/e/1FAIpQLSeGnXZ1IvkUsSnjG5oRvSrHJzH_lTWJq57Duk9-9eQCI-a7pw/viewform
- Facebook：https://www.facebook.com/profile.php?id=61578667744188
