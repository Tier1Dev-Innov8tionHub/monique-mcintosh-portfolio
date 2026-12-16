import { person } from "@/lib/content";
import { siteCopy } from "@/lib/copy";
import { ArrowRightIcon, MailIcon } from "./Icons";

export function ClosingCta() {
  const c = siteCopy.contact;
  return (
    <section className="closing" aria-labelledby="closing-title">
      <div className="container closing-inner">
        <h2 id="closing-title">{c.headline}</h2>
        <p className="closing-body">{c.body}</p>
        <div className="closing-actions">
          <a className="button button-light" href={`mailto:${person.email}`}>
            <MailIcon /> {person.email}
          </a>
          <a className="closing-link" href={`mailto:${person.email}`}>
            {c.cta} <ArrowRightIcon />
          </a>
        </div>
      </div>
    </section>
  );
}
