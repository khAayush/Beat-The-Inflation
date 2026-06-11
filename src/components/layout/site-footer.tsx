import Link from "next/link";
import { footerNav, siteConfig } from "@/lib/site";
import { getDisclosures, getSiteSettings } from "@/lib/content";

const columns = [
  { heading: "Learn", links: footerNav.learn },
  { heading: "Tools", links: footerNav.tools },
  { heading: "Company", links: footerNav.company },
  { heading: "Legal", links: footerNav.legal },
];

export async function SiteFooter() {
  const [disclosures, settings] = await Promise.all([
    getDisclosures("GLOBAL_FOOTER"),
    getSiteSettings(),
  ]);
  const tagline = settings["site.tagline"];
  const email = settings["contact.email"];
  const phone = settings["contact.phone"];
  const licenseLine = settings["compliance.license_line"];

  return (
    <footer className="mt-auto bg-navy-deep text-on-navy-muted">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[2fr_3fr]">
          <div className="max-w-sm space-y-4">
            <div className="flex items-center gap-2.5">
              <span
                aria-hidden="true"
                className="flex size-9 items-center justify-center rounded-md bg-brass font-display text-sm font-bold text-navy-deep"
              >
                BTI
              </span>
              <span className="font-display text-lg font-semibold text-on-navy">
                Beat The Inflation
              </span>
            </div>
            <p className="text-sm leading-relaxed">{tagline}</p>
            <address className="space-y-1 text-sm not-italic leading-relaxed">
              <p>{siteConfig.contact.address}</p>
              <p>
                <a
                  href={`tel:${phone.replace(/[^0-9+]/g, "")}`}
                  className="transition-colors hover:text-on-navy"
                >
                  {phone}
                </a>
                {" · "}
                <a
                  href={`mailto:${email}`}
                  className="transition-colors hover:text-on-navy"
                >
                  {email}
                </a>
              </p>
              <p>{siteConfig.contact.hours}</p>
            </address>
          </div>

          <nav aria-label="Footer navigation" className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            {columns.map((col) => (
              <div key={col.heading}>
                <h2 className="text-xs font-semibold uppercase tracking-wider text-brass">
                  {col.heading}
                </h2>
                <ul className="mt-3 space-y-2.5">
                  {col.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="text-sm transition-colors hover:text-on-navy"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        {/* Compliance / trust strip */}
        <div className="mt-12 space-y-3 border-t border-on-navy-muted/20 pt-8">
          {disclosures.map((d) => (
            <p key={d.key} className="text-xs leading-relaxed text-on-navy-muted/90">
              <span className="font-semibold text-on-navy-muted">{d.title}.</span> {d.body}
            </p>
          ))}
          <p className="text-xs leading-relaxed text-on-navy-muted/90">{licenseLine}</p>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-3 border-t border-on-navy-muted/20 pt-6 text-xs sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {siteConfig.name} (BTI). All rights reserved.
          </p>
          <div className="flex gap-4">
            <Link href="/privacy" className="transition-colors hover:text-on-navy">
              Privacy
            </Link>
            <Link href="/legal" className="transition-colors hover:text-on-navy">
              Terms & Disclosures
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
