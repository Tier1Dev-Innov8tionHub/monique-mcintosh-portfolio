"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { nav, person } from "@/lib/content";

export function SiteHeader() {
  const path = usePathname();
  return (
    <header className="site-header">
      <div className="wrap header-inner">
        <Link className="brand" href="/">
          {person.name.split(" ")[0]} <span>{person.name.split(" ")[1]}</span>
        </Link>
        <nav aria-label="Primary">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={path === item.href ? "page" : undefined}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
