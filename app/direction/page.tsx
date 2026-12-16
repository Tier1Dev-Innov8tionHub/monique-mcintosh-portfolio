import type { Metadata } from "next";
import Link from "next/link";
import { person } from "@/lib/content";

export const metadata: Metadata = {
  title: "Direction",
  description:
    "How Monique McIntosh’s marketing and training work points toward a Summer 2027 internship in AI adoption and product marketing.",
};

export default function DirectionPage() {
  return (
    <>
      <header className="page-hero container">
        <p className="eyebrow">For internship teams</p>
        <h1>From campaigns and classrooms to adoption.</h1>
        <p className="lede">
          The graduate degree is in technical communication at NC State, in
          progress and expected in May 2028. She is looking for an internship
          for Summer 2027 while she completes it. The internship sits next to
          work she has already done: product marketing, and helping teams adopt
          AI without the work stopping at a demo.
        </p>
      </header>
      <div className="container direction">
        <article>
          <h2>Product marketing</h2>
          <p>
            The pattern in the client work is an offer a stranger can understand,
            then a next step. At Sky Blue that was merchant growth and a trade-show
            booth that produced hundreds of leads. At CapSol it is a wider
            advisory offer, a market-entry study, and a site that names a
            diagnostic, a 90-day sprint, and a call. Sponsorship work at JMEA and
            with Kamila McDonald’s brands was the same muscle: a proposition a
            partner could fund.
          </p>
        </article>
        <article>
          <h2>AI adoption</h2>
          <p>
            She has already taught it, not only talked about it. With Epic
            Transformation and the Caribbean Tourism Organization she co-developed
            a Digital and AI Transformation course for 30 hospitality owners, at
            95% satisfaction. Inside Epic’s operations she worked on how the team
            used technology, documentation, and delivery cadence. Innov8tion Hub’s
            public stance is the same limit she would bring in-house: use AI when
            it makes the work faster or better, and train the people who have to
            run it after the consultant leaves.
          </p>
        </article>
        <article>
          <h2>Technical communication</h2>
          <p>
            Training is already a communication practice: curricula, assessments,
            radio, and live rooms, including the Digital Jamaica Summit session
            “Social Media: The Marketing Budget you can Afford.” The NC State
            degree is the formal version of that skill, applied to products and
            systems. It is the bridge between a marketer who can fill a pipeline
            and someone who can make a complex product usable for the team and
            the customer.
          </p>
        </article>
        <article>
          <h2>A Summer 2027 internship</h2>
          <p>
            An internship in product marketing, enablement, or AI adoption with
            a team that needs both the story and the practice, in Summer 2027.
            She is based in North Carolina and is completing the M.S. in
            Technical Communication, expected May 2028.{" "}
            <Link href="/contact">Start with a note</Link>
            {", or read "}
            <a href={person.hubEssay}>why she started Innov8tion Hub</a>.
          </p>
        </article>
      </div>
    </>
  );
}
