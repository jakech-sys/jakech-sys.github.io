import {
  Server,
  Cloud,
  Network,
  Code2,
  Boxes,
  Activity,
  Workflow,
  ArrowUpRight,
  type LucideIcon,
} from "lucide-react";
import { Link } from "@tanstack/react-router";
import { focusAreas, getFocusAreaHighlights, type FocusArea } from "@/config/skills";
const icons = {
  server: Server,
  cloud: Cloud,
  network: Network,
  code: Code2,
  boxes: Boxes,
  activity: Activity,
  workflow: Workflow,
} satisfies Record<FocusArea["icon"], LucideIcon>;
export function FocusAreas({ detailed = false }: { detailed?: boolean }) {
  return (
    <section className="focus-section site-container" aria-labelledby="focus-heading">
      <div className="section-heading">
        <div>
          <p className="eyebrow">THE FOUNDATIONS OF MODERN COMPUTING</p>
          <h2 id="focus-heading">Technical Focus Areas</h2>
        </div>
        {!detailed && (
          <Link to="/about/" className="text-link">
            More about me <ArrowUpRight size={16} />
          </Link>
        )}
      </div>
      <p className="section-intro">
        Exploring the interconnected disciplines behind reliable, secure, scalable, and intelligent
        computing systems. These areas reflect my intellectual interests, ongoing technical
        development, and long-term direction in infrastructure and platform engineering.
      </p>
      <div className={detailed ? "focus-grid detailed" : "focus-grid"}>
        {focusAreas.map((area) => {
          const Icon = icons[area.icon];
          const lifecycle = "stages" in area ? area.stages : undefined;
          const topics = "topics" in area ? area.topics : undefined;
          return (
            <article
              className={`focus-item${lifecycle ? " focus-item-lifecycle" : ""}`}
              key={area.id}
            >
              <div className="focus-item-top">
                <Icon size={22} strokeWidth={1.5} />
                <span>{area.id}</span>
              </div>
              <h3>{area.title}</h3>
              <p>{area.summary}</p>
              {lifecycle ? (
                <ol className="agent-lifecycle" aria-label="Agent engineering lifecycle">
                  {lifecycle.map((stage, index) => (
                    <li key={stage.id} className="agent-lifecycle-stage">
                      <p className="eyebrow">
                        <span>{stage.action}</span>
                        {index < lifecycle.length - 1 && (
                          <span aria-hidden="true" className="agent-lifecycle-arrow">
                            →
                          </span>
                        )}
                      </p>
                      <h4>{stage.title}</h4>
                      <p>{stage.description}</p>
                      {detailed && (
                        <details className="agent-stage-details">
                          <summary>View concepts and technologies</summary>
                          <ul>
                            {stage.topics.map((topic) => (
                              <li key={topic}>{topic}</li>
                            ))}
                          </ul>
                        </details>
                      )}
                    </li>
                  ))}
                </ol>
              ) : (
                <div className="topic-list">
                  {(detailed ? topics : getFocusAreaHighlights(area))?.map((topic) => (
                    <span key={topic}>{topic}</span>
                  ))}
                </div>
              )}
              <span className="learning-label">TECHNICAL INTEREST · NOT A VERIFIED SKILL</span>
            </article>
          );
        })}
      </div>
    </section>
  );
}
