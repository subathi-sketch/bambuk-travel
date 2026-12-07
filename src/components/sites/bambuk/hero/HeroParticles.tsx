"use client";

import { useEffect, useRef } from "react";
import type { MutableRefObject } from "react";
import { HERO_INITIAL_FISH } from "./heroConfig";

interface HeroParticlesProps {
  scrollProgressRef: MutableRefObject<number>;
  fishCanvasRefs: MutableRefObject<Record<string, HTMLCanvasElement | null>>;
}

export function HeroParticles({ scrollProgressRef, fishCanvasRefs }: HeroParticlesProps) {
  const firefliesCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const fishesCanvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    let rafId = 0;

    const fireflies = Array.from({ length: 34 }, (_, i) => ({
      x: ((i * 73) % 100) / 100,
      y: ((i * 41) % 100) / 100,
      r: 1.2 + (i % 3) * 0.9,
      vx: ((i % 5) - 2) * 0.008,
      vy: -0.01 - (i % 4) * 0.005,
      phase: i * 0.7,
    }));

    const fishes = HERO_INITIAL_FISH.map((f) => ({ ...f }));
    let last = performance.now() / 1000;

    const tick = () => {
      const now = performance.now() / 1000;
      const dt = Math.min(0.05, now - last);
      last = now;
      const p = scrollProgressRef.current;

      const ffCanvas = firefliesCanvasRef.current;
      if (ffCanvas) {
        const w = ffCanvas.clientWidth || 1440;
        const h = ffCanvas.clientHeight || 900;
        if (ffCanvas.width !== w || ffCanvas.height !== h) {
          ffCanvas.width = w;
          ffCanvas.height = h;
        }
        const ctx = ffCanvas.getContext("2d");
        if (ctx) {
          ctx.clearRect(0, 0, w, h);
          for (const f of fireflies) {
            f.x = (f.x + f.vx * dt + 1) % 1;
            f.y = (f.y + f.vy * dt + 1) % 1;
            const alpha = 0.25 + 0.55 * Math.abs(Math.sin(now * 1.4 + f.phase));
            ctx.fillStyle =
              p > 0.13
                ? `rgba(255, 224, 150, ${alpha.toFixed(2)})`
                : `rgba(255, 252, 230, ${alpha.toFixed(2)})`;
            ctx.beginPath();
            ctx.arc(f.x * w, f.y * h, f.r, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }

      const fishCanvas = fishesCanvasRef.current;
      if (fishCanvas) {
        const w = fishCanvas.clientWidth || 1440;
        const h = fishCanvas.clientHeight || 900;
        if (fishCanvas.width !== w || fishCanvas.height !== h) {
          fishCanvas.width = w;
          fishCanvas.height = h;
        }
        const ctx = fishCanvas.getContext("2d");
        if (ctx) {
          ctx.clearRect(0, 0, w, h);
          const fishOpacity =
            p < 0.13 ? 0 : p < 0.2 ? (p - 0.13) / 0.07 : p > 0.85 ? 1 - (p - 0.85) / 0.15 : 1;

          if (fishOpacity > 0.01) {
            ctx.save();
            ctx.globalAlpha = fishOpacity * 0.95;
            for (const fish of fishes) {
              fish.x += fish.speed * fish.dir * dt;
              if (fish.dir === 1 && fish.x > 1.18) fish.x = -0.18;
              if (fish.dir === -1 && fish.x < -0.18) fish.x = 1.18;

              const srcCanvas = fishCanvasRefs.current[fish.fishId];
              if (!srcCanvas || srcCanvas.width === 0 || srcCanvas.height === 0) continue;

              const drawW = (fish.widthVw / 100) * w;
              const drawH = drawW * (srcCanvas.height / srcCanvas.width);
              const px = fish.x * w;
              const py = fish.y * h + Math.sin(now * 1.8 + fish.phase) * 8;
              const tilt = (fish.tiltDeg * Math.PI) / 180;

              ctx.save();
              ctx.translate(px, py);
              ctx.scale(fish.dir, 1);
              ctx.rotate(tilt);
              ctx.drawImage(srcCanvas, -drawW / 2, -drawH / 2, drawW, drawH);
              ctx.restore();
            }
            ctx.restore();
          }
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [scrollProgressRef, fishCanvasRefs]);

  return (
    <>
      <canvas
        ref={firefliesCanvasRef}
        className="fireflies"
        style={{ width: "100%", height: "100%", pointerEvents: "none" }}
      />
      <div className="fishes-wrapper">
        <canvas
          ref={fishesCanvasRef}
          style={{ width: "100%", height: "100%", pointerEvents: "none" }}
        />
        {/* Hidden Spine render targets for the 3 koi species */}
        {(["fish1", "fish2", "fish3"] as const).map((id) => (
          <canvas
            key={id}
            ref={(el) => {
              fishCanvasRefs.current[id] = el;
            }}
            aria-hidden="true"
            style={{ display: "none" }}
          />
        ))}
      </div>
    </>
  );
}
