"use client";

import { useEffect, useState } from "react";
import { Footer } from "./Footer";
import { GlobalOverlays } from "./GlobalOverlays";
import { Header } from "./Header";

interface BambukPageShellProps {
  mainClass?: string;
  children: React.ReactNode;
  contactOpenExternal?: boolean;
  onCloseContactExternal?: () => void;
}

export function BambukPageShell({
  mainClass = "page_subpage",
  children,
  contactOpenExternal,
  onCloseContactExternal,
}: BambukPageShellProps) {
  const [internalContactOpen, setInternalContactOpen] = useState(false);
  const [showreelOpen, setShowreelOpen] = useState(false);

  const isContactOpen = contactOpenExternal ?? internalContactOpen;
  const closeContact = () => {
    setInternalContactOpen(false);
    onCloseContactExternal?.();
    if (window.location.hash === "#contact-form") {
      history.replaceState(null, "", window.location.pathname + window.location.search);
    }
  };

  useEffect(() => {
    const syncHash = () => {
      if (window.location.hash === "#contact-form") {
        setInternalContactOpen(true);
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
      { threshold: 0.04, rootMargin: "80px 0px 80px 0px" }
    );

    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleOpenContactClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const trigger = target?.closest<HTMLElement>('[data-open-contact="true"]');
      if (trigger) {
        e.preventDefault();
        setInternalContactOpen(true);
      }
    };
    document.addEventListener("click", handleOpenContactClick);
    return () => document.removeEventListener("click", handleOpenContactClick);
  }, []);

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <Header />

      <div className="smooth-wrapper" id="smooth-wrapper">
        <div className="smooth-content" id="smooth-content">
          <main id="main" className={mainClass}>
            {children}
          </main>
          <Footer />
        </div>
      </div>

      <GlobalOverlays
        contactOpen={isContactOpen}
        onCloseContact={closeContact}
        showreelOpen={showreelOpen}
        onCloseShowreel={() => setShowreelOpen(false)}
      />
    </>
  );
}
