import type { Metadata } from "next";
import Image from "next/image";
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
          <li>
            <span>Shadow consultancy</span>
            <a href={person.shadow}>iammoniquemcintosh.com/shadow-consultancy</a>
          </li>
        </ul>
      </div>
      <div className="container band">
        <Image
          src="/images/kingston-sunset.jpg"
          alt="Kingston at sunset, seen from the hills"
          fill
          sizes="100vw"
          style={{ objectFit: "cover", objectPosition: "50% 45%" }}
        />
        <p className="band-caption">{siteCopy.contact.footer}</p>
      </div>
    </>
  );
}
