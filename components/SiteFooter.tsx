import Link from "next/link";
import { secondaryNav, person } from "@/lib/content";
import { siteCopy } from "@/lib/copy";
import { InstagramIcon, LinkedinIcon, TiktokIcon } from "./Icons";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <p>
          © {new Date().getFullYear()} {siteCopy.contact.footer}
        </p>
        <p className="footer-links">
          {secondaryNav.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
          <a href={person.hub}>Innov8tion Hub</a>
          <a href={`mailto:${person.email}`}>{person.email}</a>
        </p>
        <p className="footer-social">
          <a href={person.linkedin} aria-label="LinkedIn">
            <LinkedinIcon />
          </a>
          <a href={person.instagram} aria-label="Instagram">
            <InstagramIcon />
          </a>
          <a href={person.tiktok} aria-label="TikTok">
            <TiktokIcon />
          </a>
        </p>
      </div>
    </footer>
  );
}
