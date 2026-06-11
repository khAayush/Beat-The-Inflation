import { Accordion, type AccordionItemData } from "@/components/ui/accordion";
import { SectionHeading } from "@/components/sections/section-heading";

/** FAQ block with FAQPage structured data for SEO. */
export function FaqSection({
  title = "Frequently asked questions",
  description,
  items,
  id = "faq",
}: {
  title?: string;
  description?: string;
  items: AccordionItemData[];
  id?: string;
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };

  return (
    <section id={id} aria-labelledby={`${id}-heading`} className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="grid gap-10 lg:grid-cols-[1fr_2fr]">
        <div id={`${id}-heading`}>
          <SectionHeading eyebrow="FAQ" title={title} description={description} />
        </div>
        <Accordion items={items} />
      </div>
    </section>
  );
}
