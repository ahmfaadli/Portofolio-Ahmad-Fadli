
"use client";

import { useMemo, useState } from "react";
import SectionWrapper from "../ui/section-wrapper";
import { SectionHeader } from "./section-header";
import {
  Award,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  X,
} from "lucide-react";
import { Button } from "../ui/button";
import { cn } from "@/lib/utils";

import {
  certificates,
  categories,
  INITIAL_VISIBLE,
  allCategoryPriority,
  type Certificate,
} from "@/data/certificates";

type CategoryValue = "all" | "pelatihan" | "experience";

const CertificatesSection = () => {
  const [activeCategory, setActiveCategory] =
    useState<CategoryValue>("all");

  const [showAll, setShowAll] = useState(false);

  const [selectedCert, setSelectedCert] =
    useState<Certificate | null>(null);

  // Filter dan pengurutan sertifikat
  const filteredCerts = useMemo(() => {
    const filtered =
      activeCategory === "all"
        ? [...certificates]
        : certificates.filter(
            (cert) => cert.category === activeCategory
          );

    if (activeCategory === "all") {
      const priorityMap = new Map(
        allCategoryPriority.map((title, index) => [
          title,
          index,
        ])
      );

      filtered.sort((a, b) => {
        const priorityA =
          priorityMap.get(a.title) ?? Infinity;

        const priorityB =
          priorityMap.get(b.title) ?? Infinity;

        return priorityA - priorityB;
      });
    }

    return filtered;
  }, [activeCategory]);

  const visibleCerts = showAll
    ? filteredCerts
    : filteredCerts.slice(0, INITIAL_VISIBLE);

  const handleCategoryChange = (category: CategoryValue) => {
    setActiveCategory(category);
    setShowAll(false);
  };

  return (
    <SectionWrapper
      id="certificates"
      className="max-w-7xl mx-auto py-12 sm:py-16 md:py-20 px-4 sm:px-6 lg:px-8"
    >
      <SectionHeader
        id="certificates"
        title="CERTIFICATES"
        desc="Sertifikasi kompetensi, pelatihan, dan pengalaman organisasi."
      />

      {/* Tab Filter Kategori */}
      <div className="relative z-[1] mt-8 flex flex-wrap items-center justify-center gap-2">
        {categories.map((category) => (
          <Button
            key={category.value}
            variant={
              activeCategory === category.value
                ? "default"
                : "outline"
            }
            size="sm"
            onClick={() =>
              handleCategoryChange(
                category.value as CategoryValue
              )
            }
            className={cn(
              "rounded-full px-4 sm:px-5 uppercase tracking-wider transition-all text-xs sm:text-sm",
              activeCategory === category.value
                ? "font-semibold shadow-sm"
                : "font-medium bg-white/50 dark:bg-zinc-900/50 backdrop-blur-sm"
            )}
          >
            {category.label}
          </Button>
        ))}
      </div>

      {/* Grid Kartu Sertifikat */}
      <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        {visibleCerts.map((cert, index) => (
          <div
            key={`${cert.title}-${cert.category}-${index}`}
            onClick={() => setSelectedCert(cert)}
            role="button"
            tabIndex={0}
            onKeyDown={(event) => {
              if (
                event.key === "Enter" ||
                event.key === " "
              ) {
                event.preventDefault();
                setSelectedCert(cert);
              }
            }}
            className="group cursor-pointer rounded-xl border border-slate-200 dark:border-zinc-800 bg-white/60 dark:bg-zinc-900/60 backdrop-blur-md overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-slate-400 dark:hover:border-zinc-600 shadow-sm flex flex-col"
          >
            {/* Preview Gambar */}
            <div className="relative aspect-[16/11] w-full overflow-hidden bg-zinc-800">
              <img
                src={cert.images[0]}
                alt={cert.title}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
              />

              {/* Overlay Hover */}
              <div className="absolute inset-0 bg-black/45 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <span className="flex items-center gap-2 rounded-full bg-white/95 px-4 py-1.5 text-xs font-semibold text-black shadow">
                  <ExternalLink size={14} />
                  Lihat Sertifikat
                </span>
              </div>

              {/* Jumlah halaman */}
              {cert.images.length > 1 && (
                <span className="absolute top-3 right-3 rounded-full bg-black/65 backdrop-blur-sm px-3 py-1 text-[11px] font-medium text-white">
                  {cert.images.length} Halaman
                </span>
              )}
            </div>

            {/* Informasi Sertifikat */}
            <div className="p-4 flex-1 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-zinc-400 mb-1.5">
                  <span className="flex items-center gap-1.5 min-w-0">
                    <Award
                      size={14}
                      className="text-amber-500 shrink-0"
                    />
                    <span className="truncate">
                      Sertifikat
                    </span>
                  </span>

                  <span className="shrink-0 rounded-full bg-slate-200/70 dark:bg-zinc-800 px-2.5 py-0.5 text-[11px] label-caps">
                    {cert.category === "pelatihan"
                      ? "Pelatihan"
                      : "Experience"}
                  </span>
                </div>

                <h3 className="font-bold text-base text-slate-800 dark:text-zinc-100 leading-snug line-clamp-2">
                  {cert.title}
                </h3>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Tombol Lihat Semua / Ringkas */}
      {filteredCerts.length > INITIAL_VISIBLE && (
        <div className="mt-10 flex justify-center">
          <Button
            variant="outline"
            onClick={() => setShowAll(!showAll)}
            className="rounded-full px-6 bg-white/60 dark:bg-zinc-900/60 backdrop-blur-md"
          >
            {showAll ? (
              <span className="flex items-center gap-2">
                <ChevronUp size={16} />
                Tampilkan Lebih Sedikit
              </span>
            ) : (
              <span className="flex items-center gap-2">
                <ChevronDown size={16} />
                Lihat Semua ({filteredCerts.length} Sertifikat)
              </span>
            )}
          </Button>
        </div>
      )}

      {/* Modal Preview Gambar */}
      {selectedCert && (
        <div
          onClick={() => setSelectedCert(null)}
          className="fixed inset-0 z-[2000] flex items-end sm:items-center justify-center bg-black/80 backdrop-blur-sm p-0 sm:p-4"
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className="relative w-full sm:max-w-4xl max-h-[92svh] sm:max-h-[90vh] rounded-t-2xl sm:rounded-2xl border border-zinc-700 bg-zinc-900 p-3 sm:p-4 shadow-2xl flex flex-col"
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between mb-3 gap-3 sm:gap-4 shrink-0">
              <div className="min-w-0">
                <h4 className="font-bold text-white text-base sm:text-lg truncate">
                  {selectedCert.title}
                </h4>

                <p className="text-xs text-zinc-400">
                  {selectedCert.category === "pelatihan"
                    ? "Pelatihan"
                    : "Experience"}
                  {" • "}
                  {selectedCert.images.length}{" "}
                  {selectedCert.images.length > 1
                    ? "Halaman Sertifikat"
                    : "Sertifikat"}
                </p>
              </div>

              <Button
                variant="ghost"
                size="icon"
                onClick={() => setSelectedCert(null)}
                className="text-zinc-400 hover:text-white shrink-0"
              >
                <X size={20} />
              </Button>
            </div>

            {/* Semua Gambar Sertifikat */}
            <div className="min-h-0 max-h-[76svh] sm:max-h-[75vh] overflow-y-auto rounded-lg bg-black/40 p-2 space-y-4">
              {selectedCert.images.map((image, index) => (
                <div
                  key={`${image}-${index}`}
                  className="w-full flex flex-col items-center"
                >
                  {selectedCert.images.length > 1 && (
                    <p className="text-xs text-zinc-400 mb-2 self-start">
                      Halaman {index + 1} dari{" "}
                      {selectedCert.images.length}
                    </p>
                  )}

                  <img
                    src={image}
                    alt={`${selectedCert.title} - Halaman ${index + 1}`}
                    className="w-full h-auto object-contain rounded-md"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </SectionWrapper>
  );
};

export default CertificatesSection;