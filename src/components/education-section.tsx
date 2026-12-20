import { MapPin } from "lucide-react";
import { education } from "@/config/education";

export function EducationSection({ compact = false }: { compact?: boolean }) {
  return education.map((item, index) =>
    compact ? (
      <section
        key={`${item.university}-${item.degree}`}
        className="education-block"
        aria-labelledby={`education-heading-${index}`}
      >
        <h2 id={`education-heading-${index}`}>{item.university}</h2>
        <p>
          {item.degree}
          {item.specialization ? `, specializing in ${item.specialization}` : ""}
        </p>
        <div className="education-details">
          {item.track && <span>{item.track}</span>}
          <span>
            {item.startDate && item.endDate
              ? `${item.startDate} – ${item.endDate}`
              : `Expected graduation · ${item.graduation}`}
          </span>
          {item.location && (
            <span>
              <MapPin size={14} aria-hidden="true" />
              {item.location}
            </span>
          )}
        </div>
      </section>
    ) : (
      <div key={`${item.university}-${item.degree}`}>
        <div className="resume-education">
          <h3>{item.university}</h3>
          <span>
            {item.startDate && item.endDate
              ? `${item.startDate} – ${item.endDate}`
              : `Expected ${item.graduation}`}
          </span>
        </div>
        <p>
          {item.degree}
          {item.specialization ? `, specializing in ${item.specialization}` : ""}
        </p>
        {(item.track || item.location) && (
          <p className="text-muted-foreground">
            {[item.track, item.location].filter(Boolean).join(" · ")}
          </p>
        )}
      </div>
    ),
  );
}
