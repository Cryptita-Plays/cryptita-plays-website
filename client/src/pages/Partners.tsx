import { ArrowRight } from "lucide-react";
import { SiteFooter } from "../components/SiteFooter";
import { SiteHeader } from "../components/SiteHeader";
import { communityPartners, educationalPartners, universityPartners } from "../data/partners";

const partnerGroups = [
  { id: "educational-partners", title: "Educational Partners", partners: educationalPartners },
  { id: "community-partners", title: "Community Partners", partners: communityPartners.filter((partner) => partner.name !== "UPHSL GDC") },
  { id: "university-partners", title: "University / Student Organization Partners", partners: [...universityPartners, ...communityPartners.filter((partner) => partner.name === "UPHSL GDC")] },
];

export default function Partners() {
  return <div className="site-shell"><SiteHeader /><main>
    <section className="editorial-listing-intro section-padding">
      <div className="container">
        <div className="chapter-label"><span className="chapter-dot" /> Our partners</div>
        <h1>Partners</h1>
        <p>Meet the community, education, and university partners helping Cryptita Plays bring learning to more people.</p>
      </div>
    </section>
    <section className="partner-directory section-padding" id="partner-directory" aria-label="Partner directory">
      {partnerGroups.map((group) => (
        <section className="container partner-group" key={group.id} aria-labelledby={group.id}>
          <h2 id={group.id}>{group.title}</h2>
          <div className="partners-grid">
            {group.partners.map((partner) => (
              <article className="partner-card" key={partner.name}>
                <div className="partner-card__logo"><img src={partner.logo} alt="" loading="lazy" /></div>
                <h3>{partner.name}</h3>
              </article>
            ))}
          </div>
        </section>
      ))}
    </section>
    <section className="partner-invite"><div className="container partner-invite__inner"><div><div className="chapter-label chapter-label-light"><span className="chapter-dot" /> Partner with us</div><h2>Interested in<br />partnering?</h2><p>Schools, universities, communities, and organizations can collaborate with us on workshops, learning resources, and community outreach.</p></div><a className="button button-light" href="mailto:cryptitaplays@gmail.com?subject=Partnership%20inquiry">Start a conversation <ArrowRight /></a></div></section>
  </main><SiteFooter /></div>;
}
