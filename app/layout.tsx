import type { Metadata, Viewport } from "next";
import { Albert_Sans, Newsreader } from "next/font/google";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { person } from "@/lib/content";
import { siteCopy } from "@/lib/copy";
import "./globals.css";

const display = Newsreader({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
  axes: ["opsz"],
  fallback: ["Georgia", "Times New Roman", "serif"],
});
const body = Albert_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
  fallback: ["Segoe UI", "system-ui", "Helvetica", "Arial", "sans-serif"],
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://monique-mcintosh-portfolio.vercel.app"),
  title: {
    default: `${person.name} · ${siteCopy.tagline}`,
    template: `%s · ${person.name}`,
  },
  description: `${siteCopy.hero.sub} ${siteCopy.hero.status}. Based in ${person.location}.`,
  openGraph: {
    title: `${person.name} · ${siteCopy.tagline}`,
    description: `${siteCopy.hero.status}. Based in ${person.location}.`,
    type: "website",
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: `${person.name}, ${siteCopy.tagline}` }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${person.name} · ${siteCopy.tagline}`,
    images: ["/og.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fafcfc" },
    { media: "(prefers-color-scheme: dark)", color: "#0a1624" },
  ],
};

const themeScript = `(function(){try{var t=localStorage.getItem('theme');if(!t){t=window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}document.documentElement.dataset.theme=t}catch(e){}})();document.documentElement.classList.add('js');`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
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
