import { EPISODES } from "@/lib/content";

export default function QASection() {
  const { qa } = EPISODES.ep1;

  return (
    <section className="card" id="qaSection" data-platform="5">
      <div className="card-chapter">
        <span className="cc-platform">PLT · 05</span>
        <span className="cc-code">TRA · FAQ</span>
      </div>
      <h2>大家的疑問 Q&amp;A</h2>
      <div className="qa-list">
        {qa.map((item, i) => (
          <div key={i} className="qa-item reveal">
            <p className="qa-q">{item.q}</p>
            <p className="qa-a">{item.a}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
