"use client";

import { useEffect, useRef, useState } from "react";
import "../styles/hero.css";
import { HERO_SCENE_RATIO_VARS } from "./heroConfig";
import { HeroParticles } from "./HeroParticles";
import { useSpineRenderer } from "./useSpineRenderer";

interface HeroBannerProps {
  onOpenContact?: () => void;
}

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const powerOut = (t: number, pow: number) => 1 - Math.pow(1 - clamp01(t), pow);
const powerIn = (t: number, pow: number) => Math.pow(clamp01(t), pow);

export function HeroBanner({ onOpenContact }: HeroBannerProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const canvasRefs = useRef<Record<string, HTMLCanvasElement | null>>({});
  const fishCanvasRefs = useRef<Record<string, HTMLCanvasElement | null>>({});
  const mobilePandaCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const targetProgressRef = useRef(0);
  const scrollProgressRef = useRef(0);

  const [scrollProgress, setScrollProgress] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth <= 1080);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  // Scroll target + smooth GSAP-like scrub damping
  useEffect(() => {
    let rafId = 0;
    let last = performance.now();

    const updateTarget = () => {
      const track = trackRef.current;
      if (!track || window.innerWidth <= 1080) {
        targetProgressRef.current = 0;
        return;
      }
      const rect = track.getBoundingClientRect();
      const scrollable = Math.max(1, track.offsetHeight - window.innerHeight);
      targetProgressRef.current = clamp01(-rect.top / scrollable);
    };

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const target = targetProgressRef.current;
      const current = scrollProgressRef.current;
      const diff = target - current;

      if (Math.abs(diff) > 0.0002) {
        const next = current + diff * (1 - Math.exp(-10 * dt));
        scrollProgressRef.current = next;
        setScrollProgress(next);
      } else if (current !== target) {
        scrollProgressRef.current = target;
        setScrollProgress(target);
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

  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    let raf = 0;
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const nx = (e.clientX / window.innerWidth - 0.5) * 2;
        const ny = (e.clientY / window.innerHeight - 0.5) * 2;
        setMouseOffset({ x: nx, y: ny });
      });
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  useSpineRenderer({
    isMobile,
    canvasRefs,
    fishCanvasRefs,
    mobilePandaCanvasRef,
    scrollProgressRef,
  });

  // Exact GSAP ScrollTrigger timeline mapping from source (p in 0..1 across 500vh scroll)
  const p = scrollProgress;

  // Background: y 0 -> -300vh linearly over 0..1; scale 1 -> 1.4 over 0..1/3
  const bgTranslatePct = -(p * 75);
  const bgScale = 1 + 0.4 * clamp01(p * 3);

  // Panda wrapper: 0->0.06: y 0->+10vh, scale 1->0.7; 0.13->1.0: y +10vh->-6vh, scale 0.7->1.15
  let pandaWrapY = 0;
  let pandaWrapScale = 1;
  if (p <= 0.06) {
    const t = clamp01(p / 0.06);
    pandaWrapY = 10 * t;
    pandaWrapScale = 1 - 0.3 * t;
  } else if (p < 0.13) {
    pandaWrapY = 10;
    pandaWrapScale = 0.7;
  } else {
    const t = clamp01((p - 0.13) / 0.87);
    pandaWrapY = 10 - 16 * t;
    pandaWrapScale = 0.7 + 0.45 * t;
  }

  // Panda 1 -> Panda 2 crossfade & text swap (0.119 -> 0.130)
  const swapT = clamp01((p - 0.119) / 0.011);
  const panda1Opacity = 1 - swapT;
  const panda2Opacity = swapT;
  const showStateB = !isMobile && swapT >= 0.5;

  // Side leafs (0 -> 0.38, power1.in)
  const sideLeafT = powerIn(p / 0.38, 1.5);
  const leftLeafX = -170 * sideLeafT;
  const leftLeafY = -200 * sideLeafT;
  const leftLeafRot = -15 * sideLeafT;
  const sideLeafScale = 1 - 0.2 * sideLeafT;
  const rightLeafX = 220 * sideLeafT;
  const rightLeafY = -125 * sideLeafT;
  const rightLeafRot = 35 * sideLeafT;

  // Front leaf (scale 1->5.5 over 0..0.5, xPercent -150% & rotate -180deg over 0..0.95)
  const frontLeafScaleT = powerOut(p / 0.5, 1.4);
  const frontLeafMoveT = powerOut(p / 0.95, 1.4);
  const frontLeafScale = 1 + 4.5 * frontLeafScaleT;
  const frontLeafX = -150 * frontLeafMoveT;
  const frontLeafRot = -180 * frontLeafMoveT;

  // Sweeping bottom leaves
  const bottomLeftT = clamp01(p / 0.36);
  const bottomLeftPow22 = Math.pow(bottomLeftT, 2.2);
  const bottomLeftPow36 = Math.pow(bottomLeftT, 3.6);

  const bottomRightT = clamp01(p / 0.26);
  const bottomRightPow22 = Math.pow(bottomRightT, 2.2);

  // Flowers rising from initial CSS translateY to 0
  const flowersBackY = (1 - powerOut((p - 0.15) / 0.63, 1.5)) * 70;
  const flowersLeftY = (1 - powerOut((p - 0.22) / 0.58, 2)) * 95;
  const flowersRightY = (1 - powerOut((p - 0.26) / 0.56, 2)) * 105;
  const flowersFrontY = (1 - powerOut((p - 0.32) / 0.53, 3)) * 130;

  // End-of-hero text & container exit lift (keeps bottom subtitle visible above rising Ambiq card)
  const textExitY = -32 * clamp01((p - 0.72) / 0.28);
  const containerExitY = -14 * clamp01((p - 0.84) / 0.16);

  return (
    <div ref={trackRef} className="home-intro-scroll-track">
      <div className="home-intro-sticky">
        <section
          className="home-intro"
          data-theme="dark"
          style={HERO_SCENE_RATIO_VARS as React.CSSProperties}
        >
          {isMobile ? (
            <div className="animation">
              <img
                src="/sites/bambuk/images/scene/scene-bg.avif"
                alt=""
                className="animation-static-bg"
              />
            </div>
          ) : (
            <div className="animation">
              <div
                className="animation-bg"
                style={{
                  transformOrigin: "50% 0%",
                  transform: `translate3d(0, ${bgTranslatePct.toFixed(3)}%, 0) scale(${bgScale.toFixed(4)})`,
                }}
              >
                <img
                  src="/sites/bambuk/images/scene/scene-bg.avif"
                  alt=""
                  style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                />
              </div>

              <HeroParticles
                scrollProgressRef={scrollProgressRef}
                fishCanvasRefs={fishCanvasRefs}
              />

              <div className="flowers-wrapper">
                <div
                  className="flowers flowers-back"
                  style={{
                    transform: `translate3d(-50%, ${flowersBackY.toFixed(2)}vh, 0)`,
                  }}
                >
                  <canvas
                    ref={(el) => {
                      canvasRefs.current["flowers-back"] = el;
                    }}
                    style={{ width: "100%", height: "100%", display: "block" }}
                  />
                </div>
              </div>

              <div className="leafs-wrapper">
                <div
                  className="leafs leafs-left"
                  style={{
                    transform: `translate3d(${(leftLeafX + mouseOffset.x * 1.2).toFixed(2)}%, ${(leftLeafY + mouseOffset.y * 0.8).toFixed(2)}%, 0) rotate(${leftLeafRot.toFixed(2)}deg) scale(${sideLeafScale.toFixed(4)})`,
                  }}
                >
                  <canvas
                    ref={(el) => {
                      canvasRefs.current["leafs-left"] = el;
                    }}
                    style={{ width: "100%", height: "100%", display: "block" }}
                  />
                </div>

                <div
                  className="leafs leafs-right"
                  style={{
                    transform: `translate3d(${(rightLeafX + mouseOffset.x * 1.2).toFixed(2)}%, ${(rightLeafY + mouseOffset.y * 0.8).toFixed(2)}%, 0) rotate(${rightLeafRot.toFixed(2)}deg) scale(${sideLeafScale.toFixed(4)})`,
                  }}
                >
                  <canvas
                    ref={(el) => {
                      canvasRefs.current["leafs-right"] = el;
                    }}
                    style={{ width: "100%", height: "100%", display: "block" }}
                  />
                </div>
              </div>

              <div
                className="panda-wrapper"
                style={{
                  transform: `translate3d(${(mouseOffset.x * 6).toFixed(1)}px, calc(${pandaWrapY.toFixed(2)}vh + ${(mouseOffset.y * 4).toFixed(1)}px), 0) scale(${pandaWrapScale.toFixed(4)})`,
                }}
              >
                <div
                  className="panda panda-1"
                  style={{
                    opacity: panda1Opacity,
                  }}
                >
                  <canvas
                    ref={(el) => {
                      canvasRefs.current["panda-1"] = el;
                    }}
                    style={{ width: "100%", height: "100%", display: "block" }}
                  />
                </div>
                <div
                  className="panda panda-2"
                  style={{
                    opacity: panda2Opacity,
                  }}
                >
                  <canvas
                    ref={(el) => {
                      canvasRefs.current["panda-2"] = el;
                    }}
                    style={{ width: "100%", height: "100%", display: "block" }}
                  />
                </div>
              </div>

              <div className="flowers-wrapper">
                <div
                  className="flowers flowers-left"
                  style={{
                    transform: `translate3d(${(mouseOffset.x * 10).toFixed(1)}px, ${flowersLeftY.toFixed(2)}vh, 0)`,
                  }}
                >
                  <canvas
                    ref={(el) => {
                      canvasRefs.current["flowers-left"] = el;
                    }}
                    style={{ width: "100%", height: "100%", display: "block" }}
                  />
                </div>
                <div
                  className="flowers flowers-right"
                  style={{
                    transform: `translate3d(${(mouseOffset.x * 10).toFixed(1)}px, ${flowersRightY.toFixed(2)}vh, 0)`,
                  }}
                >
                  <canvas
                    ref={(el) => {
                      canvasRefs.current["flowers-right"] = el;
                    }}
                    style={{ width: "100%", height: "100%", display: "block" }}
                  />
                </div>
                <div
                  className="flowers flowers-front"
                  style={{
                    transform: `translate3d(${(mouseOffset.x * 14).toFixed(1)}px, ${flowersFrontY.toFixed(2)}vh, 0)`,
                  }}
                >
                  <canvas
                    ref={(el) => {
                      canvasRefs.current["flowers-front"] = el;
                    }}
                    style={{ width: "100%", height: "100%", display: "block" }}
                  />
                </div>
              </div>

              <div
                className="leafs-front"
                style={{
                  transform: `translate3d(calc(${frontLeafX.toFixed(2)}% + ${(mouseOffset.x * 10).toFixed(1)}px), 0, 0) rotate(${frontLeafRot.toFixed(2)}deg) scale(${frontLeafScale.toFixed(4)})`,
                }}
              >
                <canvas
                  ref={(el) => {
                    canvasRefs.current["leafs-front"] = el;
                  }}
                  style={{ width: "100%", height: "100%", display: "block" }}
                />
              </div>

              <div className="leafs-bottom">
                <img
                  src="/sites/bambuk/images/scene/leaf-bottom-left-2.avif"
                  alt=""
                  className="leafs-bottom-left"
                  style={{
                    transform: `translate3d(${(-110 * bottomLeftPow22).toFixed(2)}vw, ${(-500 * bottomLeftPow22).toFixed(2)}vh, 0) rotate(${(-120 * bottomLeftPow36).toFixed(2)}deg) scale(${(1 + bottomLeftT).toFixed(3)})`,
                  }}
                />
                <img
                  src="/sites/bambuk/images/scene/leaf-bottom-right-2.avif"
                  alt=""
                  className="leafs-bottom-right"
                  style={{
                    transform: `translate3d(${(110 * bottomRightPow22).toFixed(2)}vw, ${(-560 * bottomRightPow22).toFixed(2)}vh, 0) rotate(${(60 * bottomRightT).toFixed(2)}deg) scale(${(1 + bottomRightT).toFixed(3)})`,
                  }}
                />
              </div>
            </div>
          )}

          <div
            className="container"
            style={
              !isMobile && containerExitY !== 0
                ? { transform: `translate3d(0, ${containerExitY.toFixed(2)}vh, 0)` }
                : undefined
            }
          >
            <div
              className="container-text flex-v col-start-7 col-span-6"
              style={
                !isMobile && textExitY !== 0
                  ? { transform: `translate3d(0, ${textExitY.toFixed(2)}vh, 0)` }
                  : undefined
              }
            >
              <div className="text-swap">
                <div
                  className="text-swap-state"
                  data-text-swap-part="a"
                  aria-hidden={showStateB}
                  style={{
                    opacity: showStateB ? 0 : 1,
                    transform: showStateB ? "translateY(-18px)" : "translateY(0)",
                    pointerEvents: showStateB ? "none" : "auto",
                  }}
                >
                  <p className="subtitle font-8">Bambuk Travel · Curated Journeys &amp; Eco-Tourism</p>
                  <h1 className="title font-2">
                    Wild Horizons
                    <br />
                    For Curious Souls
                  </h1>
                  <div className="text-swap-cta">
                    <a
                      aria-label="Plan your trip"
                      className="cta with-text toxic"
                      href="#contact-form"
                      onClick={(e) => {
                        if (onOpenContact) {
                          e.preventDefault();
                          onOpenContact();
                        }
                      }}
                    >
                      <span className="with-text">
                        <span className="with-text-col" data-text="Plan your trip">
                          Plan your trip
                        </span>
                      </span>
                    </a>
                  </div>
                </div>

                <div
                  className="text-swap-state"
                  data-text-swap-part="b"
                  aria-hidden={!showStateB}
                  style={{
                    opacity: showStateB ? 1 : 0,
                    transform: showStateB ? "translateY(0)" : "translateY(18px)",
                    pointerEvents: showStateB ? "auto" : "none",
                  }}
                >
                  <p className="title font-2">
                    Reimagining How Travelers Connect with Nature &amp; Local Culture
                  </p>
                  <p className="subtitle font-8">We craft journeys that stay with you.</p>
                </div>
              </div>
            </div>

            {isMobile && (
              <div className="panda-static">
                <div className="panda-static-spine">
                  <canvas
                    ref={mobilePandaCanvasRef}
                    style={{ width: "100%", height: "100%", display: "block" }}
                  />
                </div>
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
