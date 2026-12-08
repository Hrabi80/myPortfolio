import { ExperienceCard } from "./ExperienceCard";
import experienceData from "@/data/experience.json";
import { Experience } from "@/types/experience";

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
      </div>
    </section>
  );
}
