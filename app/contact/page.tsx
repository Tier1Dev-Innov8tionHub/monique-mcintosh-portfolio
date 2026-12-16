import type { Metadata } from "next";
import { ArrowRightIcon } from "@/components/Icons";
import { ContactForm } from "@/components/ContactForm";
import { person } from "@/lib/content";
import { siteCopy } from "@/lib/copy";

export const metadata: Metadata = {
  title: "Contact",
  description: `${siteCopy.contact.headline} ${siteCopy.contact.body}`,
};

export default function ContactPage() {
  return (
    <>
      <header className="page-hero container">
        <p className="eyebrow">Get in touch</p>
        <h1>{siteCopy.contact.headline}</h1>
        <p className="lede">{siteCopy.contact.body}</p>
      </header>
      <div className="container contact-grid">
        <div>
          <ContactForm />
          <p className="contact-alt">
            Or write to <a href={`mailto:${person.email}`}>{person.email}</a>, or{" "}
            <a href={person.discovery}>schedule a free discovery call</a>.
          </p>
        </div>
        <ul className="contact-list">
          <li>
            <span>Email</span>
            <a href={`mailto:${person.email}`}>{person.email}</a>
          </li>
          <li>
            <span>Phone</span>
            <a href={person.phoneHref}>{person.phone}</a>
          </li>
          <li>
            <span>LinkedIn</span>
            <a href={person.linkedin}>linkedin.com/in/monique-mcintosh</a>
          </li>
          <li>
            <span>Instagram</span>
            <a href={person.instagram}>instagram.com/iam.moniquemcintosh</a>
          </li>
          <li>
            <span>TikTok</span>
            <a href={person.tiktok}>tiktok.com/@moonthego_</a>
          </li>
        </ul>
      </div>
      <section className="container cta-panel" aria-labelledby="call-title">
        <div>
          <h2 id="call-title">Prefer to talk it through?</h2>
          <p>Book a free 15-minute conversation. Based in {person.location}.</p>
        </div>
        <a className="button" href={person.discovery}>
          Book a 15-minute call <ArrowRightIcon />
        </a>
      </section>
    </>
  );
}
