import type { Metadata } from "next";
import Link from "next/link";
import { ClosingCta } from "@/components/ClosingCta";
import { ArrowRightIcon } from "@/components/Icons";
import { education, roles } from "@/lib/content";

export const metadata: Metadata = {
  title: "Experience",
  description: "Roles, training work, and education for Monique McIntosh.",
};

export default function ExperiencePage() {
  return (
    <>
      <header className="page-hero container">
        <p className="eyebrow">Experience</p>
        <h1>Marketing, training and operations</h1>
        <p className="lede">
          I’ve managed marketing for a payments company, developed courses for Caribbean
          entrepreneurs and led operations at a digital transformation firm. I’m now pursuing
          an M.S. in Technical Communication at NC State, with graduation expected in May 2028.
        </p>
        <Link className="text-link" href="/direction">Summer 2027 internship interests <ArrowRightIcon /></Link>
      </header>
      <div className="container">
      {roles.map((role) => (
        <article className="role" key={role.title + role.org}>
          <div>
            <p className="dates">{role.dates}</p>
            <h2>{role.title}</h2>
            <p className="org">{role.org}</p>
          </div>
          <ul>
            {role.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </article>
      ))}
      </div>
      <header className="container section-head education-heading">
        <h2>Education</h2>
      </header>
      <div className="container edu">
        {education.map((item) => (
          <article key={item.credential}>
            <p>{item.years}</p>
            <div>
              <h3>{item.credential}</h3>
              <p>{item.school}</p>
            </div>
          </article>
        ))}
      </div>
      <ClosingCta />
    </>
  );
}
