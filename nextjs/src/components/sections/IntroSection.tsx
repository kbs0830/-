import Image from "next/image";
import StationClock from "../StationClock";
import TrainBoard from "../TrainBoard";
import { SITE_INFO, AXES, EPISODES } from "@/lib/content";

interface Station { stationName?: string; name?: string }

export default function IntroSection({ stations }: { stations: Station[] }) {
  const ep = EPISODES.ep1;

  return (
    <section className="card intro-rebuild" id="introSection" data-platform="1">
      <div className="rail-hero">
        <div className="hero-stamp">
          <span className="stamp-type">TYP.TR-2026</span>
          <span className="stamp-label">台灣公共運輸文化檔案</span>
          <span className="stamp-line">Rail &amp; Transit Archive</span>
        </div>

        <div className="hero-grid">
          <div className="hero-main">
            <div className="intro-head" aria-label="首頁識別區塊">
              <Image src="/logo.jpg" alt="团‧鐵道 LOGO" width={78} height={78}
                loading="eager" decoding="async" className="intro-logo" />
              <div className="intro-identity-text">
                <p className="intro-title">团‧鐵道</p>
                <p className="intro-subtitle">Tuan Rail &amp; Transit Society</p>
                <p className="hero-station-code">STATION · TW · 2026</p>
              </div>
            </div>

            <p className="hero-tagline">连动城市与铁道的团结</p>

            <div className="hero-axis-badges" aria-label="社群三大核心軸向">
              {Object.values(AXES).map((axis) => (
                <span key={axis.code} className={`axis-badge axis-${axis.code}`} title={axis.desc}>
                  <span className="axis-char">{axis.label}</span>
                  <span className="axis-label">{axis.name}</span>
                </span>
              ))}
            </div>

            <div className="hero-actions">
              <a className="hero-btn" href="#historySection">探索創社史 →</a>
              <a className="hero-btn ghost" href="#supportSection">加入支持 →</a>
            </div>
          </div>

          <div className="hero-side">
            <div className="station-board" aria-label="車站資訊看板">
              <div className="station-board-header">
                <div className="sb-title-group">
                  <span className="sb-badge">DEPARTURES</span>
                  <span className="sb-title-tc">出發班次</span>
                </div>
                <StationClock />
              </div>
              <div className="sb-track-rule" aria-hidden="true" />
              <TrainBoard stations={stations} />
            </div>
          </div>
        </div>
      </div>

      <div className="manifesto">
        <div className="station-sign" aria-label="核心理念站牌">
          <h2>核心理念</h2>
        </div>

        <div className="manifesto-grid">
          <div className="manifesto-main">
            <div className="mission-content">
              <div className="intro-copy">
                <p className="intro-welcome">哈囉大家好，歡迎來到団‧鐵道</p>
                <p className="intro-kicker">团‧鐵道｜連動城市與鐵道的團結</p>
                <p>歡迎來到「团‧鐵道」！</p>
                <p>我們是一群對公共運輸充滿熱忱的青少年，因為共同的愛好而相聚。</p>
                <p>關於「团‧鐵道」的含義，我們的名字拆解開來，代表了我們的靈魂與堅持：</p>
              </div>
              <p className="mission-lead">團結、鐵路與公路，不只是文字拆解，而是我們想把公共運輸文化，重新整理成一張可以看見方向的路網圖。</p>
            </div>

            <div className="mission-pillars ticket-card" aria-label="团鐵道核心字義">
              <p className="pillar-title">团・鐵・道</p>
              {[
                { char: "団", text: "代表團結。在公共運輸的世界裡，沒有一個零件或一條路線能獨自運作。我們以團結為名，連結每一位同好。" },
                { char: "鐵", text: "象徵鐵路。從鋼軌的鏗鏘聲到複雜的調度，我們鑽研軌道運輸的工藝與美學。" },
                { char: "道", text: "涵蓋公路。無論是穿梭大街小巷的公車，還是跨城客運、捷運接駁與通勤轉乘，我們都重視每一段旅程背後的運輸價值。" },
              ].map(({ char, text }) => (
                <article key={char} className="pillar-item">
                  <span className="pillar-badge" aria-hidden="true">{char}</span>
                  <p>{text}</p>
                </article>
              ))}
            </div>
          </div>

          <aside className="manifesto-aside">
            <div className="mission-quote" aria-label="核心理念語錄">
              <p className="mission-quote-text">{SITE_INFO.quote}</p>
              <div className="mission-quote-meta">
                <span>起點：城市脈絡</span>
                <span>終點：夢想延伸</span>
              </div>
            </div>
            <div className="manifesto-stat-grid" aria-label="社群數據概覽">
              {[
                { value: 2026, label: "創立年份" },
                { value: 3, label: "核心軸向" },
                { value: 400, label: "志工時數", suffix: "+" },
              ].map(({ value, label, suffix }) => (
                <div key={label} className="manifesto-stat">
                  <span className="ms-value" data-count={value} data-suffix={suffix}>{value}{suffix}</span>
                  <span className="ms-label">{label}</span>
                </div>
              ))}
            </div>
          </aside>
        </div>
      </div>

      <p className="mobile-compact-note">手機版已精簡長文顯示。請使用導覽閱讀各章節內容。</p>

      <details className="announcement-details">
        <summary className="announcement-summary">
          <span>▍創社介紹全文</span>
          <span className="announcement-toggle" aria-hidden="true">展開全文</span>
        </summary>
        <article className="announcement-article">
          <p className="announcement-greeting">嗨大家好，我是 団•鐵道社長 鄭熙！今天想和大家分享我們創社的過程與一路走來的血淚與熱情。</p>
          <p className="announcement-note">（文長慎入，但如果你願意了解我們，我會非常感謝）</p>
          <section className="announcement-section">
            <h4>▍創社史</h4>
            <p>団•鐵道成立於 2026 年，由「YT 新鐵道知識庫」重組而成。創社初衷很簡單：讓更多人能真正「走近」鐵道與公共運輸。</p>
            <p className="symbols">🔸 「団」＝團結　　🔸 「鐵」＝鐵路文化　　🔸 「道」＝道路公共汽車與運輸</p>
            <p>我們以「鐵」與「道」為主題，用知識帶來新視野，用活動帶大家走進鐵道的世界。歡迎加入団•鐵道！</p>
          </section>
          <section className="announcement-section announcement-cta">
            <h4>▍非常重要</h4>
            <p>如果你願意支持我們，請追蹤我們、按讚貼文、並分享給你的朋友！讓更多人認識 団•鐵道，也希望能在未來的活動中與你相見。</p>
          </section>
        </article>
      </details>
    </section>
  );
}
