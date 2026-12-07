import type { Metadata } from "next";
import Link from "next/link";
import { BambukPageShell } from "@/components/sites/bambuk/BambukPageShell";
import { ABOUT_SECTIONS } from "@/components/sites/bambuk/subpageData";

export const metadata: Metadata = {
  title: "About Bambuk Travel | Route Curators & Eco-Tourism Guides",
  description:
    "Bambuk Travel brings together five specialist expedition teams to craft meaningful, sustainable journeys worldwide.",
};

const REGIONS = [
  {
    name: "Alpine & Mountain Regions",
    title: "From Misty Ridges to Timber Lodges",
    desc: "From the Carpathian peaks to the Dolomites and Patagonia, we scout uncrowded mountain passes, partner with solar-powered huts, and pair every trek with warm regional hospitality.",
  },
  {
    name: "Cultural & Heritage Trails",
    title: "Reimagining How Travelers Connect",
    desc: "We open doors to family-run kitchens, centuries-old ceramicists, tea sanctuaries, and living festivals—turning sightseeing into lasting human connection.",
  },
  {
    name: "Coastal & Island Sanctuaries",
    title: "Slow Horizons by Sea and Rail",
    desc: "From Arctic fjords in Lofoten to Amalfi cliffside trails and Madeira laurel forests, we pace coastal journeys around golden-hour light and local boat captains.",
  },
  {
    name: "Wilderness & Eco-Lodges",
    title: "Travel That Protects What It Explores",
    desc: "Every wildlife reserve, cloud-forest canopy lodge, and geothermal retreat in our collection is vetted for fair local wages, conservation funding, and low-impact design.",
  },
];

const APPROACH_PILLARS = [
  {
    title: "Curious & Immersive",
    desc: "We don’t hand out cookie-cutter checklists. By learning how you like to wake up, move, and explore, we design itineraries tailored to your natural rhythm.",
  },
  {
    title: "Thoughtful & Responsible",
    desc: "With nearly two decades of field scouting, we balance scenic discovery with ecological stewardship so fragile landscapes thrive long after we visit.",
  },
  {
    title: "Five Expedition Teams",
    desc: "Route Scouts, Mountain Guides, Cultural Historians, Eco-Lodge Hosts, and 24/7 Concierge work as one unified team from first map to flight home.",
  },
];

export default function AboutUsPage() {
  const ideaImg = ABOUT_SECTIONS[1]?.images[0] ?? "/sites/bambuk/pages/abous-us-1.webp";
  const responsibilityImg =
    ABOUT_SECTIONS[2]?.images[0] ?? "/sites/bambuk/pages/social_responsibility_cover_46.webp";
  const teamImg = ABOUT_SECTIONS[3]?.images[0] ?? "/sites/bambuk/pages/team-oles-kucherenko.webp";

  return (
    <BambukPageShell mainClass="page_about">
      <section className="subpage-hero" data-theme="light">
        <div className="container">
          <div className="col-span-4 flex-v" data-scroll-reveal="">
            <p className="subpage-kicker font-8">About Bambuk Travel · Est. 2006</p>
          </div>
          <div className="col-start-6 col-span-7 flex-v" data-scroll-reveal="">
            <h1 className="font-2">Journey Curators</h1>
            <p className="font-5" style={{ maxWidth: "42ch" }}>
              Explorers and local hosts who turn open maps into restorative, unforgettable journeys.
            </p>
          </div>
          <div className="col-size-1 case-hero-media">
            <img
              src={ideaImg}
              alt="Bambuk Travel expedition team and curated nature adventure"
              loading="eager"
              decoding="async"
            />
          </div>
        </div>
      </section>

      <section className="subpage-section" data-theme="dark">
        <div className="container">
          <div className="col-span-5 flex-v" data-scroll-reveal="">
            <p className="subpage-kicker font-8">Different landscapes with one philosophy</p>
            <h2 className="font-3">
              Bambuk Travel unites five specialist expedition teams to craft seamless and soulful journeys.
            </h2>
          </div>
          <div className="col-start-7 col-span-6 subpage-grid-2">
            {APPROACH_PILLARS.map((pillar) => (
              <div key={pillar.title} className="pillar-card">
                <h3 className="font-6" style={{ color: "var(--color-active-green)" }}>
                  {pillar.title}
                </h3>
                <p className="font-8" style={{ color: "var(--color-grey-30)" }}>
                  {pillar.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="subpage-section" data-theme="light">
        <div className="container">
          <div className="col-span-4 flex-v" data-scroll-reveal="">
            <p className="subpage-kicker font-8">Regional expertise</p>
          </div>
          <div className="col-start-6 col-span-7" data-scroll-reveal="">
            <h2 className="font-3">Every landscape has its own rhythm. We begin there.</h2>
          </div>
          <div className="col-size-1 subpage-grid-2">
            {REGIONS.map((region) => (
              <div key={region.title} className="pillar-card" data-scroll-reveal="">
                <p className="font-8" style={{ color: "var(--color-grey-100)" }}>
                  {region.name}
                </p>
                <h3 className="font-5">{region.title}</h3>
                <p className="font-8" style={{ color: "var(--color-grey-100)" }}>
                  {region.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="subpage-section subpage-section--border-top" data-theme="light">
        <div className="container">
          <div className="col-span-5 flex-v" data-scroll-reveal="">
            <p className="subpage-kicker font-8">Conservation &amp; Community</p>
            <h2 className="font-3">Responsible tourism</h2>
            <p className="font-8" style={{ color: "var(--color-grey-100)" }}>
              Every expedition directly supports Carpathian trail restoration, Carpathian brown bear &amp; wildlife
              sanctuaries, and rural family-owned guesthouses—ensuring tourism strengthens the communities and habitats
              we visit.
            </p>
          </div>
          <div className="col-start-7 col-span-6">
            <div className="case-hero-media">
              <img src={responsibilityImg} alt="Bambuk Travel conservation and community initiative" loading="lazy" />
            </div>
          </div>
        </div>
      </section>

      <section className="subpage-section" data-theme="tinted">
        <div className="container">
          <div className="col-span-5 flex-v" data-scroll-reveal="">
            <p className="subpage-kicker font-8">Traveler Story · Carpathian &amp; Kyoto Route</p>
            <h2 className="font-4">From a first curiosity call to the trip of a lifetime</h2>
          </div>
          <div className="col-start-7 col-span-6 flex-v" style={{ gap: "20px" }} data-scroll-reveal="">
            <p className="font-7" style={{ color: "var(--color-dark2-100)" }}>
              “We asked Bambuk Travel for an unhurried autumn escape away from tourist crowds, and they built a
              seamless route blending mountain eco-lodges, private tea harvests, and scenic rail journeys. Every local
              guide felt like an old friend.”
            </p>
            <div className="flex-h y-center" style={{ gap: "16px" }}>
              <img
                src={teamImg}
                alt="Oles Kucherenko, Co-founder & Lead Expedition Curator"
                width={64}
                height={64}
                style={{ borderRadius: "6px", width: "64px", height: "64px", objectFit: "cover" }}
              />
              <div>
                <p className="font-7">Oles Kucherenko &amp; Bambuk Travel Curators</p>
                <p className="font-8" style={{ color: "var(--color-grey-100)" }}>
                  Scouts, mountain guides, and hospitality crafters
                </p>
              </div>
            </div>
            <div>
              <Link href="/contacts" className="cta with-text toxic">
                <span className="with-text">
                  <span className="with-text-col" data-text="Plan with our curators">
                    Plan with our curators
                  </span>
                </span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </BambukPageShell>
  );
}
