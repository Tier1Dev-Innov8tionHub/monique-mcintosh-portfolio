import { person } from "@/lib/content";
import { siteCopy } from "@/lib/copy";
import { ArrowRightIcon, MailIcon } from "./Icons";

const speakingCta = {
  headline: "Looking for a speaker or workshop facilitator?",
  body: "Keynotes, panels, workshops and trainings on digital marketing and AI adoption. Tell me about your audience and your date.",
  cta: "Book Monique to speak",
  subject: "Speaking enquiry",
};

export function ClosingCta({ variant = "default" }: { variant?: "default" | "speaking" }) {
  const c = siteCopy.contact;
  const isSpeaking = variant === "speaking";
  const headline = isSpeaking ? speakingCta.headline : c.headline;
  const body = isSpeaking ? speakingCta.body : c.body;
  const cta = isSpeaking ? speakingCta.cta : c.cta;
  const href = isSpeaking
    ? `mailto:${person.email}?subject=${encodeURIComponent(speakingCta.subject)}`
    : `mailto:${person.email}`;
  return (
    <section className="closing" aria-labelledby="closing-title">
      <div className="container closing-inner">
        <h2 id="closing-title">{headline}</h2>
        <p className="closing-body">{body}</p>
        <div className="closing-actions">
          <a className="button button-light" href={href}>
            <MailIcon /> {person.email}
          </a>
          <a className="closing-link" href={href}>
            {cta} <ArrowRightIcon />
          </a>
        </div>
      </div>
    </section>
  );
}
