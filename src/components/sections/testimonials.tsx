import { Quote } from "lucide-react";
import { SectionHeading } from "@/components/sections/section-heading";
import { getSiteSettings, getTestimonials } from "@/lib/content";

export async function TestimonialsSection() {
  const [testimonials, settings] = await Promise.all([getTestimonials(), getSiteSettings()]);
  if (testimonials.length === 0) return null;

  return (
    <section aria-labelledby="testimonials-heading" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div id="testimonials-heading">
        <SectionHeading
          eyebrow="In their words"
          title="What families say about working with us"
          description="Real experiences from educational consultations — never scripted, never compensated unless disclosed."
          align="center"
        />
      </div>
      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {testimonials.map((t) => (
          <figure
            key={t.authorName}
            className="flex flex-col rounded-xl border border-border bg-surface p-6 shadow-card"
          >
            <Quote aria-hidden="true" className="size-6 text-brass" />
            <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-ink-muted">
              “{t.quote}”
            </blockquote>
            <figcaption className="mt-5 border-t border-border pt-4">
              <p className="text-sm font-semibold text-ink">{t.authorName}</p>
              <p className="text-xs text-ink-faint">{t.authorContext}</p>
            </figcaption>
          </figure>
        ))}
      </div>
      <p className="mx-auto mt-6 max-w-2xl text-center text-xs leading-relaxed text-ink-faint">
        {settings["compliance.testimonial_note"]}
      </p>
    </section>
  );
}
