import { ArrowUpRight, FileText, Folder, LayoutGrid, PanelTop } from "lucide-react";

type HeroProps = Readonly<{
  title: string;
  emphasis: string;
  description: string;
  visual: "projects" | "writing";
}>;

export function Hero({ title, emphasis, description, visual }: HeroProps) {
  const projects = visual === "projects";

  return (
    <section className="border-b">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-14 sm:py-20 md:grid-cols-[1.2fr_1fr] lg:gap-24">
        <div>
          <h1 className="text-[clamp(2.75rem,5.4vw,4.75rem)] leading-[1.08] text-balance">
            {title} <em>{emphasis}</em>
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-pretty text-muted-foreground md:text-lg">
            {description}
          </p>
        </div>

        <div aria-hidden="true" className="relative mx-auto grid w-full max-w-[27rem] place-items-center rounded-3xl bg-card px-6 pt-8 pb-11 sm:px-12 sm:pt-10 sm:pb-14">
          <div className="product-artifact w-full -rotate-3 px-4 pt-4 pb-3 sm:px-5">
            <div className="flex items-center gap-2.5 border-b pb-3 text-sm font-medium">
              {projects ? <LayoutGrid className="size-4" /> : <FileText className="size-4" />}
              {projects ? "Project library" : "Article draft"}
              <span className="ml-auto flex gap-1.5">
                <span className="size-1.5 rounded-full bg-border" />
                <span className="size-1.5 rounded-full bg-border" />
                <span className="size-1.5 rounded-full bg-border" />
              </span>
            </div>

            {projects ? (
              <ul className="divide-y text-xs text-muted-foreground">
                {["Content platforms", "Web applications", "Multilingual websites"].map((category) => (
                  <li key={category} className="flex items-center gap-2 py-2.5">
                    <Folder className="size-3.5" />
                    {category}
                    <ArrowUpRight className="ml-auto size-3" />
                  </li>
                ))}
              </ul>
            ) : (
              <div className="space-y-2.5 py-3.5">
                <div className="h-2.5 w-[55%] rounded-full bg-foreground" />
                <div className="h-1.5 w-[92%] rounded-full bg-border" />
                <div className="h-1.5 w-[83%] rounded-full bg-border" />
                <div className="h-1.5 w-[61%] rounded-full bg-border" />
              </div>
            )}
          </div>

          <div className="product-artifact absolute right-4 bottom-4 flex rotate-3 items-center gap-2 px-3 py-2.5 text-xs sm:right-7 sm:bottom-6">
            <span className="grid size-7 place-items-center rounded-lg bg-peach text-sienna">
              <PanelTop className="size-3.5" />
            </span>
            {projects ? "Case study" : "Reading view"}
          </div>
        </div>
      </div>
    </section>
  );
}
