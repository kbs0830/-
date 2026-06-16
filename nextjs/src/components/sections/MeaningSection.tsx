import { EPISODES } from "@/lib/content";

export default function MeaningSection() {
  const { meaning } = EPISODES.ep1;

  return (
    <section className="card" id="meaningSection" data-platform="4">
      <div className="card-chapter">
        <span className="cc-platform">PLT · 04</span>
        <span className="cc-code">TRA · MNG</span>
      </div>
      <h2>{meaning.title}</h2>
      <div className="reveal">
        {meaning.body.map((p, i) => <p key={i}>{p}</p>)}
      </div>
      <div className="principle-grid reveal">
        {meaning.principles.map((pr) => (
          <div key={pr.title} className="principle-item">
            <h4 className="principle-title">{pr.title}</h4>
            <p className="principle-desc">{pr.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
