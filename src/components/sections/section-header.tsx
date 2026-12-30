"use client";

import { cn } from "@/lib/utils";
import Link from "next/link";
import { BoxReveal } from "../reveal-animations";
import { ReactNode } from "react";
import { motion } from "motion/react";
import { usePerfProfile } from "@/hooks/use-perf-profile";

/**
 * SectionHeader — judul section dengan perilaku sticky.
 *
 * Mekanisme tiga fase:
 *   FASE A — Judul muncul dengan animasi fade+slide saat pertama kali masuk viewport (whileInView, sekali).
 *   FASE B — Judul bertahan di posisi atas (position:sticky) selama konten section bergerak naik.
 *            sticky bekerja native selama parent <section> masih dalam viewport —
 *            tidak perlu JavaScript, tidak ada scroll-driven transform yang membuatnya bergerak terus.
 *   FASE C — Saat batas bawah parent <section> terlewati, sticky berhenti secara alami
 *            dan judul ikut terbawa naik bersama alur perpindahan section.
 *
 * Prasyarat agar sticky bekerja:
 *   1. Tidak ada overflow:hidden/clip/auto pada ancestor antara <section> dan judul ini.
 *   2. Tidak ada CSS transform pada ancestor langsung (SectionWrapper sudah diperbaiki: scale dihapus).
 *   3. Parent <section> harus memiliki tinggi yang cukup (lebih tinggi dari judul + konten).
 *
 * top disetel ke 68px agar judul tidak tertutup navbar Dynamic Island (~56px) + sedikit ruang.
 * Gunakan prop className untuk override jika section tertentu membutuhkan offset berbeda.
 */
export const SectionHeader = ({
  id,
  title,
  desc,
  className,
}: {
  id: string;
  title: string | ReactNode;
  desc?: string;
  className?: string;
}) => {
  const { reducedMotion } = usePerfProfile();

  return (
    /*
     * Wrapper sticky. z-0 agar judul berada di BAWAH konten secara visual —
     * konten section diberi z-[1] sehingga naik ke atas judul saat melewatinya.
     * mb-* memberi ruang antara judul dan konten — ini juga mengontrol kapan konten
     * mulai "lewat di bawah" judul. Nilai mb-48/mb-64 dipertahankan agar layout tidak berubah.
     */
    <div
      className={cn(
        "sticky z-0",
        "top-[68px]",
        "mb-48 md:mb-64",
        className
      )}
    >
      <motion.div
        initial={reducedMotion ? false : { opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={
          reducedMotion
            ? { duration: 0 }
            : { duration: 0.55, ease: [0.16, 1, 0.3, 1] }
        }
      >
        <Link href={`#${id}`}>
          <BoxReveal width="100%">
            <h2
              className={cn(
                "text-3xl sm:text-4xl md:text-5xl lg:text-7xl text-center font-bold",
                "text-foreground leading-tight"
              )}
            >
              {title}
            </h2>
          </BoxReveal>
        </Link>
        {desc && (
          <p className="mx-auto line-clamp-4 max-w-3xl font-normal text-sm sm:text-base text-center text-muted-foreground px-4 mt-1">
            {desc}
          </p>
        )}
      </motion.div>
    </div>
  );
};
