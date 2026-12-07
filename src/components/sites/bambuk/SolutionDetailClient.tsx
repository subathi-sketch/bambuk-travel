"use client";

import Link from "next/link";
import { useState } from "react";
import { BambukPageShell } from "./BambukPageShell";
import { SOLUTIONS } from "./data";
import type { PageSectionData } from "./subpageData";

interface SolutionDetailClientProps {
  slug: string;
  sections: PageSectionData[];
}

export function SolutionDetailClient({ slug, sections }: SolutionDetailClientProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const meta = SOLUTIONS.find((s) => s.id === slug) ?? SOLUTIONS[0];

  const introSection = sections[0];
  const heading = introSection?.blocks.find((b) => b.tag === "h1")?.text ?? meta.title;
  const introCopy = introSection?.blocks.find((b) => b.tag === "p")?.text ?? "";

  const h2Blocks = sections.flatMap((s) =>
    s.blocks.filter((b) => b.tag === "h2" || b.tag === "h3").map((b) => b.text)
  );
  const faqQuestions = sections
    .flatMap((s) => s.blocks)
    .filter((b) => b.tag === "h3" && b.text.endsWith("?"));

  const faqs =
    faqQuestions.length > 0
      ? faqQuestions.map((q) => ({
          question: q.text,
          answer:
            q.text.toLowerCase().includes("timeline") || q.text.toLowerCase().includes("advance")
              ? "We recommend reaching out 6–12 weeks ahead for seasonal lodge stays and custom rail itineraries, or 3–6 months for peak Patagonia, Kyoto, and Alpine seasons."
              : q.text.toLowerCase().includes("step-by-step") || q.text.toLowerCase().includes("custom")
                ? "Yes. We build every itinerary in collaborative stages—starting with region selection and pacing, then locking boutique eco-lodges, local guides, and transfers."
                : "Every Bambuk Travel journey pairs vetted regional guides, sustainable stays, and 24/7 on-trip concierge support so you can travel with effortless peace of mind.",
        }))
      : [
          {
            question: "How do we start planning a trip together?",
            answer:
              "Share your travel dates, interests, and preferred pace via our inquiry form. Within 48 hours we prepare an initial route concept and budget estimate.",
          },
          {
            question: "Can this experience combine wellness, culture, and soft adventure?",
            answer:
              "Every Bambuk Travel itinerary is modular: our route curators blend mountain treks, heritage workshops, culinary stops, and restorative thermal stays seamlessly.",
          },
        ];

  return (
    <BambukPageShell mainClass={`page_solution page_solution_${slug}`}>
      <section className="subpage-hero" data-theme="light">
        <div className="container">
          <div className="col-span-4 flex-v" data-scroll-reveal="">
            <p className="subpage-kicker font-8">Travel Experience</p>
            <div className="subpage-filters" style={{ marginTop: "12px" }}>
              {SOLUTIONS.map((s) => (
                <Link
                  key={s.id}
                  href={`/solutions/${s.id}`}
                  className={`subpage-chip${s.id === slug ? " active" : ""}`}
                >
                  {s.title}
                </Link>
              ))}
            </div>
          </div>
          <div className="col-start-6 col-span-7 flex-v" data-scroll-reveal="">
            <h1 className="font-2">{heading}</h1>
            {introCopy && (
              <p className="font-7" style={{ color: "var(--color-grey-100)", maxWidth: "56ch" }}>
                {introCopy}
              </p>
            )}
            <div className="flex-h y-center" style={{ gap: "16px", flexWrap: "wrap", marginTop: "8px" }}>
              <Link href="/contacts" className="cta with-text toxic">
                <span className="with-text">
                  <span className="with-text-col" data-text="Plan this journey">
                    Plan this journey
                  </span>
                </span>
              </Link>
              <Link href="/portfolio" className="cta with-text light">
                <span className="with-text">
                  <span className="with-text-col" data-text="Explore destinations">
                    Explore destinations
                  </span>
                </span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="subpage-section" data-theme="dark">
        <div className="container">
          <div className="col-span-5 flex-v" data-scroll-reveal="">
            <p className="subpage-kicker font-8">Highlights &amp; Craft</p>
            <h2 className="font-3" style={{ color: "var(--color-light1-100)" }}>
              {h2Blocks[0] ?? `${meta.title} crafted for lasting wonder`}
            </h2>
            <p className="font-8" style={{ color: "var(--color-grey-30)" }}>
              We connect regional conservationists, boutique hospitality, and thoughtful pacing so every mile feels meaningful.
            </p>
          </div>
          <div className="col-start-7 col-span-6">
            <div className="case-hero-media">
              <video
                src={`${meta.videoSrc}#t=0.001`}
                muted
                playsInline
                autoPlay
                loop
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
            </div>
          </div>
          <div className="col-size-1 subpage-grid-3" data-scroll-reveal="">
            {meta.subservices.map((sub, i) => (
              <div key={sub} className="pillar-card">
                <p className="font-8" style={{ color: "var(--color-active-green)" }}>
                  0{i + 1}
                </p>
                <h3 className="font-6">{sub}</h3>
                <p className="font-8" style={{ color: "var(--color-grey-30)" }}>
                  Handpicked eco-stays, certified local guides, and seamless logistics tailored to your pace.
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="subpage-section" data-theme="light">
        <div className="container">
          <div className="col-span-4" data-scroll-reveal="">
            <p className="subpage-kicker font-8">Questions &amp; Answers</p>
            <h2 className="font-4">Frequently Asked Questions</h2>
          </div>
          <div className="col-start-6 col-span-7 faq-list">
            {faqs.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.question} className="faq-item">
                  <button
                    type="button"
                    className="faq-trigger"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                  >
                    <span className="font-6">{item.question}</span>
                    <span className="font-6">{isOpen ? "−" : "+"}</span>
                  </button>
                  {isOpen && <p className="faq-body font-8">{item.answer}</p>}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </BambukPageShell>
  );
}
