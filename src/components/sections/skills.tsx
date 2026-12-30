"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SectionWrapper from "../ui/section-wrapper";
import { SectionHeader } from "./section-header";
import { SKILLS } from "@/data/constants";
import { cn } from "@/lib/utils";

/* ---------- Pengaturan animasi (silakan diubah) ---------- */
const FALL_X = 220; // jarak datang dari kanan (px)
const FALL_Y = -420; // jarak datang dari atas (px)
const FALL_DURATION = 900; // lama jatuh per kartu (ms)
const STAGGER = 70; // jeda antar kartu (ms)
const REPLAY = true; // ulangi animasi saat section di-scroll lagi

// Sudut ekor mengikuti arah datang meteor
const TAIL_ANGLE = (Math.atan2(FALL_Y, FALL_X) * 180) / Math.PI;

/**
 * Kartu skill tetap terlihat walaupun JavaScript gagal
 * atau pengguna memilih reduced motion. Animasi hanya tambahan.
 */
const SkillsSection = () => {
  const listRef = useRef<HTMLUListElement>(null);
  const skills = Object.values(SKILLS);

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });

    return () => cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const items = Array.from(list.querySelectorAll<HTMLLIElement>("li"));
    items.forEach((item) => (item.dataset.meteor = "armed"));

    const observer = new IntersectionObserver(
      (entries) => {
        // Urutan jeda dihitung dari kartu yang muncul bersamaan,
        // sehingga tetap rapi di 2, 3, 4, maupun 5 kolom
        let order = 0;

        entries.forEach((entry) => {
          const item = entry.target as HTMLLIElement;

          if (entry.intersectionRatio >= 0.2) {
            if (item.dataset.meteor === "armed") {
              item.style.setProperty("--delay", `${order++ * STAGGER}ms`);
              item.dataset.meteor = "play";
            }
            if (!REPLAY) observer.unobserve(item);
          } else if (!entry.isIntersecting && REPLAY) {
            item.dataset.meteor = "armed";
          }
        });
      },
      { threshold: [0, 0.2] }
    );

    items.forEach((item) => observer.observe(item));

    return () => {
      observer.disconnect();
      items.forEach((item) => delete item.dataset.meteor);
    };
  }, []);

  return (
    <SectionWrapper
      id="skills"
      className="flex w-full flex-col justify-center py-12 sm:py-16 md:py-24"
    >
      <style>{meteorStyles}</style>

      <SectionHeader
        id="skills"
        title="TECH STACK"
        desc="Tools I build with"
        className="mb-14"
      />

      {/* overflow-clip mencegah scroll horizontal saat meteor datang — hanya mengelilingi kartu meteor, bukan SectionHeader */}
      <div className="relative z-[1] w-full overflow-clip">
        {/* flex + justify-center agar baris terakhir berada di tengah */}
        <ul
          ref={listRef}
          className="relative mx-auto flex w-full max-w-5xl flex-wrap justify-center gap-2 sm:gap-3 md:gap-4 px-4 py-2"
        >
          {skills.map((skill) => (
            <li
              key={skill.name}
              className="skill-item pointer-events-auto relative w-[calc(50%-0.25rem)] sm:w-[calc(33.333%-0.5rem)] md:w-[calc(25%-0.75rem)] lg:w-[calc(20%-0.8rem)]"
              style={{ "--skill": skill.color } as CSSProperties}
            >
              <div className="skill-meteor relative h-full">
                {/* Ekor di luar kartu agar tidak terpotong */}
                <span
                  aria-hidden="true"
                  className="skill-tail"
                  style={{ transform: `rotate(${TAIL_ANGLE}deg)` }}
                />

                <div
                  className={cn(
                    "relative flex h-full flex-col items-center justify-center gap-2 sm:gap-3 rounded-2xl p-3 sm:p-4 md:p-5",
                    "border border-border/60 bg-secondary/20 backdrop-blur-sm"
                  )}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={skill.icon}
                    alt=""
                    width={44}
                    height={44}
                    loading="lazy"
                    className="size-7 sm:size-8 object-contain md:size-11"
                  />

                  <span className="text-center text-[10px] sm:text-xs label-caps text-foreground/80 md:text-sm">
                    {skill.label}
                  </span>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </SectionWrapper>
  );
};

const meteorStyles = `
  .skill-tail {
    position: absolute;
    left: 50%;
    top: 50%;
    width: 170px;
    height: 3px;
    margin-top: -1.5px;
    border-radius: 999px;
    transform-origin: left center;
    background: linear-gradient(90deg, var(--skill), transparent);
    filter: drop-shadow(0 0 6px var(--skill));
    pointer-events: none;
    opacity: 0;
  }

  .skill-item[data-meteor="armed"] .skill-meteor {
    opacity: 0;
  }

  .skill-item[data-meteor="play"] {
    z-index: 10;
  }

  .skill-item[data-meteor="play"] .skill-meteor {
    animation: meteor-fall ${FALL_DURATION}ms cubic-bezier(0.55, 0.05, 0.75, 0.6) var(--delay, 0ms) both;
  }

  .skill-item[data-meteor="play"] .skill-meteor > .skill-tail {
    animation: meteor-tail ${FALL_DURATION + 200}ms linear var(--delay, 0ms) both;
  }

  @keyframes meteor-fall {
    from { opacity: 0; transform: translate3d(${FALL_X}px, ${FALL_Y}px, 0) scale(0.5); }
    15%  { opacity: 1; }
    to   { opacity: 1; transform: translate3d(0, 0, 0) scale(1); }
  }

  @keyframes meteor-tail {
    0%   { opacity: 0; }
    15%  { opacity: 1; }
    75%  { opacity: 0.8; }
    100% { opacity: 0; }
  }
`;

export default SkillsSection;