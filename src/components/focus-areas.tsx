import { ArrowUpRight } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { focusAreas, getFocusAreaHighlights } from "@/config/skills";
export function FocusAreas({ detailed = false }: { detailed?: boolean }) {
  return (
    <section
      className="focus-section site-container"
      id="technical-focus"
      tabIndex={-1}
      aria-labelledby="focus-heading"
    >
      <div className="section-heading">
        <div>
          <h2 id="focus-heading">Technical Focus Areas</h2>
        </div>
        {!detailed && (
          <Link to="/about/" className="text-link">
            Focus details <ArrowUpRight size={16} />
          </Link>
        )}
      </div>
      <p className="section-intro">
        These areas reflect my technical interests and ongoing learning in infrastructure, cloud,
        and DevOps engineering.
      </p>
      {detailed && (
        <p className="focus-disclaimer">
          Areas of interest are kept separate from demonstrated competencies and verified skills.
        </p>
      )}
      <div className={detailed ? "focus-grid detailed" : "focus-grid"}>
        {focusAreas.map((area) => {
          const lifecycle = "stages" in area ? area.stages : undefined;
          return (
            <article
              className={`focus-item${lifecycle ? " focus-item-lifecycle" : ""}`}
              key={area.id}
            >
              <h3>{area.title}</h3>
              <p>{area.summary}</p>
              {lifecycle && detailed ? (
                <ol className="agent-lifecycle" aria-label="Agent engineering lifecycle">
                  {lifecycle.map((stage) => (
                    <li key={stage.id} className="agent-lifecycle-stage">
                      <p className="lifecycle-action">{stage.action}</p>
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
              ) : lifecycle ? (
                <ol className="agent-lifecycle-summary" aria-label="Agent engineering lifecycle">
                  {lifecycle.map((stage) => (
                    <li key={stage.id}>
                      <strong>{stage.action}</strong>
                      <span>{stage.description}</span>
                    </li>
                  ))}
                </ol>
              ) : (
                <div className="topic-list">
                  {getFocusAreaHighlights(area)?.map((topic) => (
                    <span key={topic}>{topic}</span>
                  ))}
                </div>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}
