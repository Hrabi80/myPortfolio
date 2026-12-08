import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { Experience } from "@/types/experience";

interface ExperienceCardProps {
  exp: Experience;
}

export function ExperienceCard({ exp }: ExperienceCardProps) {
  return (
    <li className="relative">
      <span className="absolute -left-[1.55rem] top-6 size-2.5 rounded-full border border-foreground bg-background sm:-left-[2.35rem]" aria-hidden="true" />

      <Link href={`/experience/${exp.id}`} className="group block">
        <article
          className="relative overflow-hidden rounded-3xl bg-card p-6 transition-colors hover:bg-card/70"
        >
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <span className="text-sm text-muted-foreground">{exp.period}</span>
            <span className="text-xs text-muted-foreground">{exp.type}</span>
          </div>

          <h3 className="mt-2 font-display text-2xl text-foreground group-hover:underline underline-offset-4">
            {exp.title}
          </h3>

          <div className="mt-1 flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
            <span className="font-medium text-foreground">{exp.company}</span>
            <span aria-hidden="true">/</span>
            <span className="inline-flex items-center gap-1">
              <MapPin className="size-3.5" aria-hidden="true" />
              {exp.location} - {exp.workMode}
            </span>
          </div>

          {exp.summary ? (
            <p className="mt-3 text-sm leading-6 text-muted-foreground">
              {exp.summary}
            </p>
          ) : null}

          {exp.responsibilities?.length ? (
            <ul className="mt-4 space-y-2 text-sm leading-6 text-muted-foreground">
              {exp.responsibilities.slice(0, 2).map((item) => (
                <li key={item} className="flex gap-2">
                  <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          ) : null}

          <div className="mt-5 flex flex-wrap gap-x-3 gap-y-2">
            {exp.skills.slice(0, 7).map((skill) => (
              <span
                key={skill}
                className="text-xs text-muted-foreground"
              >
                {skill}
              </span>
            ))}
          </div>

          <span className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-primary">
            Explore this journey
            <ArrowRight
              className="size-4 transition-transform group-hover:translate-x-1"
              aria-hidden="true"
            />
          </span>
        </article>
      </Link>
    </li>
  );
}
