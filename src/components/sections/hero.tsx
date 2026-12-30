import { cn } from "@/lib/utils";
import Link from "next/link";
import React from "react";
import { Button } from "../ui/button";
import { ExternalLink, ArrowDown } from "lucide-react";
import { usePreloader } from "../preloader";
import { BlurIn, BoxReveal } from "../reveal-animations";
import ScrollDownIcon from "../scroll-down-icon";

import SectionWrapper from "../ui/section-wrapper";

const Blur = ({
  animate,
  delay,
  children,
}: {
  animate: boolean;
  delay: number;
  children: React.ReactNode;
}) =>
  animate ? <BlurIn delay={delay}>{children}</BlurIn> : <div>{children}</div>;

const Box = ({
  animate,
  delay,
  children,
}: {
  animate: boolean;
  delay: number;
  children: React.JSX.Element;
}) =>
  animate ? (
    <BoxReveal delay={delay} width="100%">
      {children}
    </BoxReveal>
  ) : (
    <div style={{ width: "100%" }}>{children}</div>
  );

const HeroSection = () => {
  const { isLoading } = usePreloader();

  return (
    <SectionWrapper
      id="hero"
      className={cn("relative w-full min-h-screen overflow-hidden")}
    >
      <div className="grid min-h-screen w-full grid-cols-1 items-center gap-6 md:grid-cols-2 md:gap-10">

        {/* FOTO - Di atas pada mobile, kanan pada desktop */}
        <div
          className={cn(
            "order-1 col-span-1 flex items-center justify-center",
            "px-6 pt-24 pb-2 sm:px-10",
            "md:order-2 md:justify-end md:px-10 md:py-16",
            "lg:px-16 xl:px-20"
          )}
        >
          <Blur animate={!isLoading} delay={1.2}>
            <div className="flex w-full items-center justify-center md:justify-end">
              <img
                src="/assets/Hero-img.webp"
                alt="Ahmad Fadli"
                width="520"
                height="520"
                fetchPriority="high"
                loading="eager"
                decoding="async"
                className={cn(
                  "w-[280px] select-none object-contain",
                  "sm:w-[360px] md:w-[380px]",
                  "lg:w-[460px] xl:w-[520px]"
                )}
              />
            </div>
          </Blur>
        </div>

        {/* TEXT - Di bawah foto pada mobile, kiri pada desktop */}
        <div
          className={cn(
            "order-2 z-[2] col-span-1 flex flex-col justify-center",
            "items-center text-center md:order-1 md:items-start md:text-left",
            "px-6 pt-4 pb-16 sm:px-10",
            "md:px-10 md:py-16",
            "lg:px-16 xl:px-20"
          )}
        >
          <div className="flex w-full max-w-xl flex-col">
            <Blur animate={!isLoading} delay={0.5}>
              <h1
                style={{ fontSize: "clamp(3rem, 5.2vw, 5rem)" }}
                className={cn(
                  "my-2 leading-tight text-slate-800 dark:text-white",
                  "font-bold cursor-default text-edge-outline font-display"
                )}
              >
                Hi, Saya
                <br />
                Ahmad Fadli
              </h1>
            </Blur>

            <Blur animate={!isLoading} delay={1}>
              <p
                className={cn(
                  "mt-5 max-w-xl font-normal leading-relaxed",
                  "text-slate-600 dark:text-zinc-400",
                  "text-base sm:text-lg md:text-xl"
                )}
              >
                An individual who has an interest in the development and
                creation of valuable digital works.
              </p>
            </Blur>

            <div className="mt-8 flex w-full flex-col justify-center gap-4 sm:flex-row md:justify-start">
              <Box animate={!isLoading} delay={1.5}>
                <Link
                  href="https://drive.google.com/file/d/1AikjCV3rMnUGEnr6IvNTcq9xaqBbd-7_/view?usp=sharing"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full"
                >
                  <Button className="flex w-full items-center justify-center gap-2">
                    Lihat CV
                    <ExternalLink size={19} />
                  </Button>
                </Link>
              </Box>

              <Box animate={!isLoading} delay={1.8}>
                <Link href="#skills" className="block w-full">
                  <Button
                    variant="outline"
                    className="flex w-full items-center justify-center gap-2"
                  >
                    Lihat Proyek
                    <ArrowDown size={19} />
                  </Button>
                </Link>
              </Box>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2">
        <ScrollDownIcon />
      </div>
    </SectionWrapper>
  );
};

export default HeroSection;