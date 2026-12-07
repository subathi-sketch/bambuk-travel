"use client";

import Link from "next/link";
import { Fragment, useRef } from "react";
import { SOLUTIONS } from "./data";

export function SolutionsSection() {
  const videoRefs = useRef<Record<string, HTMLVideoElement | null>>({});

  const handleMouseEnter = (id: string) => {
    const vid = videoRefs.current[id];
    if (vid) {
      vid.play().catch(() => {});
    }
  };

  const handleMouseLeave = (id: string) => {
    const vid = videoRefs.current[id];
    if (vid && window.innerWidth > 1080) {
      vid.pause();
    }
  };

  return (
    <section className="services" data-theme="light">
      <div className="container">
        <div className="content grid col-size-1">
          <div className="block col-span-4 flex-v" data-scroll-reveal="">
            <p className="font-8">
              360° of discovery
              <br />
              <br />
              We guide every step from route planning to local immersion and seamless logistics. Through
              handpicked stays, expert guides, and unhurried pacing.
            </p>
          </div>
          <div className="block flex-v col-start-7 col-span-6" data-scroll-reveal="">
            <h2 className="font-3">Thoughtful routes, local wisdom, and a spark of wonder</h2>
            <Link
              aria-label="Explore our experiences"
              className="cta with-text toxic"
              href="/solutions"
            >
              <span className="with-text">
                <span className="with-text-col" data-text="Explore our experiences">
                  Explore our experiences
                </span>
              </span>
            </Link>
          </div>
        </div>

        <div className="list col-size-1">
          {SOLUTIONS.map((sol) => (
            <Link
              key={sol.id}
              className="row grid"
              data-link="true"
              href={sol.href}
              onMouseEnter={() => handleMouseEnter(sol.id)}
              onMouseLeave={() => handleMouseLeave(sol.id)}
            >
              <div className="row-thumb">
                <div className="thumb fit-cover flex">
                  <video
                    ref={(el) => {
                      videoRefs.current[sol.id] = el;
                    }}
                    muted
                    playsInline
                    loop
                    autoPlay
                    preload="metadata"
                    aria-hidden="true"
                  >
                    <source src={`${sol.videoSrc}#t=0.001`} type="video/mp4" />
                  </video>
                </div>
              </div>
              <div className="row-data grid">
                <div className="name col-start-1 col-span-3">
                  <h3 className="font-6">{sol.title}</h3>
                </div>
                <div className="tags col-start-7 col-span-4 font-medium">
                  {sol.subservices.map((sub, idx) => (
                    <Fragment key={sub}>
                      {idx > 0 && <span>/</span>}
                      {sub}
                    </Fragment>
                  ))}
                </div>
                <div className="link col-start-11 col-span-2 flex-h">
                  <span aria-label="Explore itinerary" className="cta with-text light" aria-hidden="true">
                    <span className="with-text">
                      <span className="with-text-col" data-text="Explore itinerary">
                        Explore itinerary
                      </span>
                    </span>
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
