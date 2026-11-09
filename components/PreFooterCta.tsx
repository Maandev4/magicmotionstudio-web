import { PrimaryCta } from "@/components/Button";
import site from "@/content/site.json";

// Only for templates with no quote form of their own. -mb-36 cancels the footer's top margin so the two ink bands join.
export function PreFooterCta() {
  return (
    <section aria-labelledby="pre-footer" className="-mb-36 mt-20 bg-ink text-white">
      <div className="mx-auto flex max-w-[1200px] flex-col items-center px-4 py-16 text-center sm:px-8 lg:py-20">
        <h2 id="pre-footer" className="!text-[clamp(44px,6vw,84px)] !font-black !leading-[1.05]">
          Let&apos;s make <span className="font-serif !font-normal text-[var(--color-lemon)]">yours.</span>
        </h2>
        <p className="mt-4 text-lg text-white/80">Price in 24h. Reply within 1 business day.</p>
        <div className="mt-8 flex w-full flex-col items-center justify-center gap-3 sm:flex-row">
          <PrimaryCta href="/contact/" className="w-full !bg-[var(--color-lemon)] !px-8 !text-ink sm:w-auto">
            Get a price in 24h <span aria-hidden className="ml-2">→</span>
          </PrimaryCta>
          <a
            href={site.calendly}
            className="inline-flex min-h-12 w-full items-center justify-center rounded-full border-2 border-white px-8 text-white transition hover:border-[var(--color-lemon)] hover:text-[var(--color-lemon)] sm:w-auto"
          >
            Book a 30-min call
          </a>
        </div>
      </div>
    </section>
  );
}
