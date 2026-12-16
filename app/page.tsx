import Image from "next/image";
import Link from "next/link";
import { ClosingCta } from "@/components/ClosingCta";
import { ArrowRightIcon, DegreeIcon, MailIcon, StarIcon } from "@/components/Icons";
import { WorkCard } from "@/components/WorkCard";
import { metrics, person, quote } from "@/lib/content";
import { siteCopy } from "@/lib/copy";
import { selectedWork } from "@/lib/work";

export default function HomePage() {
  const { hero, work, speaking } = siteCopy;
  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <h1>
              I help people put{" "}
              <em>
                new tools to work.
                <svg viewBox="0 0 220 20" aria-hidden="true">
                  <path d="M3 16Q96 -5 217 10Q116 7 32 18" />
                </svg>
              </em>
            </h1>
            <p className="lede">
              {hero.intro} <Link href="/direction">{hero.internship}</Link> {hero.focus}
            </p>
            <div className="degree">
              <DegreeIcon width={28} height={28} />
              <p>
                <strong>{person.degree}</strong>
                NC State University <span>·</span> {person.degreeStatus}
              </p>
            </div>
            <div className="hero-actions">
              <Link className="button" href="/work">
                View my work <ArrowRightIcon />
              </Link>
              <a className="button button-outline" href={`mailto:${person.email}`}>
                <MailIcon /> Email me
              </a>
            </div>
          </div>
          <div className="hero-portrait">
            <StarIcon className="portrait-star" />
            <StarIcon className="portrait-star-small" />
            <svg className="portrait-rays" viewBox="0 0 80 80" aria-hidden="true">
              <path d="M32 61 4 57M42 41 10 14M61 31 56 4" />
            </svg>
            <div className="portrait-panel">
              <Image
                src="/images/monique-cutout.webp"
                alt="Monique McIntosh holding a phone"
                fill
                priority
                sizes="(min-width: 1280px) 500px, (min-width: 760px) 40vw, 75vw"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="results" aria-label="Career highlights">
        <ul className="container metrics">
          {metrics.map(({ figure, label, slug }) => (
            <li key={figure}>
              <Link className="metric" href={`/work/${slug}`}>
                <strong>{figure}</strong>
                <span>{label}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="section" aria-labelledby="work-title">
        <div className="container">
          <div className="section-head">
            <div>
              <h2 id="work-title">{work.title}</h2>
            </div>
            <Link className="text-link" href="/work">
              All work <ArrowRightIcon />
            </Link>
          </div>
          <div className="work-list">
            {selectedWork.map((item) => (
              <WorkCard key={item.slug} item={item} />
            ))}
          </div>
        </div>
      </section>

      <section className="section section-tint" id="speaking" aria-labelledby="speaking-title">
        <div className="container teaching">
          <Image src="/images/workshop-classroom.jpg" width={406} height={720} alt="Monique teaching a social media workshop" />
          <div>
            <h2 id="speaking-title">{speaking.title}</h2>
            <p className="section-intro">{speaking.intro}</p>
            <p className="section-intro">In Kingston, I used local creators’ work to show artists and business owners how to choose a social channel for their audience.</p>
            <Link className="text-link" href="/speaking">
              Talks and workshops <ArrowRightIcon />
            </Link>
          </div>
          <figure className="quote">
            <blockquote>“{quote.text}”</blockquote>
            <figcaption>
              {quote.name}, {quote.role}
            </figcaption>
          </figure>
        </div>
      </section>

      <ClosingCta />
    </>
  );
}
