import {
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Twitter,
} from "lucide-react";
import { ContactFormLoader } from "./contact-form-loader";

export function ContactSection() {
  const contactInfo = [
    {
      icon: Mail,
      label: "Email",
      value: "hrabi.ahmed8@gmail.com",
      href: "mailto:hrabi.ahmed8@gmail.com",
    },
    {
      icon: Phone,
      label: "Phone",
      value: "+216 27 797 784",
      href: "tel:+21627797784",
    },
    {
      icon: MapPin,
      label: "Location",
      value: "Remote / Tunisia",
      href: null,
    },
  ];

  const socialLinks = [
    { icon: Github, label: "GitHub", href: "https://github.com/Hrabi80" },
    {
      icon: Linkedin,
      label: "LinkedIn",
      href: "https://linkedin.com/in/ahmed-hrabi",
    },
    { icon: Twitter, label: "Twitter", href: "https://twitter.com/hrabi_dev" },
  ];

  return (
    <section id="contact" className="border-t py-14 md:py-20">
      <div className="mx-auto grid max-w-6xl gap-6 px-5 lg:grid-cols-[1fr_1.05fr]">
        <div className="rounded-3xl bg-peach p-6 text-sienna sm:p-10">
          <h2 className="max-w-lg text-[clamp(2.4rem,4.6vw,3.75rem)] leading-[1.1] text-balance">
            Let&apos;s build something <em>reliable.</em>
          </h2>
          <p className="mt-5 max-w-md text-base leading-relaxed">
            Tell me what you’re working on. I’m available for freelance and
            full-time opportunities in Tunisia and with remote teams.
          </p>

          <ul className="mt-7 divide-y divide-sienna/15 border-y border-sienna/15">
            {contactInfo.map(({ icon: Icon, label, value, href }) => (
              <li key={label} className="flex min-w-0 items-center gap-3 py-3 text-sm">
                <Icon className="size-4 shrink-0" aria-hidden="true" />
                <span className="sr-only">{label}</span>
                {href ? (
                  <a href={href} className="min-w-0 rounded-sm break-all underline-offset-4 hover:underline">
                    {value}
                  </a>
                ) : (
                  <span>{value}</span>
                )}
              </li>
            ))}
          </ul>

          <div className="mt-6 flex gap-2">
            {socialLinks.map(({ icon: Icon, label, href }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="grid size-10 place-items-center rounded-full border border-sienna/30 transition-colors hover:bg-sienna/10"
              >
                <Icon className="size-4" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>

        <ContactFormLoader />
      </div>
    </section>
  );
}
