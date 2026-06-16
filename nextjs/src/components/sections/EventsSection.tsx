const TINY_TIPS = [
  "台灣鐵路管理局成立於 1948 年。",
  "台灣高鐵全長 345 公里，連接台北與左營。",
  "台北捷運日均運量約 200 萬人次。",
  "台鐵縱貫線為台灣最重要的南北鐵路幹線。",
  "花東線鐵路全長 172.7 公里，穿越中央山脈。",
];

export default function EventsSection() {
  const tip = TINY_TIPS[0];

  return (
    <section className="card" id="eventsSection" data-platform="8">
      <div className="card-chapter">
        <span className="cc-platform">PLT · 08</span>
        <span className="cc-code">TRA · EVT</span>
      </div>
      <h2>活動日期與時間表</h2>
      <p className="org-caption">活動資訊即將公告，敬請持續關注我們的社群頁面以獲取最新消息。</p>
      <div className="event-grid" />
      <div className="tiny-note-widget">
        <p className="tiny-note-title">小東西</p>
        <p id="tinyTip">{tip}</p>
      </div>
      <div className="support-links">
        <a className="fb-link" href="/activities">前往活動展廊</a>
        <a className="ghost-link" href="/partners">前往合作夥伴</a>
      </div>
    </section>
  );
}
