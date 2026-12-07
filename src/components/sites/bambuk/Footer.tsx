"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef } from "react";
import { FOOTER_EXPLORE, SOCIAL_LINKS } from "./data";

export function Footer() {
  const pathname = usePathname();
  const logoRef = useRef<HTMLDivElement>(null);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (!logoRef.current) return;
    const rect = logoRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    logoRef.current.style.setProperty("--mouse-x", `${x}px`);
    logoRef.current.style.setProperty("--mouse-y", `${y}px`);
  };

  return (
    <footer className="footer" data-theme="dark" onPointerMove={handlePointerMove}>
      <div className="container block-md">
        <div className="pages col-start-1 col-span-6">
          <nav className="block navs flex-v font-medium" aria-label="Explore">
            <p className="block-title font-8">Explore</p>
            <ul role="list">
              {FOOTER_EXPLORE.map((item) => {
                const isCurrent = pathname === item.href;
                return (
                  <li key={item.title}>
                    <Link
                      className="with-text link"
                      aria-current={isCurrent ? "page" : undefined}
                      href={item.href}
                    >
                      <span data-text={item.title} className="with-text-col">
                        {item.title}
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="block soc flex-v font-medium">
            <p className="block-title font-8">Follow us</p>
            <ul role="list">
              {SOCIAL_LINKS.map((item) => (
                <li key={item.title}>
                  <a
                    className="with-text link"
                    rel="noopener noreferrer"
                    target="_blank"
                    href={item.href}
                  >
                    <span data-text={item.title} className="with-text-col">
                      {item.title}
                    </span>
                    <span className="mask mask-arrow-up" />
                    <span className="sr-only"> (opens in new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="block contact flex-v col-start-10 col-span-3 font-medium">
          <p className="block-title-lg font-6">Let’s plan your next escape!</p>
          <ul role="list">
            <li>
              <Link className="with-text link" href="/contacts">
                <span data-text="Plan your trip here" className="with-text-col">
                  Plan your trip here
                </span>
                <span className="mask mask-arrow r" />
              </Link>
            </li>
          </ul>
          <div className="description flex-h y-center">
            <p className="font-7">A curated eco-tourism &amp; expedition partner for curious travelers</p>
          </div>
        </div>

        <div className="block mail col-start-1 col-span-3 font-medium">
          <a className="with-text link" href="mailto:welcome@bambuktravel.com">
            <span data-text="welcome@bambuktravel.com" className="with-text-col">
              welcome@bambuktravel.com
            </span>
            <span className="mask mask-arrow-up" />
          </a>
        </div>

        <div className="block dev col-start-10 col-span-3">
          <p className="block-title font-8">© Bambuk Travel 2026</p>
        </div>

        <div className="block col-size-1">
          <div ref={logoRef} className="block-logo mask mask-logo">
            <span className="logo-glow" aria-hidden="true" />
          </div>
        </div>
      </div>
    </footer>
  );
}
