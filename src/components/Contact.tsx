"use client";

import { useState } from 'react'
import { ArrowUpRight, Check, Copy, Download, FileText, Mail } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from './portfolio/brand-icons'
import { Container, Eyebrow, LinkButton } from './portfolio/primitives'
import { Reveal } from './portfolio/reveal'
import { profile } from '@/data/contact'
import { trackEvent } from '@/lib/analytics'

export default function Contact() {
  const [copied, setCopied] = useState(false)
  const [copyFailed, setCopyFailed] = useState(false)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setCopyFailed(false)
      trackEvent('email_click', { location: 'contact_clipboard' })
      setTimeout(() => setCopied(false), 2500)
    } catch {
      setCopyFailed(true)
      setTimeout(() => setCopyFailed(false), 2500)
    }
  }

  const channels = [
    {
      icon: Mail,
      label: 'Direct Email',
      value: profile.email,
      href: `mailto:${profile.email}`,
      action: (
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault()
            copyEmail()
          }}
          className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface px-2.5 py-1 text-xs font-mono text-foreground transition-all hover:border-primary/40 hover:text-primary"
          aria-label="Copy email address to clipboard"
        >
          {copied ? (
            <>
              <Check className="size-3 text-emerald-400" aria-hidden="true" />
              <span className="text-emerald-400 font-medium">Copied!</span>
            </>
          ) : copyFailed ? (
            <span className="text-destructive font-medium">Failed</span>
          ) : (
            <>
              <Copy className="size-3 text-muted-foreground" aria-hidden="true" />
              <span>Copy</span>
            </>
          )}
        </button>
      ),
    },
    {
      icon: LinkedinIcon,
      label: 'LinkedIn',
      value: profile.linkedinHandle,
      href: profile.linkedin,
    },
    {
      icon: GithubIcon,
      label: 'GitHub',
      value: profile.githubHandle,
      href: profile.github,
    },
    {
      icon: FileText,
      label: 'Curriculum Vitae',
      value: 'Download PDF',
      href: profile.resume,
      download: 'Muhammad_Ahmad_Resume.pdf',
    },
  ]

  return (
    <section id="contact" aria-labelledby="contact-title" className="py-16 sm:py-24 border-t border-border bg-surface/30">
      <span className="sr-only" aria-live="polite">
        {copied
          ? "Email address copied to clipboard"
          : copyFailed
            ? "Could not copy the email address"
            : ""}
      </span>
      <Container>
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-border bg-card p-6 sm:p-10 lg:p-14">
            <div
              aria-hidden="true"
              className="bg-grid pointer-events-none absolute inset-0 opacity-25"
            />
            <div className="relative grid gap-10 lg:grid-cols-[1fr_1fr] lg:gap-16">
              <div className="flex flex-col">
                <Eyebrow>Get In Touch</Eyebrow>
                <h2 id="contact-title" className="mt-4 text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                  Let&apos;s Build Mobile Products Together
                </h2>

                <p className="mt-4 max-w-md text-pretty text-sm leading-relaxed text-muted-foreground sm:text-base">
                  {profile.availability}
                </p>

                <div className="mt-3 flex items-center gap-2 font-mono text-xs text-muted-foreground">
                  <span className="size-2 rounded-full bg-emerald-500 shrink-0" aria-hidden="true" />
                  <span>Based in {profile.location}</span>
                </div>

                <div className="mt-8 flex flex-col gap-3 sm:flex-row lg:mt-auto lg:pt-10">
                  <LinkButton
                    href={`mailto:${profile.email}`}
                    onClick={() => trackEvent('email_click', { location: 'contact_cta' })}
                  >
                    Send Email
                    <ArrowUpRight aria-hidden="true" />
                  </LinkButton>

                  <LinkButton
                    href={profile.resume}
                    variant="outline"
                    download="Muhammad_Ahmad_Resume.pdf"
                    onClick={() => trackEvent('resume_download', { mode: 'download', location: 'contact' })}
                  >
                    Download CV
                    <Download aria-hidden="true" />
                  </LinkButton>
                </div>
              </div>

              <ul className="divide-y divide-border rounded-2xl border border-border bg-background/80 self-center w-full">
                {channels.map((c) => (
                  <li key={c.label}>
                    <div className="flex items-center justify-between gap-4 p-4 transition-colors hover:bg-surface/50 sm:p-5">
                      <a
                        href={c.href}
                        target={c.href.startsWith('http') ? '_blank' : undefined}
                        rel={c.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                        download={c.download}
                        className="flex items-center gap-4 min-w-0 flex-1 group"
                      >
                        <span className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-border bg-card text-primary group-hover:border-primary/40">
                          <c.icon className="size-4" />
                        </span>
                        <div className="min-w-0 flex-1">
                          <span className="block text-xs text-muted-foreground">{c.label}</span>
                          <span className="block truncate text-sm font-semibold text-foreground group-hover:text-primary transition-colors">
                            {c.value}
                          </span>
                        </div>
                        {!c.action && (
                          <ArrowUpRight
                            className="size-4 shrink-0 text-muted-foreground transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary"
                            aria-hidden="true"
                          />
                        )}
                      </a>
                      {c.action && <div>{c.action}</div>}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
