import type { Metadata } from "next";
import Image from "next/image";
import { ClosingCta } from "@/components/ClosingCta";
import { ArrowRightIcon } from "@/components/Icons";
import { ListRows } from "@/components/ListRows";
import { SpeakingVideo } from "@/components/SpeakingVideo";
import { person, quote, speakingExtras } from "@/lib/content";
import { siteCopy, speakingItems } from "@/lib/copy";
import { workshopVideo } from "@/lib/media";

export const metadata: Metadata = {
  title: "Speaking",
  description: siteCopy.speaking.intro,
};

export default function SpeakingPage() {
  const { speaking } = siteCopy;
  return (
    <>
      <header className="page-hero container">
        <p className="eyebrow">Speaking</p>
        <h1>{speaking.title}</h1>
        <p className="lede">{speaking.intro}</p>
        <div className="hero-actions">
          <a
            className="button"
            href={`mailto:${person.email}?subject=${encodeURIComponent("Speaking enquiry")}`}
          >
            Book me as a speaker <ArrowRightIcon />
          </a>
        </div>
      </header>

      <section className="section container speaking-feature">
        <SpeakingVideo video={workshopVideo} />
        <div className="stills">
          <figure>
            <div className="still">
              <Image
                src="/images/workshop-classroom.jpg"
                alt="Monique teaching a digital marketing workshop"
                fill
                sizes="(min-width: 1024px) 300px, 45vw"
                style={{ objectFit: "cover" }}
              />
            </div>
            <figcaption>Workshop session</figcaption>
          </figure>
          <figure>
            <div className="still still-wide">
              <Image
                src="/images/school-assembly.jpg"
                alt="School assembly hall for a career talk"
                fill
                sizes="(min-width: 1024px) 300px, 45vw"
                style={{ objectFit: "cover" }}
              />
            </div>
            <figcaption>Career talk: St Hugh’s High School, 2023</figcaption>
          </figure>
        </div>
      </section>

      <section className="section-tint section">
        <div className="container three-col">
          {speaking.groups.map((g) => (
            <div key={g.title}>
              <h2 className="col-heading">{g.title}</h2>
              <ListRows items={speakingItems(g.items)} />
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="container two-col">
          <div>
            <h2 className="col-heading">More from the record</h2>
            <ListRows items={speakingExtras} />
          </div>
          <figure className="quote">
            <blockquote>“{quote.text}”</blockquote>
            <figcaption>
              {quote.name}, {quote.role}
            </figcaption>
          </figure>
        </div>
      </section>
      <ClosingCta variant="speaking" />
    </>
  );
}
