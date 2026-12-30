
"use client";

import { SectionHeader } from "./section-header";
import { Badge } from "../ui/badge";
import { cn } from "@/lib/utils";
import SectionWrapper from "../ui/section-wrapper";
import { motion } from "motion/react";
import { usePreloader } from "../preloader";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { experiences, Experience } from "@/data/experiences";

const ExperienceSection = () => {
  return (
    <SectionWrapper className="flex flex-col items-center justify-center py-12 sm:py-16 md:py-20">
      <div className="w-full max-w-4xl px-4 sm:px-6 md:px-8 mx-auto">
        <SectionHeader
          id="experience"
          title="EXPERIENCE"
          desc="My professional journey."
        />

        <div className="flex flex-col gap-8 md:gap-12 relative z-[1]">
          {/* Timeline Connector */}
          <div className="absolute left-8 md:left-1/2 top-4 bottom-4 w-px bg-border hidden md:block -translate-x-1/2" />

          {experiences.map((experience, index) => (
            <div
              key={`${experience.title}-${index}`}
              className="relative"
            >
              <ExperienceCard
                experience={experience}
                index={index}
              />
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
};

const ExperienceCard = ({
  experience,
  index,
}: {
  experience: Experience;
  index: number;
}) => {
  const { isLoading } = usePreloader();

  return (
    <motion.div
      key={isLoading ? "static" : "reveal"}
      initial={isLoading ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.4,
        delay: index * 0.1,
        ease: "easeOut",
      }}
      viewport={{ once: true, margin: "-50px" }}
    >
      <Card
        className={cn(
          "group bg-card text-card-foreground border-border",
          "hover:border-primary/20 transition-colors duration-300",
          "shadow-sm hover:shadow-md"
        )}
      >
        <CardHeader className="pb-3">
          <div className="flex items-start justify-between gap-3">
            {/* Foto dan informasi Experience */}
            <div className="flex items-center gap-3 md:gap-4 min-w-0 flex-1">
              {/* Foto kegiatan */}
              <div className="shrink-0 w-12 h-12 sm:w-16 sm:h-16 md:w-20 md:h-20 overflow-hidden rounded-lg border border-border/70 bg-secondary shadow-sm">
                <img
                  src={experience.image}
                  alt={`Foto kegiatan ${experience.title}`}
                  loading="lazy"
                  className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-110"
                />
              </div>

              {/* Judul dan deskripsi */}
              <div className="min-w-0 space-y-1">
                <CardTitle className="text-base sm:text-lg md:text-xl font-bold tracking-tight leading-snug">
                  {experience.title}
                </CardTitle>

                <p className="text-xs md:text-sm text-muted-foreground leading-relaxed">
                  {experience.description}
                </p>
              </div>
            </div>

            {/* Tahun - Tetap di kanan */}
            <div className="shrink-0 flex items-center gap-1.5 sm:gap-2 pt-1">
              <span className="size-2 rounded-full bg-emerald-500 hidden sm:inline-block" />

              <span className="font-mono text-[10px] sm:text-xs font-medium text-muted-foreground tabular-nums whitespace-nowrap">
                {experience.year}
              </span>
            </div>
          </div>
        </CardHeader>

        <CardContent className="pt-0">
          {/* Skills */}
          <div className="flex flex-wrap gap-2">
            {experience.skills.map((skill, skillIndex) => (
              <Badge
                key={`${skill}-${skillIndex}`}
                variant="outline"
                className="gap-1.5 text-xs label-caps text-muted-foreground bg-secondary/30 border-transparent"
              >
                {skill}
              </Badge>
            ))}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default ExperienceSection;
