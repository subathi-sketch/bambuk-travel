"use client";

import Link from "next/link";
import { useState } from "react";
import { BambukPageShell } from "./BambukPageShell";

const GIFTS = [
  {
    day: "01",
    title: "Golden-Hour Trail Rule",
    tip: "Start major mountain or temple walks 45 minutes before sunrise to have iconic vistas completely to yourself.",
  },
  {
    day: "02",
    title: "Three-Night Anchor Stay",
    tip: "Stay at least three nights in each region so transit never outnumbers quiet mornings and local discovery.",
  },
  {
    day: "03",
    title: "Scenic Rail Over Short Flights",
    tip: "Swap short regional flights for alpine or coastal trains—turn travel days into panoramic sightseeing.",
  },
  {
    day: "04",
    title: "Shoulder-Season Sweet Spot",
    tip: "Visit Kyoto, the Dolomites, or Amalfi in late April or October for crisp air, warm hosts, and uncrowded trails.",
  },
  {
    day: "05",
    title: "Packable Merino Layering",
    tip: "Three breathable merino layers and one waterproof shell handle coastal wind, ridge frost, and cozy lodge dinners.",
  },
  {
    day: "06",
    title: "Local Market First Morning",
    tip: "Spend your first morning at a neighborhood food market to learn the region's harvest, etiquette, and flavors.",
  },
  {
    day: "07",
    title: "Complimentary Route Consultation",
    tip: "Mention Seasonal Pick #07 in your trip inquiry to receive a complimentary custom day-by-day route map.",
  },
];

export function AdventClient() {
  const [opened, setOpened] = useState<string[]>(["01"]);

  const toggleGift = (day: string) => {
    setOpened((prev) => (prev.includes(day) ? prev : [...prev, day]));
  };

  return (
    <BambukPageShell mainClass="page_advent">
      <section className="subpage-hero" data-theme="dark">
        <div className="container">
          <div className="col-span-4 flex-v" data-scroll-reveal="">
            <p className="subpage-kicker font-8">Seasonal Travel Calendar · For Curious Explorers</p>
          </div>
          <div className="col-start-6 col-span-7 flex-v" data-scroll-reveal="">
            <h1 className="font-2">Unwrap a little wonder and fresh ideas for your next journey</h1>
            <p className="font-7" style={{ color: "var(--color-active-green-20)", maxWidth: "56ch" }}>
              Pick a seasonal card below to reveal insider trail secrets, slow-travel tips, and perks from Bambuk Travel.
            </p>
          </div>
        </div>
      </section>

      <section className="subpage-section" data-theme="dark">
        <div className="container">
          <div className="col-size-1 flex-h x-between y-center" style={{ flexWrap: "wrap", gap: "12px" }}>
            <h2 className="font-4">Your next unforgettable escape is waiting inside</h2>
            <p className="font-8" style={{ color: "var(--color-active-green)" }}>
              {opened.length} / {GIFTS.length} unwrapped
            </p>
          </div>

          <div className="col-size-1 advent-grid">
            {GIFTS.map((gift) => {
              const isOpen = opened.includes(gift.day);
              return (
                <button
                  key={gift.day}
                  type="button"
                  onClick={() => toggleGift(gift.day)}
                  className={`advent-card${isOpen ? " opened" : ""}`}
                  style={{ textAlign: "left", cursor: "pointer" }}
                >
                  <div className="flex-h x-between y-center" style={{ width: "100%" }}>
                    <span className="font-6">Pick {gift.day}</span>
                    <span className="font-8">{isOpen ? "Opened" : "Click to unwrap"}</span>
                  </div>
                  {isOpen ? (
                    <div className="flex-v" style={{ gap: "8px" }}>
                      <h3 className="font-6">{gift.title}</h3>
                      <p className="font-8">{gift.tip}</p>
                    </div>
                  ) : (
                    <p className="font-7" style={{ color: "var(--color-active-green-20)" }}>
                      Pick a little surprise. Take a travel secret away.
                    </p>
                  )}
                </button>
              );
            })}
          </div>

          <div className="col-size-1" style={{ marginTop: "12px" }}>
            <Link href="/contacts" className="cta with-text toxic">
              <span className="with-text">
                <span className="with-text-col" data-text="Build your travel wishlist with us">
                  Build your travel wishlist with us
                </span>
              </span>
            </Link>
          </div>
        </div>
      </section>
    </BambukPageShell>
  );
}
