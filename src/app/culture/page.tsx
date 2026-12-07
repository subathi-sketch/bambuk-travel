import type { Metadata } from "next";
import Link from "next/link";
import { BambukPageShell } from "@/components/sites/bambuk/BambukPageShell";
import { CULTURE_SECTIONS } from "@/components/sites/bambuk/subpageData";

export const metadata: Metadata = {
  title: "Travel Ethos | Bambuk Travel",
  description:
    "Wonder is the first condition for meaningful travel. Explore Bambuk Travel's sustainable ethos, mission, and guide community.",
};

const CORE_VALUES = [
  {
    name: "Stewardship",
    desc: "We tread lightly on every trail, choosing solar-powered eco-lodges, reusable field gear, and conservation-funded routes.",
  },
  {
    name: "Curiosity",
    desc: "We share hidden trails, local folklore, botanical lore, and family recipes that transform ordinary sightseeing into discovery.",
  },
  {
    name: "Pacing",
    desc: "We build breathing room into every itinerary—unhurried mornings, scenic rail transfers, and fewer hotel hops.",
  },
  {
    name: "Authenticity",
    desc: "We partner directly with independent hosts, regional farmers, and certified mountain guides rather than mass-market chains.",
  },
  {
    name: "Hospitality",
    desc: "We care deeply about every guest, local host, and wildlife sanctuary—handling logistics smoothly so you feel truly welcomed.",
  },
];

export default function CulturePage() {
  const mainPhoto = CULTURE_SECTIONS[2]?.images[0] ?? "/sites/bambuk/pages/culture-main-1.webp";
  const approachPhoto = CULTURE_SECTIONS[4]?.images[0] ?? "/sites/bambuk/pages/approach-culture.webp";
  const shkolotaPhoto = CULTURE_SECTIONS[6]?.images[0] ?? "/sites/bambuk/pages/culture-main-3.webp";

  return (
    <BambukPageShell mainClass="page_culture">
      <section className="subpage-hero" data-theme="light">
        <div className="container">
          <div className="col-span-4 flex-v" data-scroll-reveal="">
            <p className="subpage-kicker font-8">Hospitality that feels alive</p>
          </div>
          <div className="col-start-6 col-span-7 flex-v" data-scroll-reveal="">
            <h1 className="font-2">Wonder is the first condition for meaningful travel</h1>
          </div>
          <div className="col-size-1 case-hero-media">
            <img src={mainPhoto} alt="Bambuk Travel local hosts and expedition team" loading="eager" />
          </div>
        </div>
      </section>

      <section className="subpage-section" data-theme="dark">
        <div className="container">
          <div className="col-span-5 flex-v" data-scroll-reveal="">
            <p className="subpage-kicker font-8">Mission &amp; Vision</p>
            <h2 className="font-3">Great journeys belong in harmony with nature</h2>
          </div>
          <div className="col-start-7 col-span-6 subpage-grid-2">
            <div className="pillar-card">
              <h3 className="font-6" style={{ color: "var(--color-active-green)" }}>
                Our Mission
              </h3>
              <p className="font-8" style={{ color: "var(--color-grey-30)" }}>
                We connect curious travelers with wild landscapes and living cultures through responsible, deeply
                restorative expeditions.
              </p>
            </div>
            <div className="pillar-card">
              <h3 className="font-6" style={{ color: "var(--color-active-green)" }}>
                Our Vision
              </h3>
              <p className="font-8" style={{ color: "var(--color-grey-30)" }}>
                A world where tourism regenerates the places it visits—where local artisans thrive and ancient forests
                stay wild for generations.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="subpage-section" data-theme="light">
        <div className="container">
          <div className="col-span-4 flex-v" data-scroll-reveal="">
            <p className="subpage-kicker font-8">Not on a brochure, but on the trail</p>
            <h2 className="font-4">First we traveled this way. Then we called it our ethos.</h2>
          </div>
          <div className="col-start-6 col-span-7 subpage-grid-2">
            {CORE_VALUES.map((val) => (
              <div key={val.name} className="pillar-card" data-scroll-reveal="">
                <h3 className="font-5">{val.name}</h3>
                <p className="font-8" style={{ color: "var(--color-grey-100)" }}>
                  {val.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="subpage-section" data-theme="tinted">
        <div className="container">
          <div className="col-span-5 flex-v" data-scroll-reveal="">
            <p className="subpage-kicker font-8">Craftsmanship on every route</p>
            <h2 className="font-4">Field Academy &amp; Guide Community</h2>
            <p className="font-8" style={{ color: "var(--color-grey-100)" }}>
              Every season our mountain guides, botanists, and storytellers gather for wilderness first-aid training,
              regional culinary scouting, and eco-hospitality workshops.
            </p>
            <div>
              <Link href="/contacts" className="cta with-text toxic">
                <span className="with-text">
                  <span className="with-text-col" data-text="Meet our expedition team">
                    Meet our expedition team
                  </span>
                </span>
              </Link>
            </div>
          </div>
          <div className="col-start-7 col-span-6 subpage-grid-2">
            <div className="portfolio-card-media">
              <img src={shkolotaPhoto} alt="Bambuk Travel guide training workshop" loading="lazy" />
            </div>
            <div className="portfolio-card-media">
              <img src={approachPhoto} alt="Unhurried travel pacing in nature" loading="lazy" />
            </div>
          </div>
        </div>
      </section>
    </BambukPageShell>
  );
}
