import { MEMBERS, AXES } from "@/lib/content";

export default function MembersSection() {
  return (
    <section className="card" id="membersSection" data-platform="7">
      <div className="card-chapter">
        <span className="cc-platform">PLT · 07</span>
        <span className="cc-code">TRA · MBR</span>
      </div>
      <h2>成員介紹</h2>
      <p className="org-caption">核心幹部與分工摘要。</p>
      <div className="member-grid">
        {MEMBERS.map((m) => {
          const axis = AXES[m.category];
          return (
            <div key={m.name} className="member-card reveal">
              <div className="member-card-header">
                <span className={`member-axis-badge axis-${m.category}`}>{axis?.label ?? m.category}</span>
                <span className="member-name">{m.name}</span>
              </div>
              <p className="member-role">{m.role}</p>
              <p className="member-bio">{m.bio}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
