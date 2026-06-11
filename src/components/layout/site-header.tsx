"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { mainNav, siteConfig } from "@/lib/site";
import { buttonVariants } from "@/components/ui/button";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { cn } from "@/lib/utils";

function BrandMark({ compact = false }: { compact?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-2.5" aria-label={`${siteConfig.name} — home`}>
      <span
        aria-hidden="true"
        className="flex size-9 items-center justify-center rounded-md bg-brass font-display text-sm font-bold text-navy-deep"
      >
        BTI
      </span>
      <span
        className={cn(
          "font-display text-lg font-semibold tracking-tight text-on-navy transition-opacity",
          compact && "max-sm:hidden",
        )}
      >
        Beat The Inflation
      </span>
    </Link>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const drawerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll while the drawer is open; links close it on click.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    drawerRef.current?.querySelector("a")?.focus();
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={cn(
        "sticky top-0 z-40 w-full bg-navy-deep transition-shadow",
        scrolled && "shadow-card-lg",
      )}
    >
      <div
        className={cn(
          "mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 transition-[padding] duration-200 sm:px-6 lg:px-8",
          scrolled ? "py-2.5" : "py-4",
        )}
      >
        <BrandMark compact />

        <nav aria-label="Main navigation" className="hidden items-center gap-0.5 lg:flex">
          {mainNav.map((item) => {
            const active = pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "rounded-md px-3 py-2 text-sm font-medium transition-colors",
                  active
                    ? "text-brass dark:text-brass-strong"
                    : "text-on-navy-muted hover:text-on-navy",
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-1.5">
          <ThemeToggle className="text-on-navy-muted hover:bg-navy hover:text-on-navy" />
          <Link
            href="/contact#schedule"
            className={cn(buttonVariants({ variant: "brass", size: "sm" }), "max-md:hidden")}
          >
            Schedule a Conversation
          </Link>
          <button
            type="button"
            aria-label="Open menu"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen(true)}
            className="inline-flex size-10 items-center justify-center rounded-md text-on-navy-muted transition-colors hover:bg-navy hover:text-on-navy lg:hidden"
          >
            <Menu aria-hidden="true" className="size-5" />
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {open && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            type="button"
            aria-label="Close menu"
            onClick={() => setOpen(false)}
            className="absolute inset-0 bg-navy-deep/70"
          />
          <div
            ref={drawerRef}
            id="mobile-nav"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            className="absolute inset-y-0 right-0 flex w-80 max-w-[85vw] flex-col bg-surface shadow-drawer"
          >
            <div className="flex items-center justify-between border-b border-border px-5 py-4">
              <span className="font-display text-base font-semibold text-ink">
                Beat The Inflation
              </span>
              <button
                type="button"
                aria-label="Close menu"
                onClick={() => setOpen(false)}
                className="inline-flex size-10 items-center justify-center rounded-md text-ink-muted transition-colors hover:bg-surface-2 hover:text-ink"
              >
                <X aria-hidden="true" className="size-5" />
              </button>
            </div>
            <nav
              aria-label="Mobile main navigation"
              className="flex-1 overflow-y-auto p-3"
              onClick={(e) => {
                if ((e.target as HTMLElement).closest("a")) setOpen(false);
              }}
            >
              <Link
                href="/"
                aria-current={pathname === "/" ? "page" : undefined}
                className={cn(
                  "block rounded-md px-3 py-3 text-base font-medium transition-colors",
                  pathname === "/" ? "bg-surface-2 text-ink" : "text-ink-muted hover:bg-surface-2",
                )}
              >
                Home
              </Link>
              {mainNav.map((item) => {
                const active = pathname.startsWith(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "block rounded-md px-3 py-3 text-base font-medium transition-colors",
                      active ? "bg-surface-2 text-ink" : "text-ink-muted hover:bg-surface-2",
                    )}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>
            <div className="border-t border-border p-4">
              <Link
                href="/contact#schedule"
                onClick={() => setOpen(false)}
                className={cn(buttonVariants({ variant: "primary", size: "lg" }), "w-full")}
              >
                Schedule a Conversation
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
