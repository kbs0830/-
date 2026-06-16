# CLAUDE.md — 团‧鐵道

Next.js 15 + TypeScript 全棧網站。所有新開發在 `nextjs/` 目錄進行，舊 Flask 程式碼（`backend/`、`frontend/`）保留供參考，未來可刪除。

## 架構速覽

```
nextjs/
  src/
    app/
      layout.tsx              根佈局（字體、favicon、skip-link）
      page.tsx                首頁（Server Component，build time 讀站點資料）
      globals.css             CSS 主入口（@import 各模組，共 8 層）
      activities/page.tsx     活動展廊頁
      partners/page.tsx       合作夥伴頁
      admin/
        page.tsx              後台登入（未登入 redirect 到此）
        logs/page.tsx         後台日誌（需登入）
      api/
        episodes/route.ts     GET /api/episodes
        episodes/[slug]/      GET /api/episodes/:slug
        members/route.ts      GET /api/members
        events/route.ts       GET /api/events
        stations/route.ts     GET /api/stations
        admin/login/          POST /api/admin/login（設 httpOnly cookie）
        admin/logout/         POST /api/admin/logout（清 cookie）
      robots.txt/route.ts     GET /robots.txt
    lib/
      content.ts              網站靜態內容資料（SITE_INFO、EPISODES、MEMBERS、EVENTS）
      stations.ts             車站 JSON 讀取（fs + lru cache）
      auth.ts                 Admin httpOnly cookie 驗證
    components/
      Header.tsx              頂部導覽（Client：IntersectionObserver 高亮、漢堡選單）
      Footer.tsx              頁尾（Client：即時時鐘）
      PageLoader.tsx          頁面載入遮罩（Client）
      ScrollEffects.tsx       滾動進度條、聚光燈、reveal 動畫、返回頂部（Client）
      StationClock.tsx        Split-Flap 翻牌時鐘（Client）
      TrainBoard.tsx          出發看板翻牌顯示器（Client）
      sections/
        IntroSection.tsx      PLATFORM 1 · 英雄區 + 核心理念
        OrgSection.tsx        PLATFORM 2 · 組織架構
        HistorySection.tsx    PLATFORM 3 · 創社史 + 時間軸
        MeaningSection.tsx    PLATFORM 4 · 含義 + 三大原則
        QASection.tsx         PLATFORM 5 · Q&A
        SupportSection.tsx    PLATFORM 6 · 支持 CTA
        MembersSection.tsx    PLATFORM 7 · 成員介紹
        EventsSection.tsx     PLATFORM 8 · 活動 + 小提示
    styles/                   ← 與舊 frontend/static/css/ 結構完全相同
      base/                   variables、reset、typography
      layout/                 header-nav、main-content、footer
      components/             cards、buttons、forms、loader、org、timeline、widgets
      features/               home-rebuild、home-rebuild-hero、home-rebuild-sections
                              hero、rail-elements、animations、admin、announcements、route-map
      responsive/             mobile（≤768px）
    data/
      stations.json           台鐵車站基本資料集
  public/
    logo.jpg
    organization-chart.png
  next.config.ts
  .env.example
```

## 啟動

```bash
cd nextjs
cp .env.example .env.local   # 首次設定
npm run dev                   # http://localhost:3000
npm run build                 # 生產建置
```

## 環境變數（nextjs/.env.local）

| 變數 | 說明 |
|---|---|
| `SITE_URL` | 正式域名，結尾不加 /（用於 metadataBase） |
| `ADMIN_USERNAME` | 後台帳號（預設 `admin`） |
| `ADMIN_PASSWORD` | 後台密碼（預設 `admin`） |

## 常見任務查詢

| 要改什麼 | 去哪裡改 |
|---|---|
| 文字內容（Q&A、成員、理念、歷史） | `nextjs/src/lib/content.ts` |
| 首頁各 Section HTML 結構 | `nextjs/src/components/sections/*.tsx` |
| 全站 `<head>`、favicon、字體 | `nextjs/src/app/layout.tsx` |
| 首頁頁面組合（section 順序） | `nextjs/src/app/page.tsx` |
| 頂部導覽列（連結、平滑捲動、漢堡） | `nextjs/src/components/Header.tsx` |
| 頁尾（時鐘、版權） | `nextjs/src/components/Footer.tsx` |
| 翻牌時鐘（Split-Flap） | `nextjs/src/components/StationClock.tsx` |
| 出發看板（TrainBoard） | `nextjs/src/components/TrainBoard.tsx` |
| 滾動進場、聚光燈、返回頂部 | `nextjs/src/components/ScrollEffects.tsx` |
| 主色、字體、間距、路線色變數 | `nextjs/src/styles/base/variables.css` |
| 首頁整體版型（body、grid、card 動畫） | `nextjs/src/styles/features/home-rebuild.css` |
| 英雄區（rail-hero、manifesto、flip-board） | `nextjs/src/styles/features/home-rebuild-hero.css` |
| 任務支柱、support-links、footer | `nextjs/src/styles/features/home-rebuild-sections.css` |
| 翻牌時鐘、站板、月台徽章、路線色條 | `nextjs/src/styles/features/rail-elements.css` |
| 卡片（.card、.member-card、.qa-item） | `nextjs/src/styles/components/cards.css` |
| 頂部導覽列樣式（sticky header） | `nextjs/src/styles/layout/header-nav.css` |
| 手機適配 | `nextjs/src/styles/responsive/mobile.css` |
| API 新增端點 | `nextjs/src/app/api/*/route.ts` |
| 新增頁面 | `nextjs/src/app/<path>/page.tsx` |
| 後台認證邏輯 | `nextjs/src/lib/auth.ts` |

## 設計規範

- **不加不必要的功能**：修 bug 不需要重構周邊；不為假設性需求設計抽象。
- **不加不必要的 comment**：只在 WHY 不明顯時才加，不說明 WHAT。
- **CSS 改動**：找對應模組檔案改，不要直接寫進 `globals.css`。
- **靜態資源**：圖片放 `nextjs/public/`，用 Next.js `<Image>` 元件引用。
- **內容資料**：文字一律放 `content.ts`，component 只做呈現。
- **Server vs Client**：純靜態輸出用 Server Component（預設）；需要 `window`、事件、狀態的才加 `"use client"`。

## CSS 關鍵架構規則

**`data-platform` 屬性**：首頁各 `<section class="card">` 帶 `data-platform="1~8"`，`rail-elements.css` 用屬性選擇器套用路線色頂部條與月台號碼徽章。新增 section 需補此屬性。

**路線色**：統一定義在 `variables.css`（`--tra-blue`、`--mrt-*` 等），`rail-elements.css` 引用。不要在別處硬寫路線色 hex。

**CSS 載入順序**：`globals.css` 中 `rail-elements.css` 在最後載入（layer 7），刻意覆蓋前面層同類選擇器。

**`card::after` 衝突**：`home-rebuild.css` 將 `.home-rebuild .card::after` 清零，`rail-elements.css` 的 `[data-platform]::after` 補上完整值，兩者不互相干擾。

**配色方向（台鐵藍淺色系）**：底色淺藍 `--bg: #eef4fb`、卡片白 `--paper: #fff`、主色台鐵藍 `--accent: #0a50a0`。陰影用柔和藍灰，**不用 `rgba(0,0,0,…)` 重黑陰影或霓虹外發光**。改顏色一律走變數。

**深色「裝置」例外**：站板看板（`.station-board`）、翻牌時鐘（`.sc-*`）、頁尾時鐘（`.live-clock`）刻意維持深色（`--solari-bg` + 琥珀字），勿改成淺色。

**卡片聚光燈**：`.home-rebuild .card` 背景第一層是 `radial-gradient(... at var(--spot-x) var(--spot-y) ...)`，由 `ScrollEffects.tsx` 依滑鼠位置設定 CSS 變數。

**滾動長頁 + 導覽高亮**：首頁為單頁垂直捲動（非分頁切換）。`Header.tsx` 用 IntersectionObserver 依捲動位置高亮 `.nav-link.active`，點連結平滑捲動到該 section。

**滾動進場**：`ScrollEffects.tsx` 對 `.reveal` 元素綁 IntersectionObserver；進入視窗時加 `.is-visible` 淡入。
