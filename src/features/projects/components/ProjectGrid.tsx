import { ProjectCard } from "@/features/projects/components/ProjectCard";
import type { fetchProjects } from "@/features/projects/services/fetch-projects";

type Projects = Awaited<ReturnType<typeof fetchProjects>>;

type ProjectsGridProps = {
  projects: Projects;
};

export function ProjectsGrid({ projects }: ProjectsGridProps) {
  return (
    <section className="py-16">
      <div className="mx-auto max-w-6xl px-5">
        <div className="grid gap-6 md:grid-cols-2 lg:has-[>a:nth-child(3)]:grid-cols-3">
          {projects && projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
