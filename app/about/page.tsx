import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ClosingCta } from "@/components/ClosingCta";
import { ArrowRightIcon } from "@/components/Icons";
import { education, intro, person, services } from "@/lib/content";
import { siteCopy } from "@/lib/copy";

export const metadata: Metadata = {
  title: "About",
  description: `${siteCopy.hero.sub} Based in ${person.location}.`,
};

export default function AboutPage() {
  return (
    <>
      <header className="page-hero container about-hero">
        <div>
          <p className="eyebrow">About</p>
          <h1>{siteCopy.tagline}</h1>
          <p className="lede">{siteCopy.hero.sub}</p>
          <p className="lede lede-soft">{siteCopy.focus.statement}</p>
        </div>
        <div className="about-photo">
          <Image
            src="/images/monique-cutout.webp"
            alt="Monique McIntosh holding a phone"
            fill
            priority
            sizes="(min-width: 1024px) 360px, 70vw"
            style={{ objectFit: "cover", objectPosition: "50% 10%" }}
          />
        </div>
      </header>

      <section className="section-tint section">
        <div className="container two-col">
          <div>
            <h2 className="col-heading">{person.greeting}</h2>
            <p className="prose">{intro}</p>
            <p className="prose">
              {person.degree}. {person.degreeStatus}. Based in {person.location}.
            </p>
            <p className="prose">
              <Link className="text-link" href="/experience">
                Experience <ArrowRightIcon />
              </Link>{" "}
              <Link className="text-link" href="/direction">
                Direction <ArrowRightIcon />
              </Link>
            </p>
          </div>
          <div>
            <h2 className="col-heading">Services offered</h2>
            <p className="prose">Here&apos;s how we can work together.</p>
            <ul className="rows">
              {services.map((s) => (
                <li key={s.name}>
                  {s.href ? (
                    <a className="row" href={s.href}>
                      <span className="row-text">
                        <span className="row-title">{s.name}</span>
                      </span>
                    </a>
                  ) : (
                    <div className="row">
                      <span className="row-text">
                        <span className="row-title">{s.name}</span>
                      </span>
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="col-heading">Education</h2>
          <ul className="rows edu-rows">
            {education.map((e) => (
              <li key={e.credential}>
                <div className="row">
                  <span className="row-text">
                    <span className="row-type">{e.years}</span>
                    <span className="row-title">{e.credential}</span>
                    <span className="row-sub">{e.school}</span>
                  </span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <ClosingCta />
    </>
  );
}
