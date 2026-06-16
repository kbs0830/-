import { EPISODES, AXES } from "@/lib/content";

export default function HistorySection() {
  const ep = EPISODES.ep1;
  const { history } = ep;

  return (
    <section className="card" id="historySection" data-platform="3">
      <div className="card-chapter">
        <span className="cc-platform">PLT · 03</span>
        <span className="cc-code">TRA · HIS</span>
      </div>
      <div className="route-map-head">
        <div>
          <p className="route-kicker">Route Map</p>
          <h2>{history.title}</h2>
        </div>
        <div className="route-legend" aria-label="路線圖圖例">
          <span className="legend-item"><span className="legend-dot" />發展節點</span>
          <span className="legend-item"><span className="legend-line" />沿革路徑</span>
        </div>
      </div>

      <div className="route-map-grid">
        <div className="route-map-story">
          <div className="reveal">
            {history.body.map((p, i) => <p key={i}>{p}</p>)}
          </div>
          <div className="keyword-grid route-keywords reveal">
            {history.keywords.map((kw) => (
              <span key={kw.label} className={`keyword-tag axis-${kw.category}`}
                title={kw.desc}>
                <span className="kw-label">{kw.label}</span>
                <span className="kw-desc">{kw.desc}</span>
              </span>
            ))}
          </div>
        </div>

        <aside className="route-map-rail" aria-label="沿革路線">
          <div className="route-rail-head">
            <p className="route-rail-title">沿革路線</p>
            <p className="route-rail-note">把創社故事整理成一條可以閱讀的路徑。</p>
          </div>
          <div className="timeline route-timeline">
            {history.timeline.map((item, i) => (
              <div key={i} className="timeline-item reveal">
                <span className="timeline-phase">{item.phase}</span>
                <p className="timeline-detail">{item.detail}</p>
              </div>
            ))}
          </div>
        </aside>
      </div>
    </section>
  );
}
