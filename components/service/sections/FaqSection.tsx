import { FaqList } from "@/components/service/FaqList";
import { WRAP } from "./ui";

/**
 * Two-column FAQ: sticky eyebrow / heading / intro / contact card on the left (xl+), question rows on the right,
 * single column below xl with the card after the questions. The FAQPage schema must list exactly `top` + `rest`.
 */
export function FaqSection({
  eyebrow,
  heading,
  introHtml,
  top,
  rest,
  card,
}: {
  eyebrow?: string;
  /** The H2 (id="faq" must be on it or its wrapper). */
  heading: React.ReactNode;
  introHtml: string[];
  top: { q: string; a: string }[];
  rest: { q: string; a: string }[];
  /** Contact card; rendered with its own spacing classes (desktop beside, mobile after the questions). */
  card: (className: string) => React.ReactNode;
}) {
  return (
    <section aria-labelledby="faq" className="bg-white">
      <div className={`${WRAP} py-20 xl:grid xl:grid-cols-[42fr_58fr] xl:gap-16 xl:py-28`}>
        <div className="xl:sticky xl:top-28 xl:self-start">
          {eyebrow && <p className="font-[family-name:var(--font-display)] text-[15px] font-bold uppercase tracking-[0.12em] text-ink">{eyebrow}</p>}
          {heading}
          {introHtml.map((p, i) => (
            <p key={i} className="prose-live mt-5 max-w-[40ch] text-[18px] text-ink-2" dangerouslySetInnerHTML={{ __html: p }} />
          ))}
          {card("mt-10 hidden xl:block")}
        </div>
        <div className="mt-10 xl:mt-0">
          <FaqList top={top} rest={rest} />
          {card("mt-12 xl:hidden")}
        </div>
      </div>
    </section>
  );
}
