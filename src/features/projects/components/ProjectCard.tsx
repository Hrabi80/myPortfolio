import { MarkdownRenderer } from "@/components/ui/markdown-renderer";
import { NotionTag } from "@/components/ui/notion-tag";
import { Project } from "@/domain/entities/project.entity";
import { dateFormatter } from "@/utils/date";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

interface ProjectCardProps {
  project: Project;
}

export const ProjectCard = ({ project }: ProjectCardProps) => {
  const image = project.coverImage ?? project.gallery?.[0];

  return (
    <Link href={`/projects/${project.slug}`} className="group block h-full">
      <article className="relative flex h-full flex-col overflow-hidden rounded-3xl bg-card p-5 transition-colors hover:bg-card/70">
        <div className="relative mb-5 aspect-video overflow-hidden rounded-xl bg-background">
          <Image
            fill
            src={image ?? "/assets/projects-editorial.webp"}
            alt=""
            loading="lazy"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 767px) 100vw, (max-width: 1240px) 50vw, 600px"
          />
        </div>

        <div className="flex items-baseline gap-3 text-xs text-muted-foreground">
          <time dateTime={project.publishedAt}>{dateFormatter(project.publishedAt)}</time>
        </div>

        <h3 className="mt-2 font-display text-2xl text-foreground group-hover:underline underline-offset-4">
          {project.name}
        </h3>

        {project.subTitle ? (
          <p className="mt-1 text-sm font-medium text-primary/90">
            {project.subTitle}
          </p>
        ) : null}

        <MarkdownRenderer className="mt-3 line-clamp-3 text-sm text-muted-foreground prose-p:my-0">
          {project.summary}
        </MarkdownRenderer>

        {project.tags?.length ? (
          <div className="mt-5 flex flex-wrap gap-2">
            {project.tags.slice(0, 5).map((tag, tagIndex) => (
              <NotionTag key={tag.id || tagIndex} tag={tag} />
            ))}
          </div>
        ) : null}

        <span className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-medium text-primary">
          View Project
          <ArrowRight
            className="size-4 transition-transform group-hover:translate-x-1"
            aria-hidden="true"
          />
        </span>
      </article>
    </Link>
  );
};
