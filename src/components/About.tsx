import { CheckCircle2, Layers, Server, Smartphone, Rocket } from 'lucide-react'
import { Container, SectionHeading } from './portfolio/primitives'
import { Reveal } from './portfolio/reveal'

const pillars = [
  {
    icon: Smartphone,
    title: "Production Mobile Delivery",
    detail:
      "Specializing in Flutter and Dart to engineer fluid, cross-platform Android and iOS applications with native performance and responsive layouts.",
  },
  {
    icon: Layers,
    title: "Scalable Architecture",
    detail:
      "Implementing Clean Architecture, BLoC/Cubit, and repository patterns to keep production codebases modular, testable, and maintainable.",
  },
  {
    icon: Server,
    title: "API & Backend Integration",
    detail:
      "Hands-on experience building supporting mobile APIs with Node.js, Express, MongoDB, and PHP, bridging client requirements with backend contracts.",
  },
  {
    icon: Rocket,
    title: "Payments, Media & Stores",
    detail:
      "End-to-end execution across in-app purchases (StoreKit, Play Billing, Stripe, Square), protected HLS video delivery, and store release compliance.",
  },
]

export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="border-t border-border bg-surface/50 py-16 sm:py-24">
      <Container>
        <SectionHeading
          id="about-title"
          eyebrow="About Me"
          title="Engineering mobile products from concept to store release"
          description="A production-focused approach to cross-platform mobile engineering, combining architectural discipline with practical full-lifecycle delivery."
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:items-center">
          {/* Narrative Column */}
          <div className="lg:col-span-5 flex flex-col gap-5 text-sm leading-relaxed text-muted-foreground sm:text-base">
            <p className="font-medium text-foreground">
              I am a Flutter Developer and Mobile Software Engineer based in Multan, Pakistan, with 3 years of professional IT experience building and shipping connected applications.
            </p>
            <p>
              My work centers on solving complex mobile engineering challenges: handling live GPS telemetry in low-connectivity conditions, complying with Apple and Google in-app purchase regulations, and migrating streaming video workflows to cost-effective infrastructure.
            </p>
            <p>
              Having engineered both the mobile client and custom Node.js/PHP backend APIs, I collaborate seamlessly with cross-functional teams, product managers, and backend engineers to turn requirements into polished software.
            </p>

            <div className="pt-2 flex items-center gap-2 text-xs font-mono text-primary">
              <CheckCircle2 className="size-4" aria-hidden="true" />
              <span>Available for International Remote & Pakistani Opportunities</span>
            </div>
          </div>

          {/* Pillars Column */}
          <div className="lg:col-span-7">
            <div className="grid gap-4 sm:grid-cols-2">
              {pillars.map((pillar, i) => (
                <Reveal key={pillar.title} delay={i * 80}>
                  <div className="flex h-full flex-col rounded-2xl border border-border bg-card p-5 transition-colors hover:border-primary/30">
                    <div className="mb-4 flex size-10 items-center justify-center rounded-xl bg-accent text-primary">
                      <pillar.icon className="size-5" aria-hidden="true" />
                    </div>
                    <h3 className="font-semibold text-foreground text-sm">{pillar.title}</h3>
                    <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{pillar.detail}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
