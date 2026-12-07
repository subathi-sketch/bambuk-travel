"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";

export function AboutSection() {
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
    <section className="about" data-theme="light">
      <div className="container bottom-md">
        <div className="container-title col-start-7 col-span-6" data-scroll-reveal="">
          <h2 className="title font-3">Bambuk guides travelers to discover the soul of every place</h2>
        </div>
        <div className="container-subtitle col-span-4" data-scroll-reveal="">
          <p className="subtitle font-7">
            An intentional approach that turns trips into lasting memories
          </p>
        </div>
        <div className="container-cta flex-v col-start-7 col-span-4" data-scroll-reveal="">
          <p className="description font-8">
            We help curious travelers, families, and small groups step off crowded paths, connect with local
            communities, and explore wild landscapes that endure.
          </p>
          <Link
            aria-label="Explore Bambuk Travel"
            className="cta with-text toxic"
            href="/about-us"
          >
            <span className="with-text">
              <span className="with-text-col" data-text="Explore Bambuk Travel">
                Explore Bambuk Travel
              </span>
            </span>
          </Link>
        </div>
        <div ref={bannerRef} className="container-kivi flex-h col-size-1">
          <div className="thumb fit-cover">
            <picture>
              <source
                media="(max-width: 768px)"
                srcSet="/sites/bambuk/images/about-company-picture-mobile.webp"
              />
              <img
                ref={imgRef}
                alt="Traveler gazing through misty blue wildflowers and alpine light"
                width={2400}
                height={1200}
                src="/sites/bambuk/images/about-company-picture.webp"
                data-speed="0.8"
                loading="lazy"
                decoding="async"
              />
            </picture>
          </div>
          <div className="description flex-v" data-theme="dark">
            <p className="font-medium">Why Bambuk</p>
            <p className="font-7">
              Because we combine local expertise, sustainable hospitality, and thoughtfully paced itineraries
              that keep inspiring you long after you return home.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
