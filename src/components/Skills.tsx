import { Cpu, CreditCard, Database, Layers, MapPin, Rocket, Server, Smartphone } from 'lucide-react'
import { skillGroups } from '@/data/skills'
import { cn } from '@/lib/utils'
import { Container, SectionHeading } from './portfolio/primitives'
import { Reveal } from './portfolio/reveal'

const icons: Record<string, React.ElementType> = {
  'core-mobile': Smartphone,
  'architecture-state': Layers,
  'apis-backend': Server,
  'cloud-persistence': Database,
  'mobile-payments': CreditCard,
  'maps-media': MapPin,
  'deployment-tools': Rocket,
  'additional-engineering': Cpu,
}

// Visual priority given to the 4 core pillars per requirements
const priorityGroupIds = new Set(['core-mobile', 'architecture-state', 'apis-backend', 'mobile-payments'])

export default function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="border-t border-border bg-surface/40 py-16 sm:py-24">
      <Container>
        <SectionHeading
          id="skills-title"
          eyebrow="Technical Capabilities"
          title="Skills & Production Tooling"
          description="Organized by operational product domain — with primary focus on mobile engineering, scalable architecture, backend APIs, and in-app payment systems."
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {skillGroups.map((group, i) => {
            const Icon = icons[group.id] || Smartphone
            const isPriority = priorityGroupIds.has(group.id)

            return (
              <Reveal
                key={group.id}
                delay={(i % 4) * 60}
                className="h-full"
              >
                <div
                  className={cn(
                    'group flex h-full flex-col rounded-3xl border p-6 transition-all duration-300 hover:shadow-lg',
                    isPriority
                      ? 'border-primary/40 bg-card shadow-sm hover:border-primary'
                      : 'border-border bg-card/80 hover:border-border hover:bg-card'
                  )}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={cn(
                        'flex size-10 items-center justify-center rounded-xl transition-transform duration-300 group-hover:-translate-y-0.5',
                        isPriority
                          ? 'bg-primary/10 text-primary border border-primary/20'
                          : 'bg-surface text-muted-foreground border border-border'
                      )}
                    >
                      <Icon className="size-[18px]" aria-hidden="true" />
                    </span>

                    {isPriority ? (
                      <span className="font-mono text-[10px] font-semibold text-primary uppercase tracking-wider bg-primary/10 px-2 py-0.5 rounded-full">
                        Core Focus
                      </span>
                    ) : (
                      <span className="font-mono text-[11px] text-muted-foreground">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                    )}
                  </div>

                  <h3 className="mt-5 text-sm font-bold tracking-tight text-foreground">
                    {group.title}
                  </h3>

                  <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground min-h-[2.5rem]">
                    {group.description}
                  </p>

                  <ul className="mt-4 flex flex-col gap-1.5 border-t border-border/60 pt-3">
                    {group.skills.map((s) => (
                      <li
                        key={s.name}
                        className={cn(
                          'text-xs flex items-center gap-2',
                          s.featured ? 'text-foreground font-semibold' : 'text-muted-foreground'
                        )}
                      >
                        <span
                          className={cn(
                            'size-1.5 rounded-full shrink-0',
                            s.featured ? 'bg-primary' : 'bg-muted-foreground/30'
                          )}
                        />
                        <span>{s.name}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            )
          })}
        </div>
      </Container>
    </section>
  )
}
