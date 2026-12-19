import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { engineeringStages, focusAreas, getFocusAreaHighlights } from "@/config/skills";

export function SystemsLandscape() {
  return (
    <section className="landscape-section" aria-labelledby="landscape-heading">
      <div className="site-container">
        <div className="landscape-heading">
          <div>
            <p className="eyebrow">INFRASTRUCTURE FOR INTELLIGENT SYSTEMS</p>
            <h2 id="landscape-heading">Engineering from foundations to intelligent systems.</h2>
          </div>
          <p>
            This landscape connects my interests in computing foundations, cloud platforms, agent
            engineering, and reliable operations. It organizes my learning; it does not depict a
            system I have built.
          </p>
        </div>
        <figure
          className="landscape-figure"
          aria-labelledby="landscape-heading"
          aria-describedby="landscape-caption"
        >
          <ol className="landscape-flow">
            {engineeringStages.map((stage, index) => {
              const stageAreas = focusAreas.filter((area) =>
                stage.areaIds.some((areaId) => areaId === area.id),
              );
              return (
                <li className="landscape-stage" key={stage.id}>
                  <div className="landscape-stage-heading">
                    <span>{stage.id}</span>
                    <p className="eyebrow">{stage.title}</p>
                  </div>
                  <p className="landscape-stage-description">{stage.description}</p>
                  <ul className="landscape-areas">
                    {stageAreas.map((area) => (
                      <li key={area.id}>
                        <h3>{area.title}</h3>
                        <p>{getFocusAreaHighlights(area).join(" · ")}</p>
                      </li>
                    ))}
                  </ul>
                  {index < engineeringStages.length - 1 && (
                    <ArrowRight className="landscape-arrow" aria-hidden="true" size={18} />
                  )}
                </li>
              );
            })}
          </ol>
          <div className="landscape-crosscutting">
            <p className="eyebrow">QUESTIONS I WANT TO FOLLOW ACROSS EACH STAGE</p>
            <ul>
              <li>Security</li>
              <li>Reliability</li>
              <li>Maintainability</li>
            </ul>
          </div>
          <figcaption className="landscape-caption" id="landscape-caption">
            These are technical interests, not verified skills or completed engineering work.
          </figcaption>
        </figure>
        <Link to="/about/" className="text-link landscape-more">
          See all interests and learning areas <ArrowUpRight size={16} />
        </Link>
      </div>
    </section>
  );
}
