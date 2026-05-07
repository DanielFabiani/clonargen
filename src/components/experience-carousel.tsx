"use client";

import Image from "next/image";
import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  IconChevronLeft,
  IconChevronRight,
} from "@tabler/icons-react";

interface ExperienceItem {
  src: string;
  alt: string;
  name: string;
}

interface ExperienceCarouselProps {
  items: ExperienceItem[];
}

export function ExperienceCarousel({ items }: ExperienceCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  // Number of visible cards based on breakpoint
  const getVisibleCount = useCallback(() => {
    if (typeof window === "undefined") return 3;
    if (window.innerWidth < 640) return 1;
    if (window.innerWidth < 1024) return 2;
    return 3;
  }, []);

  const [visibleCount, setVisibleCount] = useState(3);

  useEffect(() => {
    const handleResize = () => setVisibleCount(getVisibleCount());
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [getVisibleCount]);

  const maxIndex = Math.max(0, items.length - visibleCount);

  const goToNext = useCallback(() => {
    setDirection(1);
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  }, [maxIndex]);

  const goToPrev = useCallback(() => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  }, [maxIndex]);

  // Autoplay
  useEffect(() => {
    if (!isAutoPlaying) return;
    const interval = setInterval(goToNext, 4000);
    return () => clearInterval(interval);
  }, [isAutoPlaying, goToNext]);

  const handleMouseEnter = () => setIsAutoPlaying(false);
  const handleMouseLeave = () => setIsAutoPlaying(true);

  const visibleItems = items.slice(currentIndex, currentIndex + visibleCount);
  // If we're near the end and need to wrap
  if (visibleItems.length < visibleCount) {
    visibleItems.push(
      ...items.slice(0, visibleCount - visibleItems.length)
    );
  }

  return (
    <div
      className="relative mx-auto w-full max-w-7xl px-4"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* Navigation Buttons */}
      <button
        onClick={goToPrev}
        className="absolute -left-2 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-primary/30 bg-background/80 text-foreground backdrop-blur-sm transition-all hover:border-primary hover:bg-primary/20 md:-left-5 md:h-12 md:w-12"
        aria-label="Previous"
      >
        <IconChevronLeft className="h-5 w-5 md:h-6 md:w-6" />
      </button>

      <button
        onClick={goToNext}
        className="absolute -right-2 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-primary/30 bg-background/80 text-foreground backdrop-blur-sm transition-all hover:border-primary hover:bg-primary/20 md:-right-5 md:h-12 md:w-12"
        aria-label="Next"
      >
        <IconChevronRight className="h-5 w-5 md:h-6 md:w-6" />
      </button>

      {/* Carousel Track */}
      <div className="overflow-hidden rounded-xl">
        <motion.div
          className="flex gap-6"
          animate={{ x: 0 }}
          key={currentIndex}
          initial={{ x: direction >= 0 ? 100 : -100, opacity: 0.5 }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
        >
          {visibleItems.map((item, i) => (
            <motion.div
              key={`${item.name}-${currentIndex}-${i}`}
              className="w-full flex-shrink-0"
              style={{
                width: `calc((100% - ${(visibleCount - 1) * 24}px) / ${visibleCount})`,
              }}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.08, duration: 0.4 }}
            >
              <div className="group flex flex-col overflow-hidden rounded-xl border border-primary/[0.3] bg-[#141b26] transition-all duration-300 hover:border-primary/60 hover:shadow-lg hover:shadow-primary/10">
                <div className="relative aspect-square w-full overflow-hidden border-b border-white/10">
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  />
                  {/* Subtle gradient overlay on hover */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                </div>
                <div className="p-5 md:p-6">
                  <p className="text-center text-sm font-medium tracking-wide text-muted-foreground transition-colors duration-300 group-hover:text-foreground md:text-base">
                    {item.name}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Dot Indicators */}
      <div className="mt-6 flex items-center justify-center gap-2 md:mt-8">
        {Array.from({ length: maxIndex + 1 }).map((_, i) => (
          <button
            key={i}
            onClick={() => {
              setDirection(i > currentIndex ? 1 : -1);
              setCurrentIndex(i);
            }}
            className={`h-2 rounded-full transition-all duration-300 ${
              i === currentIndex
                ? "w-8 bg-primary"
                : "w-2 bg-muted-foreground/30 hover:bg-muted-foreground/50"
            }`}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
