"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { nav, person } from "@/lib/content";
import { ArrowUpRightIcon, StarIcon } from "./Icons";
import { ThemeToggle } from "./ThemeToggle";

export function SiteHeader() {
  const path = usePathname();
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link className="brand" href="/">
          <span className="brand-mark">
            <StarIcon width={32} height={32} />
            <StarIcon width={14} height={14} />
          </span>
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
                {item.href === "/contact" && <ArrowUpRightIcon width={16} height={16} />}
              </Link>
            ))}
          </nav>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
