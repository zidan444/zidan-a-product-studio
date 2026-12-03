import { education, certifications } from "@/data/portfolio";
import { Reveal } from "./Reveal";
import { Section, SectionHeading } from "./SectionHeading";

export function Education() {
  return (
    <Section id="education">
      <SectionHeading index="04" label="Education & Certifications" />

      <div className="mt-14 grid gap-16 md:mt-24 md:grid-cols-2 md:gap-8">
        <div>
          <h3 className="meta mb-8 text-primary">Education</h3>
          <div className="flex flex-col gap-10">
            {education.map((edu, idx) => (
              <Reveal key={idx} delay={idx * 100} className="flex flex-col border-t border-border pt-6">
                <p className="text-xl md:text-2xl font-medium">{edu.degree}</p>
                <p className="text-muted-foreground mt-1">{edu.major}</p>
                <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2">
                  <span className="meta">{edu.university}</span>
                  <span className="meta text-muted-foreground">{edu.date}</span>
                </div>
                <p className="meta mt-4 text-primary">{edu.grade}</p>
              </Reveal>
            ))}
          </div>
        </div>

        <div>
          <h3 className="meta mb-8 text-primary">Certifications</h3>
          <div className="flex flex-col gap-10">
            {certifications.map((cert, idx) => (
              <Reveal key={idx} delay={idx * 100} className="flex flex-col border-t border-border pt-6">
                <p className="text-xl md:text-2xl font-medium text-balance">{cert.title}</p>
                <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2">
                  <span className="meta">{cert.issuer}</span>
                  <span className="meta text-muted-foreground">{cert.year}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
