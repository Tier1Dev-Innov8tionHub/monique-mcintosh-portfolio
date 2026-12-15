import { person } from "@/lib/content";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-inner">
        <p>
          {person.name} · {person.location}
        </p>
        <p>
          <a href={person.linkedin}>LinkedIn</a>
          {" · "}
          <a href={person.hub}>Innov8tion Hub</a>
          {" · "}
          <a href={`mailto:${person.email}`}>{person.email}</a>
        </p>
      </div>
    </footer>
  );
}
