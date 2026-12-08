import { BlockWrapper } from "@/components/layout/block-wrapper";
import { Button } from "@/components/ui/button";
import { fetchProjects } from "@/features/projects/services/fetch-projects";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { ProjectCard } from "./ProjectCard";

export async function LatestProjectsSection() {
  const projects = await fetchProjects();

  if (!projects?.length) {
    return (
      <BlockWrapper size="medium">
        <div className="mx-auto max-w-6xl px-5">
          <h2 className="font-display text-2xl text-foreground">
            No projects found
          </h2>
          <p className="mt-2 text-muted-foreground">
            Publish a project in Notion or fallback data and refresh.
          </p>
        </div>
      </BlockWrapper>
    );
  }

  const latestProjects = projects.slice(0, 3);

  return (
    <BlockWrapper size="medium">
      <div className="mx-auto max-w-6xl px-5">
        <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="mt-2 text-[clamp(2.3rem,4.8vw,4rem)] leading-[1.1]">
              Latest projects
            </h2>
          </div>

          <div>
            <Button variant="outline" asChild>
              <Link href="/projects">
                See all projects
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:has-[>a:nth-child(3)]:grid-cols-3">
          {latestProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </BlockWrapper>
  );
}
