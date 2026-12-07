"use client";

import { useEffect, useState } from "react";
import { AboutSection } from "./AboutSection";
import { ApproachSection } from "./ApproachSection";
import { BlogSection } from "./BlogSection";
import { ClientsSection } from "./ClientsSection";
import { FeaturedProjects } from "./FeaturedProjects";
import { Footer } from "./Footer";
import { GlobalOverlays } from "./GlobalOverlays";
import { Header } from "./Header";
import { HeroBanner } from "./hero/HeroBanner";
import { QuoteSection } from "./QuoteSection";
import { ShowreelSection } from "./ShowreelSection";
import { SolutionsSection } from "./SolutionsSection";

export function BambukHomeClient() {
  const [contactOpen, setContactOpen] = useState(false);
  const [showreelOpen, setShowreelOpen] = useState(false);

  useEffect(() => {
    const syncHash = () => {
      if (window.location.hash === "#contact-form") {
        setContactOpen(true);
      }
    };
    syncHash();
    window.addEventListener("hashchange", syncHash);
    return () => window.removeEventListener("hashchange", syncHash);
  }, []);

  useEffect(() => {
    const targets = Array.from(document.querySelectorAll<HTMLElement>("[data-scroll-reveal]"));
    if (!targets.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const el = entry.target as HTMLElement;
          if (entry.isIntersecting) {
            el.setAttribute("data-scroll-reveal", "visible");
          } else if (entry.boundingClientRect.top > window.innerHeight * 0.95) {
            el.setAttribute("data-scroll-reveal", "");
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -4% 0px" }
    );

    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const openContact = () => setContactOpen(true);
  const closeContact = () => {
    setContactOpen(false);
    if (window.location.hash === "#contact-form") {
      history.replaceState(null, "", window.location.pathname + window.location.search);
    }
  };

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <Header />

      <div className="smooth-wrapper" id="smooth-wrapper">
        <div className="smooth-content" id="smooth-content">
          <main id="main" className="page_home">
            <HeroBanner onOpenContact={openContact} />
            <FeaturedProjects />
            <SolutionsSection />
            <ShowreelSection onOpenShowreel={() => setShowreelOpen(true)} />
            <AboutSection />
            <ClientsSection />
            <ApproachSection />
            <QuoteSection />
            <BlogSection />
          </main>

          <Footer />
        </div>
      </div>

      <GlobalOverlays
        contactOpen={contactOpen}
        onCloseContact={closeContact}
        showreelOpen={showreelOpen}
        onCloseShowreel={() => setShowreelOpen(false)}
      />
    </>
  );
}
