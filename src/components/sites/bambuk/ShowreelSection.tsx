"use client";

import { useEffect, useRef, useState } from "react";

interface ShowreelSectionProps {
  onOpenShowreel?: () => void;
}

export function ShowreelSection({ onOpenShowreel }: ShowreelSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const sourceRef = useRef<HTMLDivElement>(null);
  const targetRef = useRef(0);
  const currentRef = useRef(0);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth <= 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    const source = sourceRef.current;
    if (!section || !source) return;

    let rafId = 0;
    let last = performance.now();

    const updateTarget = () => {
      if (window.innerWidth <= 1080) {
        targetRef.current = 1;
        currentRef.current = 1;
        source.style.setProperty("--progress", "1");
        return;
      }
      const rect = section.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      // Exact source ScrollTrigger range: top 105% -> top 30%
      const raw = (1.05 * vh - rect.top) / (0.75 * vh);
      targetRef.current = Math.max(0, Math.min(1, raw));
    };

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const diff = targetRef.current - currentRef.current;
      if (Math.abs(diff) > 0.0002) {
        currentRef.current += diff * (1 - Math.exp(-12 * dt));
        source.style.setProperty("--progress", currentRef.current.toFixed(4));
      } else if (currentRef.current !== targetRef.current) {
        currentRef.current = targetRef.current;
        source.style.setProperty("--progress", currentRef.current.toFixed(4));
      }
      rafId = requestAnimationFrame(tick);
    };

    updateTarget();
    rafId = requestAnimationFrame(tick);
    window.addEventListener("scroll", updateTarget, { passive: true });
    window.addEventListener("resize", updateTarget);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", updateTarget);
      window.removeEventListener("resize", updateTarget);
    };
  }, []);

  return (
    <section ref={sectionRef} className="video" data-theme="light">
      <div className="container block-md">
        <div
          ref={sourceRef}
          className="source col-size-1 fit-cover"
          style={{ "--progress": 0 } as React.CSSProperties}
        >
          <video
            key={isMobile ? "mobile" : "desktop"}
            muted
            playsInline
            loop
            autoPlay
            preload="metadata"
          >
            <source
              src={
                isMobile
                  ? "/sites/bambuk/videos/showreel_mobile.mp4#t=0.001"
                  : "/sites/bambuk/videos/showreel_full_hd.mp4#t=0.001"
              }
              type="video/mp4"
            />
          </video>
          <button
            type="button"
            className="play flex-c"
            aria-pressed="false"
            onClick={onOpenShowreel}
          >
            <div className="block flex-c">
              <span className="mask mask-play" />
              <span className="text font-6">
                Places that stay <br />
                with you
              </span>
            </div>
          </button>
        </div>
      </div>
    </section>
  );
}
