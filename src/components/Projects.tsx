import Link from 'next/link'
import { ArrowRight, ExternalLink, Smartphone } from 'lucide-react'
import { mobileProjects, type ProjectItem, getProjectGallery } from '@/data/projects'
import { cn } from '@/lib/utils'
import { Container, SectionHeading, Tag } from './portfolio/primitives'
import { Reveal } from './portfolio/reveal'
import { PhoneFrame } from './portfolio/screenshot-frames'

export function ProjectIcon({ name, className }: { name: string; className?: string }) {
  const letters = name
    .split(/[\s-]+/)
    .map((w) => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()
  return (
    <span
      aria-hidden="true"
      className={cn(
        'flex size-11 shrink-0 items-center justify-center rounded-xl border border-border bg-card text-sm font-semibold text-primary shadow-xs',
        className,
      )}
    >
      {letters}
    </span>
  )
}

function ProjectMeta({ project }: { project: ProjectItem }) {
  return (
    <div className="flex h-full flex-col">
      <div className="flex items-start gap-4">
        <ProjectIcon name={project.title} />
        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <h3 className="text-xl font-bold tracking-tight text-foreground">{project.title}</h3>
            {project.status && (
              <span className="text-[10px] font-mono text-muted-foreground uppercase tracking-wider bg-surface px-2.5 py-0.5 rounded-full border border-border">
                {project.status}
              </span>
            )}
          </div>
          <p className="mt-1 flex items-center gap-1.5 text-xs text-primary font-medium">
            <Smartphone className="size-3.5" aria-hidden="true" />
            {project.category}
          </p>
        </div>
      </div>

      <p className="mt-4 text-pretty text-sm leading-relaxed text-muted-foreground">{project.summary}</p>

      <div className="mt-4 rounded-xl border border-border bg-surface/50 p-3">
        <p className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground">My Contribution</p>
        <p className="mt-1 text-xs text-foreground font-medium leading-relaxed">{project.ownership}</p>
      </div>

      <div className="mt-4">
        <p className="text-[10px] uppercase tracking-wider text-muted-foreground mb-2 font-mono">Core Stack</p>
        <ul className="flex flex-wrap gap-1.5" aria-label={`${project.title} technologies`}>
          {project.technologies.slice(0, 6).map((t) => (
            <li key={t}>
              <Tag className="bg-surface text-[11px]">{t}</Tag>
            </li>
          ))}
        </ul>
      </div>

      {/* Action buttons: Read Case Study + Direct Store/Demo Links */}
      <div className="mt-auto pt-6 flex flex-wrap items-center gap-2.5">
        {project.caseStudyPath && (
          <Link
            href={project.caseStudyPath}
            className="group/cta inline-flex h-9 items-center justify-center gap-2 rounded-full bg-primary px-4 text-xs font-semibold text-primary-foreground shadow-sm transition-all hover:bg-primary/90"
          >
            Read Case Study
            <ArrowRight className="size-3.5 transition-transform group-hover/cta:translate-x-0.5" aria-hidden="true" />
            <span className="sr-only">: {project.title}</span>
          </Link>
        )}

        {project.links?.playStore && (
          <a
            href={project.links.playStore}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${project.title} on Google Play (opens in new tab)`}
            className="inline-flex h-9 items-center justify-center gap-1.5 rounded-full border border-border bg-card px-3.5 text-xs font-medium text-foreground transition-colors hover:border-primary/40 hover:text-primary"
          >
            Google Play
            <ExternalLink className="size-3" aria-hidden="true" />
          </a>
        )}

        {project.links?.appStore && (
          <a
            href={project.links.appStore}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${project.title} on Apple App Store (opens in new tab)`}
            className="inline-flex h-9 items-center justify-center gap-1.5 rounded-full border border-border bg-card px-3.5 text-xs font-medium text-foreground transition-colors hover:border-primary/40 hover:text-primary"
          >
            App Store
            <ExternalLink className="size-3" aria-hidden="true" />
          </a>
        )}

        {project.links?.demo && (
          <a
            href={project.links.demo}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${project.title} Web Platform (opens in new tab)`}
            className="inline-flex h-9 items-center justify-center gap-1.5 rounded-full border border-border bg-card px-3.5 text-xs font-medium text-foreground transition-colors hover:border-primary/40 hover:text-primary"
          >
            Live Web
            <ExternalLink className="size-3" aria-hidden="true" />
          </a>
        )}
      </div>
    </div>
  )
}

function PhoneGallery({ project, count }: { project: ProjectItem; count: number }) {
  const screenshots = getProjectGallery(project)
  return (
    <div className="relative h-full w-full min-h-[380px] flex flex-col items-center justify-center overflow-hidden rounded-2xl border border-border bg-surface/50">
      <div aria-hidden="true" className="bg-grid absolute inset-0 opacity-25" />
      <ul
        className="relative w-full flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 py-8 [scrollbar-width:none] sm:justify-center sm:overflow-visible sm:px-6 sm:py-10 [&::-webkit-scrollbar]:hidden"
        aria-label={`${project.title} interface screenshots`}
      >
        {Array.from({ length: count }).map((_, i) => (
          <li
            key={i}
            className={cn(
              'w-[58%] shrink-0 snap-center transition-transform duration-500 sm:w-[30%] sm:max-w-[200px]',
              count === 3 && i === 1 && 'sm:-translate-y-4 group-hover:sm:-translate-y-5',
              count === 3 && i !== 1 && 'group-hover:sm:-translate-y-1',
              count === 2 && 'sm:w-[42%] group-hover:sm:-translate-y-1.5',
            )}
          >
            <PhoneFrame
              src={screenshots[i]?.path}
              alt={screenshots[i]?.alt || `${project.title} mobile screen ${i + 1}`}
              label={`Screen ${i + 1}`}
            />
          </li>
        ))}
      </ul>
    </div>
  )
}

function FeaturedMobileWide({ project }: { project: ProjectItem }) {
  return (
    <article className="group grid gap-6 rounded-3xl border border-border bg-card p-4 transition-all duration-300 hover:border-primary/40 hover:shadow-xl sm:p-6 lg:grid-cols-[0.85fr_1.15fr] lg:gap-10 lg:p-8">
      <div className="order-2 px-1 pb-2 lg:order-1 lg:px-0 lg:pb-0">
        <ProjectMeta project={project} />
      </div>
      <div className="order-1 lg:order-2 h-full">
        <PhoneGallery project={project} count={3} />
      </div>
    </article>
  )
}

function FeaturedMobileCompact({ project }: { project: ProjectItem }) {
  return (
    <article className="group flex h-full flex-col gap-6 rounded-3xl border border-border bg-card p-4 transition-all duration-300 hover:border-primary/40 hover:shadow-xl sm:p-6">
      <PhoneGallery project={project} count={2} />
      <div className="flex-1 px-1 pb-2">
        <ProjectMeta project={project} />
      </div>
    </article>
  )
}

export default function Projects() {
  const [mrcp, utrack, kaims, dys, invoices] = mobileProjects

  return (
    <section id="projects" aria-labelledby="projects-title" className="border-t border-border bg-background py-16 sm:py-24">
      <Container>
        <SectionHeading
          id="projects-title"
          eyebrow="Featured Mobile Work"
          title="Production Flutter Applications"
          description="Commercial Android and iOS applications built with Flutter, BLoC architecture, payment gateways, live telemetry, and app store delivery."
          action={
            <div className="flex items-center gap-2 text-xs font-semibold text-primary bg-primary/10 px-3.5 py-1.5 rounded-full border border-primary/20">
              <Smartphone className="size-3.5" aria-hidden="true" />
              <span>5 Production Mobile Apps</span>
            </div>
          }
        />

        <div className="mt-12 flex flex-col gap-8 lg:gap-10">
          {/* Flagship 1: MRCP Syndrome (Wide Card) */}
          {mrcp && (
            <Reveal>
              <FeaturedMobileWide project={mrcp} />
            </Reveal>
          )}

          {/* Mobile Apps 2 & 3: U-Track Lite & KAIMS (2-Column Grid) */}
          <div className="grid gap-8 md:grid-cols-2 lg:gap-10">
            {utrack && (
              <Reveal className="h-full">
                <FeaturedMobileCompact project={utrack} />
              </Reveal>
            )}
            {kaims && (
              <Reveal delay={100} className="h-full">
                <FeaturedMobileCompact project={kaims} />
              </Reveal>
            )}
          </div>

          {/* Mobile Apps 4 & 5: DYS / Diyosa & Quick Invoices (2-Column Grid) */}
          <div className="grid gap-8 md:grid-cols-2 lg:gap-10">
            {dys && (
              <Reveal className="h-full">
                <FeaturedMobileCompact project={dys} />
              </Reveal>
            )}
            {invoices && (
              <Reveal delay={100} className="h-full">
                <FeaturedMobileCompact project={invoices} />
              </Reveal>
            )}
          </div>
        </div>
      </Container>
    </section>
  )
}
