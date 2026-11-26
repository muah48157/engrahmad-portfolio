import Link from 'next/link'
import { ArrowRight, Monitor } from 'lucide-react'
import { additionalEngineeringProjects, getProjectGallery } from '@/data/projects'
import { Container, SectionHeading, Tag } from './portfolio/primitives'
import { Reveal } from './portfolio/reveal'
import { DesktopFrame } from './portfolio/screenshot-frames'
import { ProjectIcon } from './Projects'

export default function AdditionalProjects() {
  const desktopProject = additionalEngineeringProjects[0]
  if (!desktopProject) return null

  const screenshots = getProjectGallery(desktopProject)

  return (
    <section id="additional-projects" aria-labelledby="additional-projects-title" className="border-t border-border bg-surface py-16 sm:py-24">
      <Container>
        <SectionHeading
          id="additional-projects-title"
          eyebrow="Additional Engineering"
          title="Desktop & Systems Projects"
          description="Specialized systems software outside my core mobile focus, demonstrating cross-language architecture and local AI pipelines."
        />

        <div className="mt-10">
          <Reveal>
            <article className="group grid gap-6 rounded-3xl border border-border bg-card p-4 transition-all duration-300 hover:border-primary/40 hover:shadow-xl sm:p-6 lg:grid-cols-[1.25fr_0.75fr] lg:gap-10 lg:p-8">
              <div className="flex items-center justify-center rounded-2xl border border-border bg-surface/60 p-4 sm:p-8 min-h-[340px] relative overflow-hidden">
                <div aria-hidden="true" className="bg-grid absolute inset-0 opacity-25" />
                <DesktopFrame
                  src={screenshots[0]?.path}
                  alt={screenshots[0]?.alt || `${desktopProject.title} desktop application workspace`}
                  title={desktopProject.title}
                  className="relative transition-transform duration-500 group-hover:-translate-y-1 z-10"
                />
              </div>

              <div className="flex flex-col justify-between px-1 pb-2 lg:px-0 lg:pb-0">
                <div>
                  <div className="flex items-start gap-4">
                    <ProjectIcon name={desktopProject.title} />
                    <div className="min-w-0">
                      <div className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-2.5 py-0.5 text-[10px] font-mono text-muted-foreground uppercase tracking-wider mb-2">
                        <Monitor className="size-3 text-primary" aria-hidden="true" />
                        Windows Desktop App
                      </div>
                      <h3 className="text-xl font-bold tracking-tight text-foreground">{desktopProject.title}</h3>
                      <p className="mt-0.5 text-xs text-muted-foreground">{desktopProject.category}</p>
                    </div>
                  </div>

                  <p className="mt-4 text-pretty text-sm leading-relaxed text-muted-foreground">
                    {desktopProject.summary}
                  </p>

                  <div className="mt-4 rounded-xl border border-border bg-surface/60 p-3">
                    <p className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground">Engineering Scope</p>
                    <p className="mt-1 text-xs text-foreground font-medium leading-relaxed">{desktopProject.ownership}</p>
                  </div>

                  <div className="mt-5">
                    <p className="text-[10px] uppercase tracking-wider text-muted-foreground mb-2 font-mono">Implementation Stack</p>
                    <ul className="flex flex-wrap gap-1.5" aria-label="Technologies used">
                      {desktopProject.technologies.map((t) => (
                        <li key={t}>
                          <Tag className="bg-surface text-[11px]">{t}</Tag>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {desktopProject.caseStudyPath && (
                  <div className="mt-8 pt-4 border-t border-border flex items-center justify-between">
                    <Link
                      href={desktopProject.caseStudyPath}
                      className="inline-flex h-9 items-center justify-center gap-2 rounded-full bg-primary px-5 text-xs font-semibold text-primary-foreground shadow-sm transition-all hover:bg-primary/90"
                    >
                      Read Case Study
                      <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                    </Link>
                    <span className="font-mono text-xs text-muted-foreground">{desktopProject.status}</span>
                  </div>
                )}
              </div>
            </article>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}
