"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { FEATURED_PROJECTS } from "./data";

export function FeaturedProjects() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const cards = Array.from(section.querySelectorAll<HTMLElement>(".visual"));
    const targets = cards.map(() => 0);
    const currents = cards.map(() => 0);
    let rafId = 0;
    let last = performance.now();

    const updateTargets = () => {
      const vh = window.innerHeight || 900;
      const isMobile = window.innerWidth <= 1080;

      if (isMobile) {
        cards.forEach((card, idx) => {
          targets[idx] = 0.5;
          currents[idx] = 0.5;
          card.style.setProperty("--p", "0.5");
        });
        return;
      }

      const sectionRect = section.getBoundingClientRect();
      cards.forEach((_, idx) => {
        const slotTop = sectionRect.top + idx * vh;
        const raw = (vh - slotTop) / (2 * vh);
        targets[idx] = Math.max(0, Math.min(1, raw));
      });
    };

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const factor = 1 - Math.exp(-14 * dt);

      cards.forEach((card, idx) => {
        const diff = targets[idx] - currents[idx];
        if (Math.abs(diff) > 0.0002) {
          currents[idx] += diff * factor;
          card.style.setProperty("--p", currents[idx].toFixed(4));
        } else if (currents[idx] !== targets[idx]) {
          currents[idx] = targets[idx];
          card.style.setProperty("--p", currents[idx].toFixed(4));
        }
      });

      rafId = requestAnimationFrame(tick);
    };

    updateTargets();
    rafId = requestAnimationFrame(tick);
    window.addEventListener("scroll", updateTargets, { passive: true });
    window.addEventListener("resize", updateTargets);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", updateTargets);
      window.removeEventListener("resize", updateTargets);
    };
  }, []);

  return (
    <section ref={sectionRef} className="visuals" data-theme="dark">
      {FEATURED_PROJECTS.map((project, index) => (
        <div
          key={project.id}
          className="visual"
          style={{ "--index": index, "--p": "0" } as React.CSSProperties}
        >
          <div className="visual-media">
            <picture>
              <source media="(orientation: portrait)" srcSet={project.mobileImage} />
              <img
                src={project.desktopImage}
                alt={project.imageAlt}
                loading="lazy"
                decoding="async"
              />
            </picture>
          </div>
          <Link
            className="visual-media visual-link"
            aria-label={project.title}
            data-link="true"
            href={project.href}
          />
          <div className="visual-text container block-md">
            <div className="container-text flex-v col-size-1">
              <div className="logos">
                {project.awards.map((award) => (
                  <img
                    key={award.src}
                    src={award.src}
                    alt={award.alt}
                    width={award.width}
                    height={award.height}
                    loading="lazy"
                    decoding="async"
                  />
                ))}
              </div>
              <div className="container-title grid">
                <div className="col-span-6">
                  <h2 className="font-4">
                    {project.id === "kyoto-sanctuaries" ? (
                      <>
                        Beyond the Tourist Trail <br />
                        Hidden Bamboo Groves &amp; Heritage Tea Houses of Kyoto
                      </>
                    ) : (
                      project.title
                    )}
                  </h2>
                  <div className="tags font-medium col-size-1">
                    {project.tags.map((tag) => (
                      <Link key={tag.name} className="with-text tag active" href={tag.href}>
                        <span data-text={tag.name} className="with-text-col">
                          {tag.name}
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}
    </section>
  );
}
