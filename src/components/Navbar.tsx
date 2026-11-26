"use client";

import { useEffect, useState, useRef } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { ArrowUpRight, Menu, X, Download } from "lucide-react";
import ThemeToggle from "@/components/ThemeToggle";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/utils";
import { Container } from "@/components/portfolio/primitives";
import { profile } from "@/data/contact";

const navItems = [
  { label: "Projects", href: "/#projects", id: "projects" },
  { label: "About", href: "/#about", id: "about" },
  { label: "Experience", href: "/#experience", id: "experience" },
  { label: "Skills", href: "/#skills", id: "skills" },
  { label: "Credentials", href: "/#education", id: "education" },
  { label: "Contact", href: "/#contact", id: "contact" },
];

export function Monogram({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "flex size-8 items-center justify-center rounded-lg bg-primary text-[13px] font-semibold tracking-tight text-primary-foreground",
        className,
      )}
    >
      {profile.initials}
    </span>
  );
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 8);

      const sectionIds = ["projects", "about", "experience", "skills", "additional-projects", "education", "contact"];
      const scrollPos = window.scrollY + 160;

      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionIds[i]);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(sectionIds[i] === "additional-projects" ? "projects" : sectionIds[i]);
          return;
        }
      }
      if (window.scrollY < 200) {
        setActiveSection("");
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!open) return;

    const previousBodyOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusableElements = Array.from(
      mobileMenuRef.current?.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled])',
      ) ?? [],
    );
    focusableElements[0]?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        menuButtonRef.current?.focus();
        return;
      }

      if (event.key !== "Tab" || focusableElements.length === 0) return;

      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];

      if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault();
        lastElement.focus();
      } else if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault();
        firstElement.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousBodyOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  const closeMenu = () => setOpen(false);
  const closeMenuAndRestoreFocus = () => {
    setOpen(false);
    window.requestAnimationFrame(() => menuButtonRef.current?.focus());
  };

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 w-full border-b transition-colors duration-300",
          scrolled || open
            ? "border-border bg-background/90 backdrop-blur-md"
            : "border-transparent bg-background/0",
        )}
      >
      <Container className="flex h-16 items-center justify-between gap-6">
        <Link
          href="/#main-content"
          className="flex items-center gap-2.5 rounded-md outline-none focus-visible:ring-2 focus-visible:ring-primary"
          onClick={closeMenu}
          tabIndex={open ? -1 : undefined}
        >
          <Monogram />
          <span className="text-sm font-bold tracking-tight text-foreground">
            {profile.name}
          </span>
        </Link>

        {/* Desktop Navigation with Active Section Indicator */}
        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={cn(
                      "rounded-full px-3.5 py-1.5 text-xs font-medium transition-all",
                      isActive
                        ? "bg-primary/10 text-primary font-semibold border border-primary/25 shadow-xs"
                        : "text-muted-foreground hover:bg-surface hover:text-foreground"
                    )}
                    aria-current={isActive ? "page" : undefined}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2.5">
          <ThemeToggle />

          <Link
            href="/#contact"
            className="hidden h-9 items-center rounded-full bg-primary px-4 text-xs font-semibold text-primary-foreground transition-all hover:bg-primary/90 sm:inline-flex"
            onClick={() => trackEvent("email_click", { location: "navbar_cta" })}
          >
            Let&apos;s Talk
          </Link>

          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => {
              if (open) closeMenuAndRestoreFocus();
              else setOpen(true);
            }}
            aria-expanded={open}
            aria-controls="mobile-nav"
            className="flex size-10 items-center justify-center rounded-full border border-border bg-card text-foreground transition-colors hover:bg-surface lg:hidden"
          >
            {open ? (
              <X className="size-4" aria-hidden="true" />
            ) : (
              <Menu className="size-4" aria-hidden="true" />
            )}
            <span className="sr-only">
              {open ? "Close menu" : "Open menu"}
            </span>
          </button>
        </div>
      </Container>

      </header>

      {open && createPortal(
        <div className="fixed inset-x-0 top-16 bottom-0 z-40 w-screen lg:hidden">
          <div
            aria-hidden="true"
            data-mobile-nav-backdrop
            className="absolute inset-0 bg-foreground/20 backdrop-blur-sm"
            onClick={closeMenuAndRestoreFocus}
          />
          <div
            id="mobile-nav"
            ref={mobileMenuRef}
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            className="absolute inset-y-0 right-0 left-4 overflow-y-auto border-l border-t border-border bg-background shadow-2xl sm:left-auto sm:w-[28rem]"
          >
          <Container className="flex h-full flex-col py-6">
            <nav aria-label="Mobile">
              <ul className="flex flex-col">
                {navItems.map((item, i) => (
                  <li key={item.href} className="border-b border-border">
                    <Link
                      href={item.href}
                      onClick={closeMenu}
                      className={cn(
                        "flex items-center justify-between py-4 text-base font-medium transition-colors",
                        activeSection === item.id ? "text-primary font-semibold" : "text-foreground hover:text-primary"
                      )}
                    >
                      <span>{item.label}</span>
                      <span className="font-mono text-xs text-muted-foreground">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="mt-auto pt-8 flex flex-col gap-3">
              <Link
                href="/#contact"
                onClick={() => {
                  closeMenu();
                  trackEvent("email_click", { location: "navbar_mobile_cta" });
                }}
                className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-primary text-sm font-semibold text-primary-foreground"
              >
                Let&apos;s Talk
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </Link>

              <a
                href={profile.resume}
                download="Muhammad_Ahmad_Resume.pdf"
                onClick={() => {
                  closeMenu();
                  trackEvent("resume_download", {
                    mode: "download",
                    location: "navbar_mobile",
                  });
                }}
                className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-border bg-card text-sm font-medium text-foreground"
                aria-label="Download Muhammad Ahmad's Resume (PDF)"
              >
                Download Resume
                <Download className="size-4" aria-hidden="true" />
              </a>
            </div>
          </Container>
          </div>
        </div>,
        document.body,
      )}
    </>
  );
}
