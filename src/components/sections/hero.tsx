import Link from "next/link";
import { ArrowDownToLine, ArrowRight, ArrowUpRight, Check, Code2, FileText, Layers3, List, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { coScalingHomepageUrl } from "@/lib/seo";

const collections = [
  { label: "Pages", icon: FileText },
  { label: "Media", icon: Layers3 },
  { label: "Navigation", icon: List },
];

export function HeroSection() {
  return (
    <section aria-labelledby="home-title" className="px-5 pt-14 sm:pt-18">
      <div className="relative mx-auto max-w-6xl pb-14 text-center lg:pb-18">
        <p className="inline-flex items-center gap-2.5 text-sm text-muted-foreground">
          <span className="size-1.5 rounded-full bg-sienna" aria-hidden="true" />
          Available for new projects
        </p>

        <h1 id="home-title" className="mx-auto mt-5 max-w-[13em] text-[clamp(2.2rem,6.1vw,5.625rem)] leading-[1.06] tracking-[-0.025em] text-balance">
          Payload CMS consultant <br className="hidden md:block" />
          &amp; <em>full-stack JS developer.</em>
        </h1>

        <p className="mx-auto mt-6 max-w-[30rem] text-base leading-[1.6] text-pretty text-muted-foreground sm:text-lg">
          I’m Ahmed Hrabi, a Tunisia-based developer building fast, easy-to-manage
          websites and applications for remote teams.
        </p>

        <p className="mx-auto mt-4 max-w-[32rem] text-sm leading-relaxed text-pretty text-muted-foreground">
          I’m also a co-founder of{" "}
          <a
            href={coScalingHomepageUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-sm text-foreground underline decoration-border underline-offset-4 transition-colors hover:decoration-foreground"
          >
            Co-Scaling
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
          , an independent software engineering and digital growth studio.
        </p>

        <div className="mt-7 flex flex-wrap justify-center gap-2.5 sm:gap-3">
          <Button size="lg" className="px-4 sm:px-5" asChild>
            <Link href="/#services">
              Consulting services
              <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
          <Button variant="outline" size="lg" className="px-4 sm:px-5" asChild>
            <Link href="/assets/Ahmed_hrabi_RESUME.pdf" download>
              Download CV
              <ArrowDownToLine aria-hidden="true" />
            </Link>
          </Button>
        </div>

        <div className="mx-auto mt-12 grid max-w-[36rem] grid-cols-2 items-start gap-3 text-left sm:mt-14 sm:gap-5 lg:mt-0 lg:max-w-none lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)_minmax(0,1fr)] lg:gap-8">
          <div aria-hidden="true" className="product-artifact -rotate-3 px-3 pt-3 pb-2 sm:px-4 lg:-mt-24 xl:-mt-28 lg:ml-3 lg:w-[min(100%,15rem)] xl:ml-7">
            <div className="flex items-center gap-2 border-b pb-2.5 text-xs font-medium sm:text-sm">
              <div className="grid size-7 place-items-center rounded-lg bg-card sm:size-8">
                <Layers3 className="size-3.5" />
              </div>
              CMS workspace
            </div>
            <ul className="mt-1">
              {collections.map(({ label, icon: Icon }) => (
                <li key={label} className="flex items-center gap-2 py-1.5 text-[0.7rem] text-muted-foreground sm:text-xs">
                  <Icon className="size-3.5" />
                  {label}
                  <Check className="ml-auto size-3" />
                </li>
              ))}
            </ul>
          </div>

          <dl className="product-artifact col-span-2 row-start-2 mx-auto mt-1 grid w-full max-w-[29rem] grid-cols-3 divide-x px-1 py-3.5 text-center sm:py-4 lg:col-span-1 lg:col-start-2 lg:row-start-1 lg:mt-16">
            <div className="flex min-w-0 flex-col-reverse gap-1 px-1">
              <dt className="text-[0.7rem] text-muted-foreground sm:text-xs">Experience</dt>
              <dd className="font-display text-xl sm:text-[1.65rem]">4+ yrs</dd>
            </div>
            <div className="flex min-w-0 flex-col-reverse gap-1 px-1">
              <dt className="text-[0.7rem] text-muted-foreground sm:text-xs">Specialty</dt>
              <dd className="whitespace-nowrap font-display text-xl sm:text-[1.65rem]">CMS &amp; SEO</dd>
            </div>
            <div className="flex min-w-0 flex-col-reverse gap-1 px-1">
              <dt className="text-[0.7rem] text-muted-foreground sm:text-xs">Based in</dt>
              <dd className="font-display text-xl sm:text-[1.65rem]">Tunisia</dd>
            </div>
          </dl>

          <Link href="/projects" className="product-artifact group mt-4 block rotate-3 px-3 pt-3 pb-3 transition-transform hover:translate-y-[-3px] sm:px-4 lg:-mt-12 lg:mr-3 lg:w-[min(100%,13.5rem)] lg:justify-self-end xl:mr-8">
            <span className="flex items-center justify-between gap-2 text-xs font-medium sm:text-sm">
              Project delivery
              <ArrowUpRight className="size-3.5 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
            </span>
            <span className="mt-2 flex items-end justify-between gap-2">
              <span>
                <span className="block font-display text-[1.9rem] leading-none sm:text-4xl">20+</span>
                <span className="mt-1 block text-[0.7rem] text-muted-foreground sm:text-xs">Projects</span>
              </span>
              <span aria-hidden="true" className="flex h-11 items-end gap-1 sm:gap-1.5">
                <span className="h-2/5 w-2 rounded-sm bg-card sm:w-2.5" />
                <span className="h-3/5 w-2 rounded-sm bg-card sm:w-2.5" />
                <span className="h-1/2 w-2 rounded-sm bg-card sm:w-2.5" />
                <span className="h-4/5 w-2 rounded-sm bg-peach sm:w-2.5" />
                <span className="h-full w-2 rounded-sm bg-sienna sm:w-2.5" />
              </span>
            </span>
            <span aria-hidden="true" className="mt-3 hidden items-center gap-1.5 border-t pt-2 text-[0.68rem] text-muted-foreground sm:flex">
              <Code2 className="size-3.5" /> Web applications <Search className="ml-auto size-3.5" />
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
