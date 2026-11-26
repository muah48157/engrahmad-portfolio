import { Award, CheckCircle2, GraduationCap, Trophy } from 'lucide-react'
import { Container, SectionHeading } from './portfolio/primitives'
import { Reveal } from './portfolio/reveal'
import { achievements, certifications } from '@/data/achievements'
import { education } from '@/data/education'

export default function Achievements() {
  const honors = achievements.filter((a) => a.type === 'Professional Recognition')

  return (
    <section id="education" aria-labelledby="education-title" className="border-t border-border bg-background py-16 sm:py-24">
      <Container>
        <SectionHeading
          id="education-title"
          eyebrow="Credentials & Recognition"
          title="Education, Certifications & Honors"
          description="Formal computer science degree, verified workplace engineering honors, and government-backed certifications."
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-3">
          {/* Column 1: Formal Education */}
          <Reveal className="h-full">
            <div className="flex h-full flex-col rounded-3xl border border-border bg-card p-6 sm:p-7">
              <div className="flex items-center gap-3 mb-6">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary border border-primary/20">
                  <GraduationCap className="size-5" aria-hidden="true" />
                </span>
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground">Degree</span>
                  <h3 className="text-base font-bold text-foreground">Formal Education</h3>
                </div>
              </div>

              {education.map((edu) => (
                <div key={edu.degree} className="flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      <h4 className="font-semibold text-foreground text-sm leading-snug">{edu.degree}</h4>
                      <span className="font-mono text-xs font-bold text-primary bg-primary/10 px-2.5 py-0.5 rounded-full border border-primary/20">
                        CGPA {edu.cgpa}
                      </span>
                    </div>

                    <p className="mt-3 text-xs text-foreground/90 font-medium">
                      {edu.institution}
                    </p>

                    {edu.affiliatedInstitute && (
                      <p className="mt-1 text-xs text-muted-foreground">
                        Affiliated Institute: <span className="text-foreground/80">{edu.affiliatedInstitute}</span>
                      </p>
                    )}
                  </div>

                  <div className="mt-6 pt-4 border-t border-border/60 flex items-center justify-between text-xs font-mono text-muted-foreground">
                    <span>{edu.duration}</span>
                    <span>{edu.location}</span>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>

          {/* Column 2: Professional Honors (Bulk Bytes) */}
          <Reveal delay={100} className="h-full">
            <div className="flex h-full flex-col rounded-3xl border border-border bg-card p-6 sm:p-7">
              <div className="flex items-center gap-3 mb-6">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary border border-primary/20">
                  <Trophy className="size-5" aria-hidden="true" />
                </span>
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground">Workplace</span>
                  <h3 className="text-base font-bold text-foreground">Company Honors</h3>
                </div>
              </div>

              <ul className="space-y-4 flex-1 flex flex-col justify-between">
                {honors.map((h) => (
                  <li key={h.title} className="rounded-2xl border border-border/80 bg-surface/60 p-4">
                    <div className="flex items-center justify-between gap-2">
                      <h4 className="text-sm font-semibold text-foreground">{h.title}</h4>
                      <span className="text-[10px] font-mono text-primary bg-primary/10 px-2 py-0.5 rounded font-medium">
                        {h.issuer}
                      </span>
                    </div>
                    <p className="mt-2 text-xs text-muted-foreground leading-relaxed">
                      {h.detail}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          {/* Column 3: Certifications */}
          <Reveal delay={200} className="h-full">
            <div className="flex h-full flex-col rounded-3xl border border-border bg-card p-6 sm:p-7">
              <div className="flex items-center gap-3 mb-6">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary border border-primary/20">
                  <Award className="size-5" aria-hidden="true" />
                </span>
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground">Training</span>
                  <h3 className="text-base font-bold text-foreground">Certifications</h3>
                </div>
              </div>

              <ul className="space-y-4 flex-1 flex flex-col justify-between">
                {certifications.map((cert) => (
                  <li key={cert.title} className="rounded-2xl border border-border/80 bg-surface/60 p-4">
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      <h4 className="text-sm font-semibold text-foreground flex items-center gap-1.5">
                        <CheckCircle2 className="size-3.5 text-primary shrink-0" aria-hidden="true" />
                        <span>{cert.title}</span>
                      </h4>
                      {cert.year && (
                        <span className="text-[11px] font-mono text-muted-foreground">
                          {cert.year}
                        </span>
                      )}
                    </div>
                    <p className="mt-1 text-xs text-primary font-medium">{cert.issuer}</p>
                    <p className="mt-2 text-xs text-muted-foreground leading-relaxed">
                      {cert.detail}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}
