import { ExperienceCard } from "./ExperienceCard";
import experienceData from "@/data/experience.json";
import { Experience } from "@/types/experience";
import { ArrowUpRight } from "lucide-react";
import { coScalingHomepageUrl } from "@/lib/seo";

const experiences = experienceData as Experience[];

export function ExperienceSection({ standalone = false }: { standalone?: boolean }) {
  const Heading = standalone ? "h1" : "h2";
  return (
    <section id="experience" className="border-y surface-1 py-14 md:py-20">

      <div className="relative mx-auto max-w-5xl px-5">
        <div className="mb-10">
          <Heading className="text-[clamp(2.3rem,4.8vw,4rem)] leading-[1.1]">
            Professional <em>experience</em>
          </Heading>
          <p className="mt-4 max-w-2xl text-base leading-8 text-muted-foreground md:text-lg">
            4+ years building scalable products across e-learning, healthcare,
            marketplaces, CRM systems, and multilingual business platforms.
          </p>
        </div>

        <ol className="relative ml-1 space-y-6 border-l pl-5 sm:ml-2 sm:pl-8">
          {experiences.map((exp) => (
            <ExperienceCard key={exp.id} exp={exp} />
          ))}
        </ol>

        {standalone ? (
          <aside className="mt-10 rounded-3xl bg-card p-6 sm:p-8">
            <p className="text-sm text-muted-foreground">Entrepreneurship</p>
            <h2 className="mt-2 text-2xl">
              Co-founder, Co-Scaling
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
              Alongside my individual consulting, I co-founded an independent
              software engineering and digital growth studio focused on custom
              web platforms, CMS solutions, and business applications.
            </p>
            <a
              href={coScalingHomepageUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 rounded-sm text-sm underline decoration-border underline-offset-4 transition-colors hover:decoration-foreground"
            >
              Visit Co-Scaling
              <span className="sr-only"> (opens in a new tab)</span>
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
          </aside>
        ) : null}
      </div>
    </section>
  );
}
