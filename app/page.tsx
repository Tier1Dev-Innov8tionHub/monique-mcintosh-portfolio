import Link from "next/link";
import { person, quote, services } from "@/lib/content";

export default function HomePage() {
  return (
    <>
      <section className="wrap hero">
        <p className="kicker">
          <span>{person.degree}</span>
          <span>{person.degreeStatus}</span>
          <span>{person.location}</span>
        </p>
        <h1>{person.greeting}</h1>
        <p className="lede">{person.title}.</p>
        <p className="lede">
          I&apos;m a Digital Marketing Specialist, Educator and Speaker who has
          worked with both local and international brands across multiple
          industries to leverage the power of digital to achieve their goals.
          I&apos;ve also spent hundreds of hours training creatives and
          entrepreneurs to use digital platforms to grow their brands and/or
          businesses. Graduate study now points that practice toward AI
          adoption and product marketing.
        </p>
        <div className="hero-actions">
          <a className="button" href={person.discovery}>
            Book a free 15-minute discovery call
          </a>
          <Link className="button-quiet" href="/work">
            Selected proof
          </Link>
        </div>
      </section>

      <section className="wrap section">
        <div className="section-head">
          <h2>Services offered</h2>
        </div>
        <p className="lede">Here&apos;s how we can work together.</p>
        <div className="cards">
          {services.map((item) =>
            item.href ? (
              <a className="card" href={item.href} key={item.name}>
                <h3>{item.name}</h3>
              </a>
            ) : (
              <article className="card" key={item.name}>
                <h3>{item.name}</h3>
              </article>
            ),
          )}
        </div>
      </section>

      <section className="wrap split">
        <article className="panel">
          <h2>What the record shows</h2>
          <p>
            More than a decade from customer service at First Global Bank into
            brand, demand, and classrooms. Clients and partners include Red
            Stripe, Sky Blue Transactions, HEART Trust NSTA, Kingston Creative,
            and CapSol Advisory.
          </p>
          <p>
            She founded{" "}
            <a href={person.hub}>Innov8tion Hub</a>, which treats brand,
            follow-up, and training as one system rather than three handoffs.
          </p>
        </article>
        <article className="panel moss">
          <h2>What to hire next</h2>
          <ul>
            <li>Product marketing: positioning, offers, and the path to a conversation.</li>
            <li>AI adoption: training and operating habits, not a tool tour.</li>
            <li>Technical communication: the NC State degree, still in progress, is the craft of making specialized work usable.</li>
          </ul>
        </article>
      </section>

      <section className="wrap section">
        <div className="section-head">
          <h2>From the site</h2>
          <Link href="/work">Speaking, training, and clients</Link>
        </div>
        <div className="cards">
          <Link className="card" href="/work">
            <small>Speaking</small>
            <h3>Panels, webinars, and school talks</h3>
            <p>Woman Up, Amplify Studios, JTDA Biztech, LIAJA, and PR Etc.</p>
          </Link>
          <Link className="card" href="/work">
            <small>Training</small>
            <h3>Digital Creative Training</h3>
            <p>Digital Marketing for Creatives with Catapult, Kingston Creative, and Fresh Milk. Facilitator: Monique McIntosh.</p>
          </Link>
          <Link className="card" href="/work">
            <small>Clients</small>
            <h3>Brands already on the record</h3>
            <p>Red Stripe, L&apos;Oréal, Kamila&apos;s Kitchen, Sky Blue, HEART NSTA, and others.</p>
          </Link>
        </div>
      </section>

      <figure className="wrap quote">
        <p>“{quote.text}”</p>
        <footer>
          {quote.name}, {quote.role}
        </footer>
      </figure>
    </>
  );
}
