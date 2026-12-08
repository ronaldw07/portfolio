import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/lib/projects";
import { ChoraDemo } from "./ChoraDemo";
import { Dot } from "./Dot";
import { ProjectLogo } from "./ProjectLogo";
import { Reveal } from "./Reveal";

const STAGGER_MS = 60;
const FEATURED_SLUG = "chora";

function FeaturedProject({ project }: { project: Project }) {
  const website = project.links.find((link) => link.label === "Website");

  return (
    <Reveal>
      <article className="mt-8 rounded-2xl border border-line bg-paper px-6 py-10 sm:px-12 sm:py-14">
        <ChoraDemo />

        <div className="mt-12 grid gap-10 sm:grid-cols-[1fr_auto] sm:items-end sm:gap-16">
          <div className="max-w-xl">
            <div className="flex items-baseline gap-3">
              <h3 className="font-serif text-3xl sm:text-4xl">{project.title}</h3>
              {project.status && (
                <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-faint">
                  {project.status}
                </span>
              )}
            </div>
            <p className="mt-1 text-[13px] text-faint">{project.role}</p>
            {project.outcome && (
              <p className="mt-5 font-serif text-xl leading-snug sm:text-2xl">{project.outcome}</p>
            )}
            <p className="mt-3 text-[15px] leading-relaxed text-muted sm:text-base">{project.blurb}</p>
            {project.quote && (
              <figure className="mt-6 border-l-2 border-accent pl-4">
                <blockquote className="font-serif text-[17px] italic leading-snug text-foreground">
                  “{project.quote}”
                </blockquote>
                {project.quoteBy && (
                  <figcaption className="mt-1.5 text-[12px] text-faint">{project.quoteBy}</figcaption>
                )}
              </figure>
            )}
            <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-3 font-mono text-[13px] text-foreground">
              <Link href={`/work/${project.slug}`} className="pressable link-underline">
                View case study →
              </Link>
              {website && (
                <a href={website.href} target="_blank" rel="noreferrer" className="pressable link-underline">
                  {website.label} ↗
                </a>
              )}
            </div>
          </div>

          {project.metrics.length > 0 && (
            <dl className="grid grid-cols-3 gap-6 sm:gap-8">
              {project.metrics.map((metric) => (
                <div key={metric.label} className="max-w-[140px]">
                  <dt className="font-serif text-3xl text-accent">{metric.value}</dt>
                  <dd className="mt-1 text-[12px] leading-snug text-faint">{metric.label}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>
      </article>
    </Reveal>
  );
}

export function WorkIndex({ projects }: { projects: Project[] }) {
  const featured = projects.find((project) => project.slug === FEATURED_SLUG);
  const rest = projects.filter((project) => project.slug !== FEATURED_SLUG);

  return (
    <section id="work" className="mx-auto max-w-6xl px-6 py-16 sm:px-10 sm:py-20">
      <Reveal>
        <h2 className="flex items-center gap-3 font-serif text-2xl sm:text-3xl">
          <Dot />
          Selected work
        </h2>
      </Reveal>

      {featured && <FeaturedProject project={featured} />}

      <div className={`border-t border-line ${featured ? "mt-10" : "mt-8"}`}>
        {rest.map((project, index) => (
          <Reveal key={project.slug} delay={index * STAGGER_MS}>
            <Link
              href={`/work/${project.slug}`}
              className="group flex flex-col gap-3 border-b border-line py-6 transition-colors duration-300 hover:bg-paper sm:flex-row sm:items-baseline sm:justify-between sm:gap-8 sm:px-2 sm:-mx-2"
            >
              <div className="flex items-start gap-4 sm:w-[42%]">
                {project.logo && (
                  <ProjectLogo src={project.logo} alt={`${project.title} logo`} />
                )}
                <div>
                  <div className="flex items-baseline gap-3">
                    <h3 className="font-serif text-2xl transition-transform duration-300 ease-[var(--ease-out)] group-hover:translate-x-1 sm:text-[26px]">
                      {project.title}
                    </h3>
                    {project.status && (
                      <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-faint">
                        {project.status}
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-[13px] text-faint">{project.role}</p>
                </div>
              </div>

              <div className="max-w-md">
                {project.outcome && (
                  <p className="mb-2 font-serif text-lg leading-snug text-foreground">{project.outcome}</p>
                )}
                <p className="text-[15px] leading-relaxed text-muted">{project.blurb}</p>
                {project.metrics[0] && (
                  <p className="mt-3 flex items-baseline gap-2.5 text-[13px] text-faint">
                    <span className="font-serif text-xl text-accent">{project.metrics[0].value}</span>
                    {project.metrics[0].label}
                  </p>
                )}
              </div>

              <div
                aria-hidden={!project.cover}
                className="relative hidden aspect-[4/3] w-44 shrink-0 self-center overflow-hidden rounded-xl border border-line bg-paper lg:block"
                style={project.cover ? undefined : { visibility: "hidden" }}
              >
                {project.cover && (
                  <Image src={project.cover} alt="" fill sizes="176px" className="object-cover object-top" />
                )}
              </div>

              <span className="hidden shrink-0 font-mono text-[13px] text-foreground opacity-0 transition-opacity duration-300 group-hover:opacity-100 sm:inline">
                View case study →
              </span>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
