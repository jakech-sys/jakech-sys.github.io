import { achievements } from "@/config/achievements";
import { certifications } from "@/config/certifications";
import { experience } from "@/config/experience";
import { technicalSkills } from "@/config/skills";
export function VerifiedCredentials() {
  return (
    <>
      {technicalSkills.length > 0 && (
        <section className="resume-section">
          <h2>Technical skills</h2>
          {technicalSkills.map((skill) => (
            <div className="mb-4" key={skill.name}>
              <h3>{skill.name}</h3>
              <p>{skill.level}</p>
              {skill.evidenceUrl && (
                <a
                  className="text-link"
                  href={skill.evidenceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Supporting work
                </a>
              )}
            </div>
          ))}
        </section>
      )}
      {experience.length > 0 && (
        <section className="resume-section">
          <h2>Professional experience</h2>
          {experience.map((role) => (
            <div className="mb-6" key={`${role.organization}-${role.position}-${role.startDate}`}>
              <h3>
                {role.position} · {role.organization}
              </h3>
              <p>
                {role.employmentType} · {role.location}
              </p>
              <p>
                {role.startDate} – {role.endDate ?? "Present"}
              </p>
              {[...role.responsibilities, ...role.contributions, ...role.accomplishments].length >
                0 && (
                <ul className="mt-3 list-disc pl-5 text-sm text-muted-foreground">
                  {[...role.responsibilities, ...role.contributions, ...role.accomplishments].map(
                    (item, index) => (
                      <li key={`${index}-${item}`}>{item}</li>
                    ),
                  )}
                </ul>
              )}
              {role.technologies.length > 0 && (
                <p className="mt-3">{role.technologies.join(" · ")}</p>
              )}
            </div>
          ))}
        </section>
      )}
      {certifications.length > 0 && (
        <section className="resume-section">
          <h2>Certifications</h2>
          {certifications.map((credential) => (
            <div className="mb-6" key={`${credential.issuer}-${credential.name}`}>
              <h3>{credential.name}</h3>
              <p>
                {credential.issuer} · Issued {credential.issueDate}
              </p>
              {credential.expirationDate && <p>Expires {credential.expirationDate}</p>}
              {credential.publicCredentialId && (
                <p>Credential ID: {credential.publicCredentialId}</p>
              )}
              {credential.badge && (
                <img
                  className="mt-3 h-20 w-20 object-contain"
                  src={credential.badge}
                  alt={`${credential.name} badge`}
                  loading="lazy"
                />
              )}
              {credential.verificationUrl && (
                <a
                  className="text-link"
                  href={credential.verificationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Verify credential
                </a>
              )}
            </div>
          ))}
        </section>
      )}
      {achievements.length > 0 && (
        <section className="resume-section">
          <h2>Achievements</h2>
          {achievements.map((item) => (
            <div className="mb-6" key={`${item.title}-${item.date}`}>
              <h3>{item.title}</h3>
              <p>
                {item.organization} · {item.date}
              </p>
              <p>{item.description}</p>
              {item.verificationUrl && (
                <a
                  className="text-link"
                  href={item.verificationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Supporting information
                </a>
              )}
            </div>
          ))}
        </section>
      )}
    </>
  );
}
