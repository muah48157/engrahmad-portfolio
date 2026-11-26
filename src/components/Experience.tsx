import Link from 'next/link'
import { Check, ArrowUpRight } from 'lucide-react'
import { experience } from '@/data/experience'
import { Container, SectionHeading, Tag } from './portfolio/primitives'
import { Reveal } from './portfolio/reveal'

export default function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="border-t border-border bg-background py-16 sm:py-24">
      <Container>
        <SectionHeading
          id="experience-title"
          eyebrow="Work Experience"
          title="Professional Employment Timeline"
          description="Track record of engineering and publishing commercial software across Android, iOS, and supporting web technologies."
        />

        <div className="mt-12 relative border-l-2 border-border ml-3 sm:ml-6 space-y-12">
          {experience.map((entry, idx) => {
            const isCurrent = entry.dates.includes('Present')
            return (
              <div key={entry.company} className="relative pl-6 sm:pl-10">
                {/* Timeline node */}
                <div className="absolute -left-[9px] top-1.5 flex items-center justify-center">
                  {isCurrent ? (
                    <span className="relative flex size-4 items-center justify-center">
                      <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary/40 motion-reduce:animate-none" />
                      <span className="relative inline-flex size-3.5 rounded-full border-2 border-background bg-primary" />
                    </span>
                  ) : (
                    <span className="size-3.5 rounded-full border-2 border-background bg-muted-foreground/60" />
                  )}
                </div>

                <Reveal delay={idx * 100}>
                  <div className="rounded-3xl border border-border bg-card p-6 sm:p-8 transition-colors hover:border-primary/30">
                    <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2 border-b border-border/60 pb-5">
                      <div>
                        <div className="flex items-center gap-2.5 flex-wrap">
                          <h3 className="text-xl font-bold tracking-tight text-foreground">{entry.role}</h3>
                          <span className="text-primary font-semibold text-base sm:text-lg">@ {entry.company}</span>
                          {entry.employmentType && (
                            <span className="text-[11px] font-mono text-muted-foreground bg-surface px-2.5 py-0.5 rounded-full border border-border">
                              {entry.employmentType}
                            </span>
                          )}
                        </div>
                        <p className="mt-1 font-mono text-xs text-muted-foreground">{entry.location}</p>
                      </div>

                      <span className="font-mono text-xs font-semibold text-primary bg-primary/10 px-3 py-1 rounded-full whitespace-nowrap self-start">
                        {entry.dates}
                      </span>
                    </div>

                    <p className="mt-5 text-sm leading-relaxed text-muted-foreground sm:text-base">
                      {entry.summary}
                    </p>

                    {/* Key Responsibilities */}
                    <div className="mt-6">
                      <h4 className="text-xs font-mono uppercase tracking-wider text-muted-foreground mb-3 font-semibold">
                        Core Responsibilities
                      </h4>
                      <ul className="grid gap-2.5 sm:grid-cols-2">
                        {entry.responsibilities.map((resp) => (
                          <li key={resp} className="flex items-start gap-2.5 text-xs sm:text-sm text-foreground/90 leading-relaxed">
                            <Check className="size-4 shrink-0 text-primary mt-0.5" aria-hidden="true" />
                            <span>{resp}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Compact Associated Products Pills (Replaces redundant full cards!) */}
                    {entry.projects.length > 0 && (
                      <div className="mt-6 pt-5 border-t border-border/60">
                        <div className="flex items-center justify-between gap-2 flex-wrap mb-3">
                          <h4 className="text-xs font-mono uppercase tracking-wider text-muted-foreground font-semibold">
                            Commercial Products Delivered
                          </h4>
                          <span className="text-[11px] font-mono text-muted-foreground">View details in Featured Work</span>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {entry.projects.map((p) => {
                            const slug = p.name.toLowerCase().replace(/[\s/]+/g, '-')
                            return (
                              <Link
                                key={p.name}
                                href={`/projects/${slug === 'dys-diyosa' ? 'dys-diyosa' : slug === 'mrcp-syndrome' ? 'mrcp-syndrome' : slug === 'u-track-lite' ? 'u-track-lite' : 'quick-invoices'}`}
                                className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-surface px-3 py-1.5 text-xs font-medium text-foreground transition-all hover:border-primary/40 hover:text-primary"
                              >
                                <span>{p.name}</span>
                                {p.status && (
                                  <span className="text-[10px] font-mono text-muted-foreground">
                                    • {p.status.split('·')[0].trim()}
                                  </span>
                                )}
                                <ArrowUpRight className="size-3 text-muted-foreground" aria-hidden="true" />
                              </Link>
                            )
                          })}
                        </div>
                      </div>
                    )}

                    {/* Capabilities Tags */}
                    <div className="mt-6 flex flex-wrap gap-1.5">
                      {entry.capabilities.map((cap) => (
                        <Tag key={cap} className="bg-surface text-[11px]">
                          {cap}
                        </Tag>
                      ))}
                    </div>
                  </div>
                </Reveal>
              </div>
            )
          })}
        </div>
      </Container>
    </section>
  )
}
