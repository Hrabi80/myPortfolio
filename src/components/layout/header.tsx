"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const navItems = [
  { name: "Services", href: "/#services" },
  { name: "Projects", href: "/projects" },
  { name: "Experience", href: "/experience" },
  { name: "Blog", href: "/blog" },
];

export function Header() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  const navigation = navItems.map(({ name, href }) => {
    const isActive = pathname === href || pathname.startsWith(`${href}/`);

    return (
      <li key={href}>
        <Link
          href={href}
          aria-current={isActive ? "page" : undefined}
          className={cn(
            "block rounded-full px-3.5 py-2 text-sm text-muted-foreground transition-colors hover:bg-card hover:text-foreground",
            isActive && "bg-card text-foreground",
          )}
          onClick={() => setIsOpen(false)}
        >
          {name}
        </Link>
      </li>
    );
  });

  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur-md">
      <div className="mx-auto grid h-[4.75rem] max-w-6xl grid-cols-[1fr_auto] items-center px-5 md:grid-cols-[1fr_auto_1fr]">
        <Link href="/" className="flex w-fit items-center gap-2.5 rounded-lg" onClick={() => setIsOpen(false)}>
          <Image src="/favicon.svg" alt="" width={32} height={32} className="size-8 shrink-0" />
          <span className="text-[0.95rem] font-medium tracking-tight">Ahmed Hrabi</span>
        </Link>

        <nav className="hidden md:block" aria-label="Primary navigation">
          <ul className="flex items-center gap-1">{navigation}</ul>
        </nav>

        <Button size="lg" className="hidden justify-self-end md:inline-flex" asChild>
          <Link href="/#contact">
            Let&apos;s talk
            <ArrowUpRight aria-hidden="true" />
          </Link>
        </Button>

        <Button
          type="button"
          variant="outline"
          size="icon-lg"
          className="md:hidden"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
          aria-controls="mobile-navigation"
        >
          {isOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </Button>
      </div>

      <nav
        id="mobile-navigation"
        hidden={!isOpen}
        className="border-t px-5 py-3 md:hidden"
        aria-label="Mobile navigation"
      >
        <ul className="flex flex-col gap-1">
          {navigation}
          <li>
            <Link href="/#contact" className="block rounded-full px-3.5 py-2 text-sm hover:bg-card" onClick={() => setIsOpen(false)}>
              Let&apos;s talk
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}
