import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ClosingCta } from "@/components/ClosingCta";
import { ArrowRightIcon } from "@/components/Icons";
import { education, intro, person, services } from "@/lib/content";
import { siteCopy } from "@/lib/copy";

export const metadata: Metadata = {
  title: "About",
  description: `${person.name} is a digital marketer, educator and speaker based in ${person.location}, pursuing an ${person.degree} at NC State.`,
};

export default function AboutPage() {
  return (
    <>
      <header className="page-hero container about-hero">
        <div>
          <p className="eyebrow">About</p>
          <h1>{person.greeting}</h1>
          <p className="lede">{intro}</p>
          <p className="lede lede-soft">{siteCopy.focus.statement}</p>
          <div className="hero-actions">
            <Link className="button" href="/direction">Summer 2027 interests <ArrowRightIcon /></Link>
            <Link className="text-link" href="/experience">My experience <ArrowRightIcon /></Link>
          </div>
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
            <h2 className="col-heading">My work in the Caribbean</h2>
            <p className="prose">
              I founded Innov8tion Hub in Kingston to work with Caribbean and diaspora
              businesses on brand strategy, websites and marketing. I also train teams
              to use digital tools and AI in their own work.
            </p>
            <p className="prose">
              As Chief Strategy Officer at CapSol Advisory, I work on Caribbean expansion.
              For a tourism operator considering Jamaica, that meant comparing more than
              15 regional operators and looking at infrastructure and financial projections.
            </p>
            <a className="text-link" href={person.hubEssay}>Why I started Innov8tion Hub <ArrowRightIcon /></a>
          </div>
          <div>
            <h2 className="col-heading">Consulting and speaking</h2>
            <ul className="rows">
              {services.map((s) => (
                <li key={s.name}>
                  {s.href ? (
                    <a className="row" href={s.href}>
                      <span className="row-text">
                        <span className="row-title">{s.name}</span>
                      </span>
                      <ArrowRightIcon />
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
