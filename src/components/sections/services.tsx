import { BlockWrapper } from "@/components/layout/block-wrapper";
import { consultingServices } from "@/data/services";
import { ArrowRight, Globe2, Layers3, ServerCog } from "lucide-react";
import Link from "next/link";

const icons = [Layers3, ServerCog, Globe2];

export function ServicesSection() {
  return (
    <BlockWrapper id="services" size="medium" className="border-y surface-1 md:py-16">
      <div className="mx-auto max-w-6xl px-5">
        <div className="mb-9 max-w-3xl">
          <p className="text-sm text-muted-foreground">Consulting services</p>
          <h2 className="mt-2 text-[clamp(2.3rem,4.8vw,4rem)] leading-[1.1] text-balance">
            How I <em>can help</em>
          </h2>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground">
            CMS builds, full-stack development, and hands-on support for remote teams.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {consultingServices.map((service, index) => {
            const Icon = icons[index];

            return (
              <article key={service.slug} className="flex flex-col rounded-3xl bg-card p-6 lg:p-8">
                <div className="grid size-10 place-items-center rounded-xl bg-background">
                  <Icon className="size-5" aria-hidden="true" />
                </div>
                <h3 className="mt-5 text-xl font-medium tracking-tight">{service.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {service.description}
                </p>
                <Link href={service.href} className="group mt-6 inline-flex w-fit items-center gap-2 rounded-full text-sm underline-offset-4 hover:underline">
                  Explore service
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </Link>
              </article>
            );
          })}
        </div>
      </div>
    </BlockWrapper>
  );
}
