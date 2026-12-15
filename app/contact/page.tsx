import type { Metadata } from "next";
import { person } from "@/lib/content";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Monique McIntosh.",
};

export default function ContactPage() {
  return (
    <div className="wrap">
      <header className="page-hero">
        <p className="kicker">Get in touch</p>
        <h1>Send an email, or jump on a discovery call.</h1>
        <p>
          Want to get in touch? Send an email, or schedule a discovery call.
          Regular updates are on social media. {person.degree},{" "}
          {person.degreeStatus.toLowerCase()}.
        </p>
      </header>
      <div className="contact-grid">
        <div>
          <a className="big" href={person.discovery}>
            Schedule a free discovery call
          </a>
          <p>
            <a href={`mailto:${person.email}`}>{person.email}</a>
          </p>
        </div>
        <ul className="contact-list">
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
    </div>
  );
}
