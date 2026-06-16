import Image from "next/image";

export default function OrgSection() {
  return (
    <section className="card" id="orgSection" data-platform="2">
      <div className="card-chapter">
        <span className="cc-platform">PLT · 02</span>
        <span className="cc-code">TRA · ORG</span>
      </div>
      <h2>組織架構圖</h2>
      <p className="org-caption">以下為目前社團組織運作架構。</p>
      <Image
        className="org-chart-image"
        src="/organization-chart.png"
        alt="团‧鐵道社團組織架構圖"
        width={1061}
        height={574}
        loading="lazy"
        decoding="async"
      />
      <div className="org-groups">
        <h3>旗下團體</h3>
        <article className="org-group-item">
          <h4>Metro GO 捷運模擬器</h4>
          <p className="org-link-line">傳送門：<a href="https://discord.gg/pFGhNQUhjn" target="_blank" rel="noreferrer">discord.gg/pFGhNQUhjn</a></p>
          <p>是否想要體驗駕駛捷運？還是想成為捷運站務員？是否想要服務乘客？那 Metro Go 捷運模擬器就是您的選擇。目前遊戲還在開發階段，請等待日後公告。</p>
        </article>
        <article className="org-group-item">
          <h4>団‧鐵道 網路傳播暨紀錄片製作多媒體科</h4>
          <p>這裡記錄著団‧鐵道所有日常等等，當然也包含具有知識含量的影片。</p>
          <p className="org-link-line">傳送門：<a href="https://www.youtube.com/@tw-d.o.i.c.a.p.d.m-r" target="_blank" rel="noreferrer">YouTube 頻道</a></p>
        </article>
      </div>
    </section>
  );
}
