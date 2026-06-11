"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  CalendarClock,
  Calculator,
  FileText,
  LayoutDashboard,
  LogOut,
  Menu,
  Settings,
  ShieldCheck,
  Users,
  X,
} from "lucide-react";
import { logoutAction } from "@/lib/actions/auth-actions";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { Badge } from "@/components/ui/badge";
import { cn, humanizeEnum } from "@/lib/utils";

const NAV = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard, exact: true },
  { href: "/admin/leads", label: "Leads", icon: Users },
  { href: "/admin/appointments", label: "Appointments", icon: CalendarClock },
  { href: "/admin/resources", label: "Resources", icon: FileText },
  { href: "/admin/compliance", label: "Compliance", icon: ShieldCheck },
  { href: "/admin/calculators", label: "Calculators", icon: Calculator },
  { href: "/admin/settings", label: "Settings", icon: Settings },
];

function NavLinks({ pathname }: { pathname: string }) {
  return (
    <ul className="space-y-1">
      {NAV.map((item) => {
        const active = item.exact ? pathname === item.href : pathname.startsWith(item.href);
        return (
          <li key={item.href}>
            <Link
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={cn(
                "flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium transition-colors",
                active
                  ? "bg-brass text-navy-deep"
                  : "text-on-navy-muted hover:bg-navy hover:text-on-navy",
              )}
            >
              <item.icon aria-hidden="true" className="size-4.5" />
              {item.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

export function AdminShell({
  user,
  children,
}: {
  user: { name: string; role: string };
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <div className="flex min-h-screen">
      {/* Desktop sidebar */}
      <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col bg-navy-deep lg:flex">
        <div className="flex items-center gap-2.5 px-5 py-5">
          <span
            aria-hidden="true"
            className="flex size-9 items-center justify-center rounded-md bg-brass font-display text-sm font-bold text-navy-deep"
          >
            BTI
          </span>
          <div>
            <p className="font-display text-sm font-semibold text-on-navy">Beat The Inflation</p>
            <p className="text-xs text-on-navy-muted">Admin portal</p>
          </div>
        </div>
        <nav aria-label="Admin navigation" className="flex-1 overflow-y-auto px-3 py-2">
          <NavLinks pathname={pathname} />
        </nav>
        <div className="border-t border-on-navy-muted/20 p-4">
          <p className="truncate text-sm font-medium text-on-navy">{user.name}</p>
          <Badge variant="brass" className="mt-1.5">
            {humanizeEnum(user.role)}
          </Badge>
          <form action={logoutAction} className="mt-3">
            <button
              type="submit"
              className="flex w-full items-center gap-2 rounded-md px-2 py-2 text-sm text-on-navy-muted transition-colors hover:bg-navy hover:text-on-navy"
            >
              <LogOut aria-hidden="true" className="size-4" /> Sign out
            </button>
          </form>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top bar */}
        <header className="sticky top-0 z-30 flex items-center justify-between gap-3 border-b border-border bg-surface px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              aria-label="Open admin menu"
              aria-expanded={open}
              onClick={() => setOpen(true)}
              className="inline-flex size-10 items-center justify-center rounded-md text-ink-muted transition-colors hover:bg-surface-2 lg:hidden"
            >
              <Menu aria-hidden="true" className="size-5" />
            </button>
            <h1 className="text-sm font-semibold text-ink-muted">
              {NAV.find((n) => (n.exact ? pathname === n.href : pathname.startsWith(n.href)))
                ?.label ?? "Admin"}
            </h1>
          </div>
          <div className="flex items-center gap-2">
            <Link
              href="/"
              className="text-sm font-medium text-ink-muted transition-colors hover:text-ink"
            >
              View site →
            </Link>
            <ThemeToggle className="text-ink-muted hover:bg-surface-2 hover:text-ink" />
          </div>
        </header>

        <main id="main-content" className="flex-1 p-4 sm:p-6 lg:p-8">
          {children}
        </main>
      </div>

      {/* Mobile sidebar drawer */}
      {open && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            type="button"
            aria-label="Close admin menu"
            onClick={() => setOpen(false)}
            className="absolute inset-0 bg-navy-deep/70"
          />
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Admin navigation"
            className="absolute inset-y-0 left-0 flex w-72 max-w-[85vw] flex-col bg-navy-deep shadow-drawer"
          >
            <div className="flex items-center justify-between px-5 py-4">
              <span className="font-display text-sm font-semibold text-on-navy">BTI Admin</span>
              <button
                type="button"
                aria-label="Close admin menu"
                onClick={() => setOpen(false)}
                className="inline-flex size-10 items-center justify-center rounded-md text-on-navy-muted hover:text-on-navy"
              >
                <X aria-hidden="true" className="size-5" />
              </button>
            </div>
            <nav aria-label="Admin navigation" className="flex-1 overflow-y-auto px-3 py-2" onClick={() => setOpen(false)}>
              <NavLinks pathname={pathname} />
            </nav>
            <div className="border-t border-on-navy-muted/20 p-4">
              <form action={logoutAction}>
                <button
                  type="submit"
                  className="flex w-full items-center gap-2 rounded-md px-2 py-2 text-sm text-on-navy-muted transition-colors hover:bg-navy hover:text-on-navy"
                >
                  <LogOut aria-hidden="true" className="size-4" /> Sign out
                </button>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
