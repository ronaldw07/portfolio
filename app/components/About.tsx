import fs from "node:fs";
import path from "node:path";
import Image from "next/image";
import { Reveal } from "./Reveal";

/** Drop the photo at public/media/about/dog.jpg; it shows up once the file exists. */
const DOG_PHOTO = "/media/about/dog.jpg";
/** Photo of me, shown under the intro text. */
const ME_PHOTO = "/media/about/headshot.jpg";
/** The dog's name, shown under the photo. */
const DOG_NAME = "Coco";

const facts = [
  { label: "Based in", value: "San Francisco, CA" },
  { label: "Studying", value: "Computer Science and Informatics, UC Irvine" },
  { label: "Fellowship", value: "Break Through Tech AI Studio × Chewy, completed 2026" },
];

const currentlyLearning = [
  "Product design",
  "Interaction design",
  "Product management",
  "AI",
  "Product engineering",
  "Agents",
  "Infrastructure",
];

export function About() {
  // Checked on each render, so adding the photo needs no restart.
  const hasDogPhoto = fs.existsSync(path.join(process.cwd(), "public", DOG_PHOTO));
  return (
    <section id="about" className="mx-auto max-w-6xl px-6 py-16 sm:px-10 sm:py-20">
      <div className="grid gap-12 sm:grid-cols-[1fr_280px] sm:gap-20">
        <Reveal>
          <h2 className="font-serif text-2xl sm:text-3xl">About me</h2>
          <div className="mt-6 max-w-xl space-y-4 text-[15px] leading-relaxed text-muted">
            <p>
              I&apos;m a product designer who builds. I care about the small
              moments that decide whether someone trusts a product: what it
              asks before acting, what happens when something goes wrong, and
              whether the next step is obvious. I prototype in code because a
              design only proves itself once someone is using it.
            </p>
            <p>
              I recently completed Break Through Tech&apos;s AI Studio
              fellowship, on a team that worked with Chewy to detect
              AI-generated text. We trained on HC3, a corpus of paired human
              and ChatGPT answers, built from TF-IDF and logistic regression
              up to a Keras neural net, then stress tested it against
              paraphrased AI text to see where detectors break. We shipped a
              live Streamlit demo anyone can paste text into. Now I&apos;m
              deliberately building range across the full product stack:
              management, design, and engineering, plus the AI, agent, and
              infrastructure layers most products now run on.
            </p>
            <p>
              Every case study here follows how I work: a real problem and the
              person who has it, the principles that guided the design, the
              options I weighed and why I picked one, and what changed once
              people used it.
            </p>
          </div>

          <span className="mt-8 block max-w-[420px] overflow-hidden rounded-xl border border-line bg-paper">
            <Image
              src={ME_PHOTO}
              alt="Ronald Wen"
              width={400}
              height={400}
              className="h-auto w-full"
            />
          </span>
        </Reveal>

        <Reveal delay={80} className="flex flex-col gap-10">
          <dl className="flex flex-col gap-6">
            {facts.map((fact) => (
              <div key={fact.label}>
                <dt className="font-mono text-[11px] uppercase tracking-[0.1em] text-faint">
                  {fact.label}
                </dt>
                <dd className="mt-1 text-[15px] text-foreground">{fact.value}</dd>
              </div>
            ))}

            <div>
              <dt className="font-mono text-[11px] uppercase tracking-[0.1em] text-faint">
                Currently learning
              </dt>
              <dd className="mt-2 flex flex-wrap gap-2">
                {currentlyLearning.map((topic) => (
                  <span
                    key={topic}
                    className="grow rounded-full border border-line px-3 py-1 text-center text-[13px] text-foreground"
                  >
                    {topic}
                  </span>
                ))}
              </dd>
            </div>
          </dl>

          <div>
            <h3 className="font-mono text-[11px] uppercase tracking-[0.1em] text-faint">
              Outside of work
            </h3>
            <p className="mt-2 max-w-[280px] text-[15px] leading-relaxed text-muted">
              You&apos;ll usually find me playing volleyball, at the gym, or
              trying a new food spot (add me on Beli). And I love playing with
              my dog{DOG_NAME ? `, ${DOG_NAME}` : ""}.
            </p>
            {hasDogPhoto && (
              <figure className="mt-6 max-w-[280px]">
                <span className="block overflow-hidden rounded-xl border border-line bg-paper">
                  <Image
                    src={DOG_PHOTO}
                    alt={DOG_NAME ? `${DOG_NAME}, my dog` : "My dog"}
                    width={560}
                    height={560}
                    className="aspect-square h-auto w-full object-cover"
                  />
                </span>
                <figcaption className="mt-2 text-[13px] text-faint">
                  {DOG_NAME || "My dog"}
                </figcaption>
              </figure>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
