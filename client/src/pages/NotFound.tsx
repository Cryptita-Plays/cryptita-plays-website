import { ArrowRight } from "lucide-react";
import { Link } from "react-router";
import { SiteFooter } from "../components/SiteFooter";
import { SiteHeader } from "../components/SiteHeader";

export default function NotFound() {
  return (
    <div className="site-shell">
      <SiteHeader />
      <main className="editorial-missing">
        <div className="container">
          <div className="chapter-label"><span className="chapter-dot" /> Page not found</div>
          <h1>This page has moved on.</h1>
          <p>The address may be incomplete, or the page may no longer exist.</p>
          <Link to="/" className="button button-dark">Go home <ArrowRight aria-hidden="true" /></Link>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
