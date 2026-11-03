// Slim proof strip under the hero. Client logos are not permissioned yet (OWNER-INPUT #45), so it shows grayscale
// wordmarks of clients whose case studies are already published. Slow auto-scroll on mobile, static row on desktop.
const CLIENTS = [
  "BitBrawl",
  "Bee-Bot",
  "Bitzer AG",
  "Larry N' Leonard",
  "Sweden Rock Festival",
  "Hyper",
  "Lobee Learning",
];

export function ProofStrip() {
  const items = (hidden: boolean) =>
    CLIENTS.map((c) => (
      <li
        key={`${c}-${hidden}`}
        aria-hidden={hidden || undefined}
        className={`shrink-0 px-5 text-lg font-semibold tracking-[-0.02em] text-faint lg:px-0 ${hidden ? "lg:hidden motion-reduce:hidden" : ""}`}
      >
        {c}
      </li>
    ));
  return (
    <section
      aria-label="Clients"
      className="mx-auto max-w-[1200px] px-4 pt-10 sm:px-8 lg:pt-14"
    >
      <p className="text-center text-sm text-muted">
        Trusted by startups, schools and public-health teams across the US
      </p>
      <div className="mt-5 overflow-hidden [contain:content]">
        <ul className="flex w-max animate-[marquee_40s_linear_infinite] items-center lg:w-auto lg:animate-none lg:flex-wrap lg:justify-center lg:gap-x-10 lg:gap-y-3 motion-reduce:w-auto motion-reduce:animate-none motion-reduce:flex-wrap motion-reduce:justify-center">
          {items(false)}
          {items(true)}
        </ul>
      </div>
    </section>
  );
}
