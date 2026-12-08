import { BlockWrapper } from "@/components/layout/block-wrapper";

const technologies = [
  "Next.js",
  "NestJS",
  "Node.js",
  "Angular",
  "TypeScript",
  "GraphQL",
  "MongoDB",
  "MySQL",
  "Payload CMS",
  "Notion API",
  "REST API",
  "Docker",
];

export function SkillsSection() {
  return (
    <BlockWrapper size="small">
      <div className="mx-auto grid max-w-6xl items-start gap-5 px-5 py-3 sm:grid-cols-[auto_1fr] sm:gap-10">
        <h2 className="text-3xl">My stack</h2>
        <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm leading-7 text-muted-foreground sm:justify-end">
          {technologies.map((tech) => (
            <li key={tech}>{tech}</li>
          ))}
        </ul>
      </div>
    </BlockWrapper>
  );
}
