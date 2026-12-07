import type { Metadata } from "next";
import Link from "next/link";
import { BambukPageShell } from "@/components/sites/bambuk/BambukPageShell";
import { SOLUTIONS } from "@/components/sites/bambuk/data";

export const metadata: Metadata = {
  title: "Experiences | Bambuk Travel",
  description:
    "Curated travel experiences across Eco Expeditions, Cultural Immersion, Wellness & Retreats, and Bespoke Itineraries.",
};

const SOLUTION_DESCRIPTIONS: Record<string, string> = {
  "eco-expeditions":
    "Guided alpine treks, cloud-forest trails, and low-impact wildlife routes designed with regional naturalists and sustainable lodges.",
  "cultural-immersion":
    "Intimate encounters with local artisans, heritage kitchens, historic quarters, and seasonal festivals off the main tourist path.",
  "wellness-retreats":
    "Geothermal springs, forest bathing sanctuaries, and quiet coastal escapes built around unhurried mornings and deep restoration.",
  "bespoke-itineraries":
    "Custom multi-region routes combining scenic rail, boutique stays, private transfers, and 24/7 on-trip concierge care.",
};

export default function SolutionsPage() {
  return (
    <BambukPageShell mainClass="page_solutions">
      <section className="subpage-hero" data-theme="light">
        <div className="container">
          <div className="col-span-4 flex-v" data-scroll-reveal="">
            <p className="subpage-kicker font-8">Curating journeys · 360° Discovery</p>
          </div>
          <div className="col-start-6 col-span-7 flex-v" data-scroll-reveal="">
            <h1 className="font-2">Curated travel experiences that inspire wonder, rest, and connection</h1>
            <p className="font-7" style={{ color: "var(--color-grey-100)", maxWidth: "56ch" }}>
              We unite local guiding, handpicked eco-stays, and thoughtful pacing into unforgettable journeys tailored
              to how you love to explore.
            </p>
          </div>
        </div>
      </section>

      <section className="subpage-section subpage-section--border-top" data-theme="light">
        <div className="container">
          <div className="col-size-1 subpage-grid-2">
            {SOLUTIONS.map((sol, idx) => (
              <Link
                key={sol.id}
                href={`/solutions/${sol.id}`}
                className="portfolio-card pillar-card"
                data-scroll-reveal=""
              >
                <div className="portfolio-card-media">
                  <video
                    src={`${sol.videoSrc}#t=0.001`}
                    muted
                    playsInline
                    autoPlay
                    loop
                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  />
                </div>
                <p className="font-8" style={{ color: "var(--color-grey-100)" }}>
                  0{idx + 1}
                </p>
                <h2 className="font-4">{sol.title}</h2>
                <p className="font-8" style={{ color: "var(--color-grey-100)" }}>
                  {SOLUTION_DESCRIPTIONS[sol.id]}
                </p>
                <div className="portfolio-card-meta">
                  {sol.subservices.map((sub, sIdx) => (
                    <span key={sub}>
                      {sIdx > 0 ? " / " : ""}
                      {sub}
                    </span>
                  ))}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </BambukPageShell>
  );
}
