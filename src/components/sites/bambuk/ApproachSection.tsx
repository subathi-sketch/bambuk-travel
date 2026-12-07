"use client";

import { useEffect, useRef } from "react";

export function ApproachSection() {
  const imgRef = useRef<HTMLImageElement>(null);
  const bannerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const img = imgRef.current;
    const banner = bannerRef.current;
    if (!img || !banner) return;

    let rafId = 0;
    const update = () => {
      if (window.innerWidth <= 1080) {
        img.style.transform = "";
        return;
      }
      const rect = banner.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      const centerProgress = (rect.top + rect.height / 2 - vh / 2) / vh;
      const shift = Math.max(-55, Math.min(55, centerProgress * -50));
      img.style.transform = `translate3d(0, ${shift.toFixed(1)}px, 0)`;
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <section className="approach" data-theme="dark">
      <div className="container block-md">
        <div ref={bannerRef} className="image flex-c col-size-1">
          <div className="thumb fit-cover">
            <img
              ref={imgRef}
              alt="Bambuk Travel expedition guides standing in a lush botanical conservatory"
              width={2400}
              height={1102}
              src="/sites/bambuk/images/approach.webp"
              data-speed="0.8"
              loading="lazy"
              decoding="async"
            />
          </div>
          <div className="description flex-v" data-scroll-reveal="">
            <h2 className="title font-3">
              Guides, route curators, and storytellers behind unforgettable journeys
            </h2>
            <p className="subtitle font-7">We listen, we explore, we lead the way</p>
          </div>
        </div>
      </div>
    </section>
  );
}
