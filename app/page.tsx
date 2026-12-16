import Image from "next/image";
import Link from "next/link";
import { ClosingCta } from "@/components/ClosingCta";
import { ArrowRightIcon, MailIcon } from "@/components/Icons";
import { ListRows } from "@/components/ListRows";
import { Reveal } from "@/components/Reveal";
import { WorkCard } from "@/components/WorkCard";
import { person, quote } from "@/lib/content";
import { siteCopy, speakingItems } from "@/lib/copy";
import { selectedWork } from "@/lib/work";

export default function HomePage() {
  const { hero, focus, work, speaking, organizations } = siteCopy;
  return (
    <>
      <section className="hero on-navy">
        <div className="container hero-grid">
          <div className="hero-copy">
            <p className="status">
              <span className="status-dot" aria-hidden="true" />
              {hero.status}
            </p>
            <h1>{hero.headline}</h1>
            <p className="lede">{hero.sub}</p>
            <p className="lede lede-soft">{hero.degreeLine}</p>
            <div className="hero-actions">
              <a className="button" href={`mailto:${person.email}`}>
                {hero.primaryCta} <MailIcon />
              </a>
              <Link className="button button-outline" href="/work">
                {hero.secondaryCta} <ArrowRightIcon />
              </Link>
            </div>
          </div>
          <div className="hero-portrait">
            <div className="portrait-panel">
              <Image
                src="/images/monique-cutout.webp"
                alt="Monique McIntosh holding a phone"
                fill
                priority
                sizes="(min-width: 1024px) 440px, 90vw"
              />
            </div>
            <p className="portrait-tag">
              <span>Digital strategist</span>
              <span>Educator</span>
              <span>Speaker</span>
            </p>
          </div>
        </div>
      </section>

      <section className="section focus" id="focus" aria-labelledby="focus-title">
        <div className="container">
          <h2 id="focus-title" className="statement">
            {focus.statement}
          </h2>
          <div className="help-grid">
            {focus.areas.map((area, i) => (
              <Reveal key={area.title} delay={i * 80}>
                <article className="help-card help-card-static">
                  <span className="help-kicker">Focus area 0{i + 1}</span>
                  <h3>{area.title}</h3>
                  <p className="help-tagline">{area.tagline}</p>
                  <ul className="points">
                    {area.points.map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="work-title">
        <div className="container">
          <div className="section-head">
            <div>
              <h2 id="work-title">{work.title}</h2>
              <p className="section-intro">{work.intro}</p>
            </div>
            <Link className="text-link" href="/work">
              All work <ArrowRightIcon />
            </Link>
          </div>
          <div className="work-list">
            {selectedWork.map((item, i) => (
              <WorkCard key={item.slug} item={item} index={i} total={selectedWork.length} />
            ))}
          </div>
        </div>
      </section>

      <section className="on-navy section speaking-section" id="speaking" aria-labelledby="speaking-title">
        <div className="container">
          <div className="section-head">
            <div>
              <h2 id="speaking-title">{speaking.title}</h2>
              <p className="section-intro">{speaking.intro}</p>
            </div>
            <Link className="text-link" href="/speaking">
              More speaking <ArrowRightIcon />
            </Link>
          </div>
          <div className="three-col">
            {speaking.groups.map((g) => (
              <div key={g.title}>
                <h3 className="col-title">{g.title}</h3>
                <ListRows items={speakingItems(g.items)} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section orgs" aria-labelledby="orgs-title">
        <div className="container orgs-grid">
          <div>
            <h2 id="orgs-title">{organizations.title}</h2>
            <p className="section-intro">{organizations.intro}</p>
            <ul className="org-list">
              {organizations.names.map((n) => (
                <li key={n}>{n}</li>
              ))}
            </ul>
          </div>
          <Reveal>
            <figure className="testimonial">
              <span className="help-kicker">Testimonial</span>
              <blockquote>“{quote.text}”</blockquote>
              <figcaption>
                {quote.name}, {quote.role}
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </section>

      <ClosingCta />
    </>
  );
}
