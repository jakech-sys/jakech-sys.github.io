import { GraduationCap, MapPin } from "lucide-react";
import { education } from "@/config/education";
export function EducationSection({ compact = false }: { compact?: boolean }) {
  return education.map((item, index) =>
    compact ? (
      <section
        key={`${item.university}-${item.degree}`}
        className="education-block"
        aria-labelledby={`education-heading-${index}`}
      >
        <GraduationCap size={28} strokeWidth={1.4} />
        <p className="eyebrow">EDUCATION</p>
        <h2 id={`education-heading-${index}`}>{item.university}</h2>
        <p>{item.degree}</p>
        <div className="education-details">
          <span>{item.track}</span>
          <span>Expected graduation · {item.graduation}</span>
          <span>
            <MapPin size={14} />
            {item.location}
          </span>
        </div>
      </section>
    ) : (
      <div key={`${item.university}-${item.degree}`}>
        <div className="resume-education">
          <h3>{item.university}</h3>
          <span>Expected {item.graduation}</span>
        </div>
        <p>{item.degree}</p>
        <p className="text-muted-foreground">
          {item.track} · {item.location}
        </p>
      </div>
    ),
  );
}
