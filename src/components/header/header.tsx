"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import Link from "next/link";
import { Github } from "lucide-react";
import { cn } from "@/lib/utils";
import MotionToggle from "../motion-toggle";
import { config } from "@/data/config";
import { links } from "./config";
import { useParams } from "next/navigation";

interface HeaderProps {
  loader?: boolean;
  githubStars?: React.ReactNode;
}

const Header = ({ loader }: HeaderProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [currentHref, setCurrentHref] = useState("/");
  const ref = useRef<HTMLDivElement>(null);
  const params = useParams();

  useEffect(() => {
    if (typeof window === "undefined") return;
    const { pathname, hash } = window.location;
    setCurrentHref(pathname + hash);
  }, [params]);

  useEffect(() => {
    if (!isOpen) return;

    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [isOpen]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };

    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 z-[1000] flex justify-center pointer-events-none"
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{
        delay: loader ? 3.5 : 0,
        duration: 0.7,
        ease: [0.16, 1, 0.3, 1],
      }}
    >
      <div
        ref={ref}
        className="pointer-events-auto mt-3"
        style={{ willChange: "transform" }}
      >
        <motion.div
          layout
          transition={{
            layout: { duration: 0.55, ease: [0.76, 0, 0.24, 1] },
          }}
          style={{
            borderRadius: 999,
            overflow: "hidden",
            background: "rgba(10, 2, 4, 0.82)",
            backdropFilter: "blur(20px) saturate(1.4)",
            WebkitBackdropFilter: "blur(20px) saturate(1.4)",
            border: "1px solid rgba(220, 60, 60, 0.18)",
            boxShadow:
              "0 4px 24px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.04) inset, 0 1px 0 rgba(255,255,255,0.08) inset",
          }}
        >
          {/* Collapsed pill */}
          <div
            className={cn(
              "flex items-center h-11 px-4",
              isOpen ? "justify-center" : "justify-between gap-3"
            )}
          >
            <AnimatePresence mode="wait">
              {!isOpen && (
                <motion.div
                  key="identity"
                  initial={{ opacity: 0, x: -6 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -6 }}
                  transition={{ duration: 0.25 }}
                  className="flex items-center gap-3"
                >
                  <span className="text-white/90 text-sm font-semibold tracking-wide whitespace-nowrap select-none">
                    {config.author}
                  </span>

                  {/* GitHub icon */}
                  <Link
                    href={config.social.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub"
                    onClick={(e) => e.stopPropagation()}
                    className="flex items-center justify-center text-white/80 hover:text-white transition-colors"
                  >
                    <Github size={19} />
                  </Link>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Hamburger / Close button */}
            <button
              onClick={() => setIsOpen((v) => !v)}
              aria-label={isOpen ? "Close menu" : "Open menu"}
              aria-expanded={isOpen}
              className="flex items-center justify-center w-8 h-8 rounded-full hover:bg-white/10 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white/40"
            >
              <div className="relative w-5 h-5 flex items-center justify-center">
                <motion.span
                  animate={
                    isOpen
                      ? { rotate: 45, y: 0, opacity: 1 }
                      : { rotate: 0, y: -4, opacity: 1 }
                  }
                  transition={{ duration: 0.3, ease: [0.76, 0, 0.24, 1] }}
                  className="absolute w-5 h-[1.5px] bg-white/90 rounded-full"
                />

                <motion.span
                  animate={
                    isOpen
                      ? { opacity: 0, scaleX: 0 }
                      : { opacity: 1, scaleX: 1 }
                  }
                  transition={{ duration: 0.2 }}
                  className="absolute w-5 h-[1.5px] bg-white/90 rounded-full"
                />

                <motion.span
                  animate={
                    isOpen
                      ? { rotate: -45, y: 0, opacity: 1 }
                      : { rotate: 0, y: 4, opacity: 1 }
                  }
                  transition={{ duration: 0.3, ease: [0.76, 0, 0.24, 1] }}
                  className="absolute w-5 h-[1.5px] bg-white/90 rounded-full"
                />
              </div>
            </button>
          </div>

          {/* Expanded nav panel */}
          <AnimatePresence>
            {isOpen && (
              <motion.div
                key="nav-panel"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.45, ease: [0.76, 0, 0.24, 1] }}
                style={{ overflow: "hidden" }}
              >
                <div className="mx-4 h-px bg-white/10" />

                <nav className="px-4 py-3 flex flex-col gap-0.5">
                  {links.map((link, index) => {
                    const isActive = currentHref === link.href;

                    return (
                      <motion.div
                        key={link.href}
                        initial={{ opacity: 0, x: -12 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -8 }}
                        transition={{
                          delay: 0.05 + index * 0.04,
                          duration: 0.3,
                          ease: [0.16, 1, 0.3, 1],
                        }}
                      >
                        <Link
                          href={link.href}
                          target={link.target}
                          onClick={() => setIsOpen(false)}
                          className={cn(
                            "block px-3 py-2 rounded-xl text-sm font-medium transition-colors duration-150",
                            "hover:bg-white/10 active:bg-white/15",
                            isActive
                              ? "text-white bg-white/8"
                              : "text-white/65 hover:text-white/90"
                          )}
                        >
                          {link.title}
                        </Link>
                      </motion.div>
                    );
                  })}
                </nav>

                <div className="mx-4 mb-3 mt-1">
                  <div className="h-px bg-white/10 mb-2" />
                  <MotionToggle />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default Header;