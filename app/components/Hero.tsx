import { site } from "@/lib/site";

export function Hero() {
  return (
    <section className="mx-auto max-w-6xl px-6 pt-8 pb-8 sm:px-10">
      <h1 className="font-serif text-4xl leading-[1.1] lg:text-[44px]">
        {site.positioning}
      </h1>

      <div className="mt-6 grid gap-4 text-[15px] leading-relaxed text-muted lg:grid-cols-[minmax(0,36rem)_auto] lg:justify-between lg:gap-10">
        {site.intro.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        <a
          href="#contact"
          className="pressable mt-2 justify-self-start rounded-full bg-foreground px-7 py-3 text-[15px] text-background lg:mt-0 lg:self-start"
        >
          Get in touch
        </a>
      </div>
    </section>
  );
}
