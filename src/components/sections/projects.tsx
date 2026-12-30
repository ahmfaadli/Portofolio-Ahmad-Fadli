
"use client";

import React, { useMemo, useState } from "react";
import {
  ResponsiveDialog,
  ResponsiveDialogContent,
  ResponsiveDialogTrigger,
} from "../ui/responsive-dialog";
import Link from "next/link";
import { ArrowUpRight, ChevronLeft, ChevronRight, Github } from "lucide-react";
import { Button } from "../ui/button";
import { cn } from "@/lib/utils";

import projects, { Project, ProjectCategory } from "@/data/projects";
import { SectionHeader } from "./section-header";
import SectionWrapper from "../ui/section-wrapper";
import ScrollingPreview from "../scrolling-preview";

type FilterValue = "all" | ProjectCategory;

const projectCategories: { value: FilterValue; label: string }[] = [
  { value: "all", label: "All" },
  { value: "web", label: "Web Developer" },
  { value: "mobile", label: "Mobile Developer" },
  { value: "uiux", label: "UI/UX" },
  { value: "iot", label: "IoT" },
  { value: "data", label: "Data Analyst" },
];

const ProjectsSection = () => {
  const [activeCategory, setActiveCategory] = useState<FilterValue>("all");

  const filteredProjects = useMemo(
    () =>
      activeCategory === "all"
        ? projects
        : projects.filter((p) => p.category === activeCategory),
    [activeCategory]
  );

  return (
    <SectionWrapper
      id="projects"
      className="max-w-7xl mx-auto py-12 sm:py-16 md:py-20 px-4 sm:px-6 lg:px-8"
    >
      <SectionHeader id="projects" title="MY PROJECTS" />

      {/* Tab filter kategori */}
      <div className="relative z-[1] mt-8 flex flex-wrap items-center justify-center gap-2">
        {projectCategories.map((category) => {
          const active = activeCategory === category.value;
          return (
            <Button
              key={category.value}
              variant={active ? "default" : "outline"}
              size="sm"
              aria-pressed={active}
              onClick={() => setActiveCategory(category.value)}
              className={cn(
                "rounded-full px-4 sm:px-5 uppercase tracking-wider transition-all text-xs sm:text-sm",
                active
                  ? "font-semibold shadow-sm"
                  : "font-medium bg-white/50 dark:bg-zinc-900/50 backdrop-blur-sm"
              )}
            >
              {category.label}
            </Button>
          );
        })}
      </div>

      {/* Grid kartu proyek */}
      <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {filteredProjects.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </div>
    </SectionWrapper>
  );
};

/* Slider gambar di dalam popup */
const ImageSlider = ({ images, alt }: { images: string[]; alt: string }) => {
  const [index, setIndex] = useState(0);
  const [broken, setBroken] = useState<string[]>([]);

  // Gambar yang file-nya belum ada otomatis disembunyikan
  const slides = images.filter((src) => !broken.includes(src));
  const total = slides.length;
  if (total === 0) return null;

  const current = Math.min(index, total - 1);
  const go = (step: number) => setIndex((current + step + total) % total);

  const arrow =
    "absolute top-1/2 -translate-y-1/2 z-10 rounded-full border border-border bg-background/80 p-2 text-foreground backdrop-blur-sm hover:bg-background focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary";

  return (
    <div className="mb-8">
      <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-border/50 bg-muted">
        <img
          key={slides[current]}
          src={slides[current]}
          alt={`${alt} - gambar ${current + 1}`}
          onError={() => setBroken((b) => [...b, slides[current]])}
          className="h-full w-full object-cover object-top"
        />

        {total > 1 && (
          <>
            <button
              type="button"
              aria-label="Gambar sebelumnya"
              onClick={() => go(-1)}
              className={cn(arrow, "left-3")}
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              aria-label="Gambar berikutnya"
              onClick={() => go(1)}
              className={cn(arrow, "right-3")}
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </>
        )}
      </div>

      {total > 1 && (
        <div className="mt-3 flex justify-center gap-2">
          {slides.map((src, i) => (
            <button
              key={src}
              type="button"
              aria-label={`Lihat gambar ${i + 1}`}
              onClick={() => setIndex(i)}
              className={cn(
                "h-2 rounded-full transition-all",
                i === current ? "w-6 bg-primary" : "w-2 bg-muted-foreground/40"
              )}
            />
          ))}
        </div>
      )}
    </div>
  );
};

const ProjectCard = ({ project }: { project: Project }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div className="flex items-center justify-center">
      <ResponsiveDialog>
        <ResponsiveDialogTrigger className="bg-transparent flex justify-center w-full">
          <div
            className="group relative w-full max-w-[400px] rounded-lg overflow-hidden ring-1 ring-white/5"
            style={{ aspectRatio: "3/2" }}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            <ScrollingPreview
              src={project.image}
              alt={project.cardTitle}
              bg={project.image}
              isHovered={isHovered}
            />

            <div className="absolute w-full h-24 bottom-0 left-0 bg-gradient-to-t from-background via-background/80 to-transparent pointer-events-none z-10">
              <div className="flex flex-col h-full items-start justify-end p-4">
                {/* Judul pendek khusus kartu */}
                <div className="text-lg text-left [text-shadow:0_1px_4px_rgba(0,0,0,0.6)]">
                  {project.cardTitle}
                </div>
                <div className="text-xs label-caps bg-primary text-primary-foreground rounded-lg w-fit px-2">
                  {project.cardCategory}
                </div>
              </div>
            </div>
          </div>
        </ResponsiveDialogTrigger>

        <ResponsiveDialogContent className="w-full max-w-full md:max-w-4xl h-[90dvh] md:h-[85vh] !flex flex-col overflow-hidden p-0 gap-0">
          {/* Header popup */}
          <div className="shrink-0 border-b border-border bg-background/80 backdrop-blur-sm px-4 py-4 md:px-8 md:py-5">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
              {/* Judul lengkap khusus popup */}
              <h3 className="font-display text-lg md:text-2xl font-bold text-foreground tracking-tight break-words min-w-0">
                {project.title}
              </h3>

              <div className="flex shrink-0 items-center gap-2">
                {/* Tombol GitHub hanya muncul jika URL tersedia */}
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex w-fit items-center gap-2 border border-border text-foreground text-sm font-medium px-4 py-1.5 rounded-full hover:bg-muted transition-colors"
                  >
                    <Github className="w-3.5 h-3.5" />
                    GitHub
                  </a>
                )}

                {/* Tombol Visit Project membuka tab baru */}
                {project.to !== "#" && (
                  <Link
                    href={project.to}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex w-fit items-center gap-2 bg-primary text-primary-foreground text-sm font-medium px-4 py-1.5 rounded-full hover:bg-primary/80 transition-colors"
                  >
                    Visit Project
                    <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </Link>
                )}
              </div>
            </div>
          </div>

          {/* Konten scroll */}
          <div
            data-lenis-prevent
            className="flex-1 min-h-0 overflow-y-auto overflow-x-hidden overscroll-contain touch-pan-y [-webkit-overflow-scrolling:touch]"
          >
            <div className="px-4 py-6 md:px-8 md:py-8 pb-16 break-words text-left">
              <ImageSlider images={project.images} alt={project.title} />

              <span className="text-xs label-caps text-muted-foreground border border-border rounded-full px-3 py-0.5">
                {project.cardCategory}
              </span>
              <p className="mt-4 text-sm md:text-base leading-relaxed text-muted-foreground">
                {project.desc}
              </p>

              {project.tech.length > 0 && (
                <>
                  <h4 className="mt-8 mb-3 text-lg font-bold text-foreground">
                    Tech stack
                  </h4>
                  <ul className="flex flex-wrap gap-2">
                    {project.tech.map((item) => (
                      <li
                        key={item}
                        className="rounded-full bg-muted px-3 py-1 text-sm text-foreground"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </div>
          </div>
        </ResponsiveDialogContent>
      </ResponsiveDialog>
    </div>
  );
};

export default ProjectsSection;
