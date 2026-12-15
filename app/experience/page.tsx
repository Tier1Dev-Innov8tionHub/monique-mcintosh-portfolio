import type { Metadata } from "next";
import { education, roles } from "@/lib/content";

export const metadata: Metadata = {
  title: "Experience",
  description: "Roles, training work, and education for Monique McIntosh.",
};

export default function ExperiencePage() {
  return (
    <div className="wrap">
      <header className="page-hero">
        <p className="kicker">Experience</p>
        <h1>Marketing, classrooms, and the operating side.</h1>
        <p>
          Recent roles overlap on purpose: strategy at CapSol, the studio she
          founded, and a stretch running operations inside a digital
          transformation team.
        </p>
      </header>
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
      <header className="page-hero">
        <h2>Education</h2>
      </header>
      <div className="edu">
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
    </div>
  );
}
