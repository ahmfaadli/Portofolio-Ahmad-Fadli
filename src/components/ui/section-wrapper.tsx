
"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useScroll,
  useTransform,
} from "motion/react";
import { cn } from "@/lib/utils";
import { usePerfProfile } from "@/hooks/use-perf-profile";

interface SectionWrapperProps
  extends React.HTMLAttributes<HTMLElement> {
  children: React.ReactNode;
}

const SectionWrapper = ({
  id,
  className,
  children,
  ...props
}: SectionWrapperProps) => {
  const { reducedMotion } = usePerfProfile();

  const containerRef = useRef<HTMLElement>(null);

  const [isMobile, setIsMobile] = useState(false);
  const [sectionHeight, setSectionHeight] = useState(0);
  const [viewportHeight, setViewportHeight] = useState(0);

  // Deteksi ukuran layar dan perubahan tinggi section.
  // ResizeObserver memastikan perubahan jumlah sertifikat
  // setelah filter atau tombol Lihat Semua ikut diperhitungkan.
  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 767px)");

    const updateViewport = () => {
      setIsMobile(mediaQuery.matches);
      setViewportHeight(window.innerHeight);
    };

    updateViewport();

    mediaQuery.addEventListener("change", updateViewport);
    window.addEventListener("resize", updateViewport);

    const section = containerRef.current;

    let resizeObserver: ResizeObserver | null = null;

    if (section) {
      const updateSectionHeight = () => {
        setSectionHeight(section.getBoundingClientRect().height);
      };

      updateSectionHeight();

      resizeObserver = new ResizeObserver(() => {
        updateSectionHeight();
      });

      resizeObserver.observe(section);
    }

    return () => {
      mediaQuery.removeEventListener("change", updateViewport);
      window.removeEventListener("resize", updateViewport);
      resizeObserver?.disconnect();
    };
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  // Desktop tetap menggunakan pengaturan animasi sebelumnya.
  //
  // Mobile:
  // Titik awal fade-out dihitung berdasarkan posisi ketika
  // bagian akhir section mencapai tengah layar.
  //
  // Perhitungan otomatis menyesuaikan tinggi section,
  // termasuk ketika jumlah sertifikat berubah.

  const mobileFadeStart =
    sectionHeight > 0 && viewportHeight > 0
      ? (sectionHeight + viewportHeight / 2) /
        (sectionHeight + viewportHeight)
      : 0.88;

  const opacity = useTransform(
    scrollYProgress,
    isMobile
      ? [0, 0.12, mobileFadeStart, 1]
      : [0, 0.12, 0.88, 1],
    [0, 1, 1, 0]
  );

  return (
    <section
      id={id}
      ref={containerRef}
      className={cn("relative", className)}
      {...props}
    >
      <motion.div
        style={{
          opacity: reducedMotion ? 1 : opacity,
        }}
        className="w-full h-full"
      >
        {children}
      </motion.div>
    </section>
  );
};

export default SectionWrapper;