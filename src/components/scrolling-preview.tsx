
"use client";

import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { usePerfProfile } from "@/hooks/use-perf-profile";

// Pan speed (CSS px/sec). Higher value = faster scroll.
const PAN_SPEED = 120;

// A page only pans if it overflows the frame by at least this fraction.
const MIN_SCROLL_OVERFLOW = 0.2;

// Neutral wallpaper when a card has no bg.
const FALLBACK_BG = "linear-gradient(135deg, #1e293b, #0f172a)";

/**
 * Card preview:
 * A sharp screenshot floating over a dark transparent glass wallpaper.
 * Tall landing pages pan on hover and smoothly return to top.
 */
const ScrollingPreview = ({
  src,
  alt,
  bg,
  isHovered = false,
}: {
  src: string;
  alt: string;
  bg?: string;
  isHovered?: boolean;
}) => {
  const { reducedMotion: reduceMotion } = usePerfProfile();
  const viewportRef = useRef<HTMLDivElement>(null);
  const [scrollPx, setScrollPx] = useState(0);
  const [bgReady, setBgReady] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const img = new window.Image();

    const compute = () => {
      const vp = viewportRef.current;

      if (cancelled || !vp || !img.naturalWidth) return;

      const ratio = img.naturalHeight / img.naturalWidth;
      const displayedHeight = vp.clientWidth * ratio;
      const overflow = displayedHeight - vp.clientHeight;

      setScrollPx(
        overflow > vp.clientHeight * MIN_SCROLL_OVERFLOW
          ? overflow
          : 0
      );
    };

    img.onload = compute;
    img.src = src;

    if (img.complete) compute();

    window.addEventListener("resize", compute);

    return () => {
      cancelled = true;
      window.removeEventListener("resize", compute);
    };
  }, [src]);

  // Preload wallpaper image.
  useEffect(() => {
    if (!bg) {
      setBgReady(false);
      return;
    }

    let cancelled = false;
    const img = new window.Image();

    img.onload = () => !cancelled && setBgReady(true);
    img.onerror = () => !cancelled && setBgReady(false);

    img.src = bg;

    return () => {
      cancelled = true;
    };
  }, [bg]);

  const scrolls = scrollPx > 0;
  const animate = !reduceMotion && scrolls;
  const pan = scrollPx / PAN_SPEED;

  return (
    <div
      className="pointer-events-none absolute inset-0"
      role="img"
      aria-label={alt}
    >
      {/* Dark Transparent Glass Wallpaper */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          overflow: "hidden",
          background: "transparent",
        }}
      >
        {/* Blurred duplicate image */}
        <div
          style={{
            position: "absolute",
            inset: "-12px",
            backgroundImage: bgReady && bg
              ? `url("${bg}")`
              : FALLBACK_BG,
            backgroundSize: "cover",
            backgroundPosition: "center",
            filter: "blur(12px) brightness(0.65) saturate(0.85)",
            transform: "scale(1.05)",
            opacity: 0.30,
          }}
        />

        {/* Dark Glass Overlay */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: `
              linear-gradient(
                135deg,
                rgba(8, 15, 30, 0.42) 0%,
                rgba(10, 18, 35, 0.52) 45%,
                rgba(3, 8, 20, 0.62) 100%
              )
            `,
            backdropFilter: "blur(4px)",
            WebkitBackdropFilter: "blur(4px)",
            border: "1px solid rgba(255,255,255,0.16)",
            boxShadow: `
              inset 0 1px 2px rgba(255,255,255,0.14),
              inset 0 -1px 3px rgba(255,255,255,0.04)
            `,
          }}
        />
      </div>

      {/* Floating Screenshot Panel */}
      <div
        ref={viewportRef}
        className="sp-shot"
        style={{
          position: "absolute",
          left: 22,
          right: 22,
          top: 20,
          bottom: 0,
          overflow: "hidden",
          borderRadius: 10,
          boxShadow:
            "0 24px 50px -12px rgba(8,20,55,0.45), 0 8px 18px -8px rgba(8,20,55,0.35)",
          border: "1px solid rgba(255,255,255,0.20)",
        }}
      >
        <motion.div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage: `url("${src}")`,
            backgroundSize: scrolls ? "100% auto" : "cover",
            backgroundRepeat: "no-repeat",
            backgroundPosition: scrolls ? "50% 0%" : "center",
          }}
          animate={
            animate
              ? {
                  backgroundPosition: isHovered
                    ? "50% 100%"
                    : "50% 0%",
                }
              : {
                  backgroundPosition: scrolls
                    ? "50% 0%"
                    : "center",
                }
          }
          transition={
            animate
              ? {
                  duration: isHovered
                    ? pan
                    : Math.min(Math.max(pan * 0.35, 0.4), 0.75),
                  ease: isHovered
                    ? "linear"
                    : [0.25, 1, 0.5, 1],
                }
              : { duration: 0 }
          }
        />
      </div>
    </div>
  );
};

export default ScrollingPreview;