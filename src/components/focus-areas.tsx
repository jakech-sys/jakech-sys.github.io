import { Server, Cloud, Network, Code2, Boxes, Activity, ArrowUpRight } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { focusAreas } from "@/config/skills";
const icons = {
  server: Server,
  cloud: Cloud,
  network: Network,
  code: Code2,
  boxes: Boxes,
  activity: Activity,
};
export function FocusAreas({ detailed = false }: { detailed?: boolean }) {
  return (
    <section className="focus-section site-container" aria-labelledby="focus-heading">
      <div className="section-heading">
        <div>
          <p className="eyebrow">THE SYSTEMS BEHIND THE SOFTWARE</p>
          <h2 id="focus-heading">
            Technical Focus Areas<span className="text-primary">.</span>
          </h2>
        </div>
        {!detailed && (
          <Link to="/about/" className="text-link">
            More about me <ArrowUpRight size={16} />
          </Link>
        )}
      </div>
      <p className="section-intro">
        The areas I’m exploring as I develop my foundation in infrastructure engineering.
      </p>
      <div className={detailed ? "focus-grid detailed" : "focus-grid"}>
        {focusAreas.map((area) => {
          const Icon = icons[area.icon];
          return (
            <article className="focus-item" key={area.id}>
              <div className="focus-item-top">
                <Icon size={22} strokeWidth={1.5} />
                <span>{area.id}</span>
              </div>
              <h3>{area.title}</h3>
              <p>{area.summary}</p>
              <div className="topic-list">
                {(detailed ? area.topics : area.topics.slice(0, 3)).map((topic) => (
                  <span key={topic}>{topic}</span>
                ))}
              </div>
              <span className="learning-label">TECHNICAL INTEREST</span>
            </article>
          );
        })}
      </div>
    </section>
  );
}
