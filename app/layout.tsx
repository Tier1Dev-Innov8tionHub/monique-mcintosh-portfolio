import type { Metadata } from "next";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { person } from "@/lib/content";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: `${person.name} · Digital marketing, training, and AI adoption`,
    template: `%s · ${person.name}`,
  },
  description:
    "Portfolio of Monique McIntosh, a digital marketer and trainer completing an M.S. in Technical Communication at NC State, moving toward AI adoption and product marketing.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a className="skip" href="#content">
          Skip to content
        </a>
        <div className="shell">
          <SiteHeader />
          <main id="content">{children}</main>
          <SiteFooter />
        </div>
      </body>
    </html>
  );
}
