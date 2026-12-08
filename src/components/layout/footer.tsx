import Link from "next/link";
import { Github, Linkedin, Mail, Twitter } from "lucide-react";
import { consultingServices } from "@/data/services";

export function Footer() {
  const links = [
    { label: "Projects", href: "/projects" },
    { label: "Experience", href: "/experience" },
    { label: "Blog", href: "/blog" },
    { label: "Contact", href: "/#contact" },
  ];

  return (
    <footer className="border-t surface-1">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-4">
        <div>
          <Link
            href="/"
            className="font-display text-2xl text-foreground"
          >
            Ahmed Hrabi
          </Link>
          <p className="mt-3 max-w-sm text-sm leading-6 text-muted-foreground">
            Payload CMS consultant and full-stack JavaScript developer in
            Tunisia building clean, reliable, and scalable web applications.
          </p>
        </div>

        <nav aria-label="Footer navigation">
          <h2 className="font-sans text-sm font-medium text-foreground">
            Explore
          </h2>
          <ul className="mt-3 space-y-2 text-sm">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-muted-foreground transition-colors hover:text-primary"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Service pages">
          <h2 className="font-sans text-sm font-medium text-foreground">
            Services
          </h2>
          <ul className="mt-3 space-y-2 text-sm">
            {consultingServices.map((service) => (
              <li key={service.slug}>
                <Link
                  href={service.href}
                  className="text-muted-foreground transition-colors hover:text-primary"
                >
                  {service.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="font-sans text-sm font-medium text-foreground">
            Connect
          </h2>
          <div className="mt-3 flex items-center gap-3">
            <a
              href="https://github.com/Hrabi80"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="rounded-full border border-border p-2 text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
            >
              <Github className="size-4" />
            </a>
            <a
              href="https://www.linkedin.com/in/ahmed-hrabi/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="rounded-full border border-border p-2 text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
            >
              <Linkedin className="size-4" />
            </a>
            <a
              href="https://twitter.com/hrabi_dev"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Twitter"
              className="rounded-full border border-border p-2 text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
            >
              <Twitter className="size-4" />
            </a>
            <a
              href="mailto:hrabi.ahmed8@gmail.com"
              aria-label="Email Ahmed Hrabi"
              className="rounded-full border border-border p-2 text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
            >
              <Mail className="size-4" />
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-border/60 px-5 py-5 text-center text-xs text-muted-foreground">
        &copy; {new Date().getFullYear()} Ahmed Hrabi.
      </div>
    </footer>
  );
}
