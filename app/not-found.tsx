import Link from "next/link";
import { ArrowLeftIcon } from "@/components/Icons";

export default function NotFound() {
  return (
    <header className="page-hero container">
      <p className="eyebrow">Page not found</p>
      <h1>That page isn’t here.</h1>
      <p className="lede">The link may be old or mistyped. The work, speaking and contact pages are all one click away.</p>
      <div className="hero-actions">
        <Link className="button" href="/">
          <ArrowLeftIcon width={18} height={18} /> Back to home
        </Link>
        <Link className="button button-outline" href="/work">
          See the work
        </Link>
      </div>
    </header>
  );
}
