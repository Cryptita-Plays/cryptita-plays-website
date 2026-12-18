import { ArrowRight, MapPin } from "lucide-react";
import { Link } from "react-router";
import { SiteFooter } from "../components/SiteFooter";
import { SiteHeader } from "../components/SiteHeader";
import { stories } from "../content/stories";
import { placesReached } from "../data/places";

export default function Stories() {
  const publishedStories = stories.filter((story) => story.publicationStatus !== "draft");
  return <div className="site-shell editorial-shell">
    <SiteHeader />
    <main>
      <section className="editorial-listing-intro section-padding"><div className="container"><div className="chapter-label"><span className="chapter-dot" /> Field Notes &amp; Events</div><h1>Ideas, people, and moments worth sharing.</h1><p>Stories and field moments from our learning programs, campus sessions, and communities across the Philippines.</p></div></section>
      <section className="editorial-listing section-padding"><div className="container">{publishedStories.length === 0 ? (
        <div className="stories-empty-banner">
          <div className="stories-empty-copy">
            <h2>Written stories are in preparation.</h2>
            <p>Explore our field moments below, or follow our main Facebook channel for live updates from our programs.</p>
          </div>
          <div className="stories-empty-actions">
            <Link to="/initiatives" className="button button-dark">Explore our initiatives <ArrowRight aria-hidden="true" /></Link>
            <a href="https://www.facebook.com/cryptitaplays" target="_blank" rel="noopener noreferrer" className="text-link">Follow on Facebook <ArrowRight aria-hidden="true" /></a>
          </div>
        </div>
      ) : (
        <div className="editorial-card-grid">{publishedStories.map((story) => <article className="editorial-card" key={story.slug}><Link to={`/stories/${story.slug}`} className="editorial-card-link" aria-label={`Read ${story.title}`}><div className="editorial-card-image"><img src={story.heroImage} alt={story.imageAlt || ""} loading="lazy" /></div><div className="editorial-card-content"><span className="editorial-card-category">{story.category}</span><h2>{story.title}</h2><p>{story.summary}</p><span className="editorial-card-cta">Read story <ArrowRight /></span></div></Link></article>)}</div>
      )}</div></section>
      <section className="places-section section-padding"><div className="container"><div className="places-heading"><div className="section-heading"><div className="chapter-label"><span className="chapter-dot" /> Out in the community</div><h2>Places where<br /><em>learning showed up.</em></h2><p>A growing photo journal of campus sessions and community learning. School and location names will be added as they’re confirmed.</p></div><span className="places-count">{String(placesReached.length).padStart(2, "0")} <small>field moments</small></span></div><div className="places-grid">{placesReached.map((place, index) => <figure className="place-card" key={place.src}><Link to={`/initiatives/${place.initiativeSlug}`} className="place-card-link" aria-label={`${place.label} — ${place.program}`}><img src={place.src} alt={place.alt} loading="lazy" /><figcaption><span>{String(index + 1).padStart(2, "0")} / {place.program}</span><strong>{place.label}</strong><small><MapPin aria-hidden="true" /> Location details coming soon</small></figcaption></Link></figure>)}</div></div></section>
      <section className="partner-invite"><div className="container partner-invite__inner"><div><div className="chapter-label chapter-label-light"><span className="chapter-dot" /> Share a moment</div><h2>Know a place<br />we’ve reached?</h2><p>Send the school or community name, location, photos, and a short note about the session. We’ll add it to our field journal.</p></div><a className="button button-light" href="mailto:cryptitaplays@gmail.com?subject=Story%20or%20Field%20Moment">Share photos or details <ArrowRight aria-hidden="true" /></a></div></section>
    </main><SiteFooter />
  </div>;
}
