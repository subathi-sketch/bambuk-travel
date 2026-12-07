"use client";

import Link from "next/link";
import { useState } from "react";
import { BambukPageShell } from "./BambukPageShell";
import { PORTFOLIO_ITEMS } from "./subpageData";

const FILTER_OPTIONS = [
  "All",
  "Eco Expeditions",
  "Cultural Immersion",
  "Wellness & Retreats",
  "Bespoke Itineraries",
];

export function PortfolioClient() {
  const [selectedFilter, setSelectedFilter] = useState("All");

  const filtered =
    selectedFilter === "All"
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter((item) =>
          item.terms.some((term) => term.toLowerCase().includes(selectedFilter.split(" ")[0].toLowerCase()))
        );

  return (
    <BambukPageShell mainClass="page_portfolio">
      <section className="subpage-hero" data-theme="light">
        <div className="container">
          <div className="col-span-4 flex-v" data-scroll-reveal="">
            <p className="subpage-kicker font-8">Curated Routes · {filtered.length} Destinations</p>
          </div>
          <div className="col-start-6 col-span-7 flex-v" data-scroll-reveal="">
            <h1 className="font-2">Journeys that reveal the soul of every landscape</h1>
            <p className="font-7" style={{ color: "var(--color-grey-100)", maxWidth: "56ch" }}>
              From Carpathian cloud forests and Kyoto tea sanctuaries to Patagonia fjords and Mediterranean trails.
            </p>
            <div className="subpage-filters" style={{ marginTop: "8px" }}>
              {FILTER_OPTIONS.map((opt) => (
                <button
                  key={opt}
                  type="button"
                  className={`subpage-chip${selectedFilter === opt ? " active" : ""}`}
                  onClick={() => setSelectedFilter(opt)}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="subpage-section" data-theme="light">
        <div className="container">
          <div className="col-size-1 subpage-grid-2">
            {filtered.map((item) => (
              <Link
                key={item.slug}
                href={`/projects/${item.slug}`}
                className="portfolio-card"
                data-scroll-reveal=""
              >
                <div className="portfolio-card-media">
                  <img src={item.image} alt={item.alt} loading="lazy" decoding="async" />
                </div>
                <div className="flex-v" style={{ gap: "6px" }}>
                  <h2 className="font-6">{item.title}</h2>
                  {item.terms.length > 0 && (
                    <div className="portfolio-card-meta">
                      {item.terms.map((term, i) => (
                        <span key={term}>
                          {i > 0 ? "· " : ""}
                          {term}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </BambukPageShell>
  );
}
