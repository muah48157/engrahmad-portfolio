import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, ArrowRight, ExternalLink, Smartphone, Monitor } from 'lucide-react'
import { projects, isMobileProject, getProjectGallery } from '@/data/projects'
import { profile } from '@/data/contact'
import { Container, Tag } from '@/components/portfolio/primitives'
import { ProjectIcon } from '@/components/Projects'
import { DesktopFrame, PhoneFrame } from '@/components/portfolio/screenshot-frames'

export function generateStaticParams() {
  return projects.filter((p) => p.caseStudy).map((p) => ({ id: p.id }))
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params
  const project = projects.find((p) => p.id === id)

  if (!project) {
    return {
      title: `Project Not Found | ${profile.name}`,
    };
  }

  const siteUrl = profile.portfolio;
  const pageTitle = `${project.title} — Case Study | ${profile.name}`;
  const pageDescription = `${project.title}: ${project.summary}`;
  const ogImage = project.image ? `${siteUrl}${project.image}` : `${siteUrl}/og-image.jpg`;

  return {
    title: pageTitle,
    description: pageDescription,
    alternates: {
      canonical: `${siteUrl}/projects/${project.id}`,
    },
    openGraph: {
      title: pageTitle,
      description: pageDescription,
      url: `${siteUrl}/projects/${project.id}`,
      siteName: profile.name,
      type: "article",
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: `${project.title} Case Study Preview`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: pageTitle,
      description: pageDescription,
      images: [ogImage],
    },
  };
}

const sections = [
  { key: 'challenge', label: 'The Challenge & Requirements' },
  { key: 'architecture', label: 'Technical Architecture & State Patterns' },
  { key: 'backendBoundary', label: 'Backend Contracts & API Integrations' },
  { key: 'performance', label: 'Performance, Caching & Optimizations' },
  { key: 'outcomes', label: 'Verified Production Outcomes' },
] as const

export default async function CaseStudyPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const caseStudyProjects = projects.filter((p) => p.caseStudy)
  const index = caseStudyProjects.findIndex((p) => p.id === id)
  if (index === -1) notFound()
  const project = caseStudyProjects[index]
  const next = caseStudyProjects[(index + 1) % caseStudyProjects.length]

  if (!project.caseStudy) notFound()

  const screenshots = getProjectGallery(project)
  const isDesktop = !isMobileProject(project)

  const appCategory =
    project.category.includes("Medical") || project.category.includes("Clinical")
      ? "MedicalApplication"
      : project.category.includes("EdTech") || project.category.includes("University")
        ? "EducationalApplication"
        : "BusinessApplication";

  const downloadUrls: string[] = [];
  if (project.links?.playStore) downloadUrls.push(project.links.playStore);
  if (project.links?.appStore) downloadUrls.push(project.links.appStore);

  const softwareSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: project.title,
    description: project.summary,
    applicationCategory: appCategory,
    operatingSystem: isDesktop ? "Desktop" : "Mobile",
    author: {
      "@type": "Person",
      name: profile.name,
      url: profile.portfolio,
    },
    ...(downloadUrls.length > 0 ? { downloadUrl: downloadUrls } : {}),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema) }}
      />
      <main id="main-content" className="pb-20 sm:pb-28">
        <Container className="pt-10 sm:pt-14">
          <Link href="/#projects" className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-muted-foreground transition-colors hover:text-primary">
            <ArrowLeft className="size-4" aria-hidden="true" />
            Back to all projects
          </Link>

          <div className="mt-8 flex flex-col md:flex-row md:items-start gap-5">
            <ProjectIcon name={project.title} className="size-16 text-lg hidden md:flex shrink-0" />
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2 flex-wrap mb-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-3 py-1 text-xs font-mono text-muted-foreground">
                  {isDesktop ? <Monitor className="size-3.5 text-primary" /> : <Smartphone className="size-3.5 text-primary" />}
                  {project.category}
                </span>
                {project.status && (
                  <span className="text-xs font-mono text-primary bg-primary/10 px-3 py-1 rounded-full border border-primary/20">
                    {project.status}
                  </span>
                )}
              </div>
              <h1 className="text-balance text-3xl font-bold tracking-tight sm:text-5xl">{project.title}</h1>
              <p className="mt-4 max-w-3xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">{project.summary}</p>
            </div>
          </div>

          {/* Live Application Store Badges */}
          {(project.links?.playStore || project.links?.appStore || project.links?.demo) && (
            <div className="mt-6 flex flex-wrap items-center gap-3">
              {project.links.playStore && (
                <a
                  href={project.links.playStore}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center justify-center gap-2 rounded-full bg-primary px-5 text-xs font-semibold text-primary-foreground shadow-sm transition-all hover:bg-primary/90"
                >
                  View on Google Play
                  <ExternalLink className="size-3.5" aria-hidden="true" />
                </a>
              )}
              {project.links.appStore && (
                <a
                  href={project.links.appStore}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center justify-center gap-2 rounded-full border border-border bg-card px-5 text-xs font-semibold text-foreground transition-all hover:border-primary/40 hover:text-primary"
                >
                  View on App Store
                  <ExternalLink className="size-3.5" aria-hidden="true" />
                </a>
              )}
              {project.links.demo && (
                <a
                  href={project.links.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center justify-center gap-2 rounded-full border border-border bg-card px-5 text-xs font-semibold text-foreground transition-all hover:border-primary/40 hover:text-primary"
                >
                  Live Web Platform
                  <ExternalLink className="size-3.5" aria-hidden="true" />
                </a>
              )}
            </div>
          )}

          {/* Project Details Grid */}
          <dl className="mt-8 grid grid-cols-1 gap-4 border-y border-border py-6 sm:grid-cols-3">
            <div>
              <dt className="text-xs font-mono uppercase tracking-wider text-muted-foreground">My Role & Contribution</dt>
              <dd className="mt-1 text-sm font-medium leading-relaxed text-foreground">{project.ownership}</dd>
            </div>
            <div>
              <dt className="text-xs font-mono uppercase tracking-wider text-muted-foreground">Platform Target</dt>
              <dd className="mt-1 text-sm font-medium capitalize text-foreground">{project.platform || 'Cross-Platform Mobile'}</dd>
            </div>
            <div>
              <dt className="text-xs font-mono uppercase tracking-wider text-muted-foreground">Technology Stack</dt>
              <dd className="mt-2 flex flex-wrap gap-1.5">
                {project.technologies.map((t) => (
                  <Tag key={t} className="text-[11px] bg-surface">{t}</Tag>
                ))}
              </dd>
            </div>
          </dl>

          {/* Actual Application Visual Frames */}
          <div className="mt-10 rounded-3xl border border-border bg-surface/60 p-4 sm:p-8">
            {isDesktop ? (
              <DesktopFrame src={screenshots[0]?.path} alt={screenshots[0]?.alt ?? `${project.title} desktop workspace`} title={project.title} eager />
            ) : (
              <ul className="flex snap-x snap-mandatory gap-4 overflow-x-auto [scrollbar-width:none] sm:grid sm:grid-cols-4 sm:overflow-visible">
                {Array.from({ length: Math.min(4, screenshots.length) }).map((_, i) => (
                  <li key={i} className="w-[60%] shrink-0 snap-center sm:w-auto">
                    <PhoneFrame src={screenshots[i]?.path} alt={screenshots[i]?.alt ?? `${project.title} screen ${i + 1}`} label={`Screen ${i + 1}`} eager={i === 0} />
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Technical Case Study Content Breakdown */}
          <div className="mt-14 grid gap-10 lg:grid-cols-[16rem_1fr]">
            <nav aria-label="Case study navigation" className="hidden lg:block">
              <ol className="sticky top-24 space-y-2 text-sm">
                {sections.map((s, i) => (
                  <li key={s.key}>
                    <a href={`#${s.key}`} className="flex gap-3 text-muted-foreground transition-colors hover:text-primary">
                      <span className="font-mono text-xs">0{i + 1}</span>
                      <span className="max-w-[200px] leading-tight font-medium">{s.label}</span>
                    </a>
                  </li>
                ))}
              </ol>
            </nav>

            <div className="space-y-10">
              {sections.map((s, i) => {
                const content = project.caseStudy![s.key];
                return (
                  <section key={s.key} id={s.key} aria-labelledby={`${s.key}-h`} className="border-t border-border pt-6">
                    <p className="font-mono text-xs text-primary font-semibold">0{i + 1}</p>
                    <h2 id={`${s.key}-h`} className="mt-2 text-2xl font-bold tracking-tight text-foreground">{s.label}</h2>

                    {Array.isArray(content) ? (
                      <ul className="mt-4 space-y-3 pl-4 list-disc text-muted-foreground marker:text-primary">
                        {content.map((point) => (
                          <li key={point} className="pl-1 text-pretty text-sm sm:text-base leading-relaxed text-foreground/90">
                            {point}
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="mt-3 max-w-2xl text-pretty text-sm sm:text-base leading-relaxed text-muted-foreground">{content}</p>
                    )}
                  </section>
                );
              })}

              {/* Highlight Box */}
              <section aria-labelledby="highlight-h" className="rounded-2xl border border-primary/20 bg-primary/5 p-6">
                <h2 id="highlight-h" className="text-xs font-mono font-semibold uppercase tracking-wider text-primary">Key Engineering Highlights</h2>
                <ul className="mt-3 space-y-2">
                   {project.highlights.map((h) => (
                      <li key={h} className="text-pretty text-sm leading-relaxed text-foreground flex gap-3">
                         <span className="text-primary mt-0.5 text-base leading-none">•</span>
                         <span>{h}</span>
                      </li>
                   ))}
                </ul>
              </section>
            </div>
          </div>

          {/* Next Project Footer Link */}
          <Link
            href={`/projects/${next.id}`}
            className="group mt-16 flex items-center justify-between rounded-3xl border border-border bg-card p-6 transition-all hover:border-primary/40 hover:shadow-md"
          >
            <div>
              <span className="block text-xs uppercase tracking-wider text-muted-foreground font-mono">Next project</span>
              <span className="mt-1 block text-xl font-bold text-foreground group-hover:text-primary transition-colors">{next.title}</span>
            </div>
            <ArrowRight className="size-5 text-primary transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </Link>
        </Container>
      </main>
    </>
  )
}
