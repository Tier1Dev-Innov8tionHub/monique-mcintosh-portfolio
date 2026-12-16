"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { nav, person } from "@/lib/content";
import { ThemeToggle } from "./ThemeToggle";

export function SiteHeader() {
  const path = usePathname();
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link className="brand" href="/">
          <Image
            className="brand-avatar"
            src="/images/monique-portrait.jpg"
            alt=""
            width={44}
            height={44}
            priority
          />
          <span className="brand-text">
            <span className="brand-name">{person.name}</span>
            <span className="brand-sub">{person.location}</span>
          </span>
        </Link>
        <div className="header-right">
          <nav aria-label="Primary">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={path === item.href || path.startsWith(`${item.href}/`) ? "page" : undefined}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
