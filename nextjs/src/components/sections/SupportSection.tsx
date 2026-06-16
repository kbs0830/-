import { EPISODES, SITE_INFO } from "@/lib/content";

export default function SupportSection() {
  const { cta } = EPISODES.ep1;

  return (
    <section className="card cta" id="supportSection" data-platform="6">
      <div className="card-chapter">
        <span className="cc-platform">PLT · 06</span>
        <span className="cc-code">TRA · CTA</span>
      </div>
      <h2>{cta.title}</h2>
      <p>{cta.body}</p>
      <ul className="support-action-list">
        {cta.actions.map((action, i) => <li key={i}>{action}</li>)}
      </ul>
      <div className="support-links">
        <a className="fb-link" href={SITE_INFO.fb} target="_blank" rel="noreferrer">前往 FB 粉絲團</a>
        <a className="ghost-link" href="https://docs.google.com/forms/d/e/1FAIpQLSeGnXZ1IvkUsSnjG5oRvSrHJzH_lTWJq57Duk9-9eQCI-a7pw/viewform"
          target="_blank" rel="noreferrer">投訴與建議表單</a>
      </div>
    </section>
  );
}
