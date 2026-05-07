"use client";

import Image from "next/image";
import { useState, useEffect, useCallback, useRef } from "react";
import { IconChevronLeft, IconChevronRight } from "@tabler/icons-react";

interface ExperienceItem {
  src: string;
  alt: string;
  name: string;
}

interface ExperienceCarouselProps {
  items: ExperienceItem[];
}

export function ExperienceCarousel({ items }: ExperienceCarouselProps) {
  // We prepend and append cloned slides so the loop is seamless.
  // The "real" slides start at index = items.length (because we prepend one full set).
  const clonedItems = [...items, ...items, ...items]; // [clone-prev] [real] [clone-next]
  const realStartIndex = items.length; // first real item position inside clonedItems

  const [currentIndex, setCurrentIndex] = useState(realStartIndex);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(true);
  const trackRef = useRef<HTMLDivElement>(null);
  const dragStartX = useRef(0);

  // Gap between cards in pixels
  const GAP = 24;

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

  const goToNext = useCallback(() => {
    setIsTransitioning(true);
    setCurrentIndex((prev) => prev + 1);
  }, []);

  const goToPrev = useCallback(() => {
    setIsTransitioning(true);
    setCurrentIndex((prev) => prev - 1);
  }, []);

  // After the CSS transition ends, silently jump to the real position if we're in the cloned zone
  const handleTransitionEnd = useCallback(() => {
    const totalReal = items.length;

    if (currentIndex >= realStartIndex + totalReal) {
      // We've gone past the real set into clone-next → jump back to real
      setIsTransitioning(false);
      setCurrentIndex(realStartIndex + (currentIndex - realStartIndex) % totalReal);
    } else if (currentIndex < realStartIndex) {
      // We've gone before the real set into clone-prev → jump forward to real
      setIsTransitioning(false);
      const offset = (realStartIndex - currentIndex) % totalReal;
      setCurrentIndex(realStartIndex + totalReal - offset);
    }
  }, [currentIndex, items.length, realStartIndex]);

  // Re-enable transition after the instant jump
  useEffect(() => {
    if (!isTransitioning) {
      // Use requestAnimationFrame to ensure the browser has painted the jump position
      // before re-enabling the transition
      const raf = requestAnimationFrame(() => {
        setIsTransitioning(true);
      });
      return () => cancelAnimationFrame(raf);
    }
  }, [isTransitioning]);

  // Autoplay
  useEffect(() => {
    if (!isAutoPlaying) return;
    const interval = setInterval(goToNext, 3000);
    return () => clearInterval(interval);
  }, [isAutoPlaying, goToNext]);

  const handleMouseEnter = () => setIsAutoPlaying(false);
  const handleMouseLeave = () => {
    setIsAutoPlaying(true);
    setIsDragging(false);
  };

  const getTrackWidth = () => {
    return trackRef.current?.offsetWidth ?? 1;
  };

  const getTranslateX = () => {
    const trackWidth = getTrackWidth();
    const cardWidth = (trackWidth - (visibleCount - 1) * GAP) / visibleCount;
    const offset = currentIndex * (cardWidth + GAP);
    return -offset + dragOffset;
  };

  // Touch / drag handling for mobile swipe
  const handlePointerDown = (e: React.PointerEvent) => {
    setIsDragging(true);
    setIsAutoPlaying(false);
    dragStartX.current = e.clientX;
    (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDragging) return;
    const delta = e.clientX - dragStartX.current;
    setDragOffset(delta);
  };

  const handlePointerUp = () => {
    if (!isDragging) return;
    setIsDragging(false);

    const trackWidth = getTrackWidth();
    const cardWidth = (trackWidth - (visibleCount - 1) * GAP) / visibleCount;
    const threshold = cardWidth * 0.2;

    if (dragOffset < -threshold) {
      goToNext();
    } else if (dragOffset > threshold) {
      goToPrev();
    }

    setDragOffset(0);
    setIsAutoPlaying(true);
  };

  // Map currentIndex back to real item index for dot indicators
  const getRealIndex = () => {
    return ((currentIndex - realStartIndex) % items.length + items.length) % items.length;
  };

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
        <div
          ref={trackRef}
          className="flex select-none"
          style={{
            gap: `${GAP}px`,
            transform: `translateX(${getTranslateX()}px)`,
            transition:
              isDragging || !isTransitioning
                ? "none"
                : "transform 0.5s cubic-bezier(0.25, 1, 0.5, 1)",
            cursor: isDragging ? "grabbing" : "grab",
          }}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          onTransitionEnd={handleTransitionEnd}
        >
          {clonedItems.map((item, i) => (
            <div
              key={`${item.name}-clone-${i}`}
              className="w-full flex-shrink-0"
              style={{
                width: `calc((100% - ${(visibleCount - 1) * GAP}px) / ${visibleCount})`,
              }}
            >
              <div className="group flex flex-col overflow-hidden rounded-xl border border-primary/[0.3] bg-[#141b26] transition-all duration-300 hover:border-primary/60 hover:shadow-lg hover:shadow-primary/10">
                <div className="relative aspect-square w-full overflow-hidden border-b border-white/10">
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    draggable={false}
                    className="pointer-events-none object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-5 md:p-6">
                  <p className="text-center text-sm font-medium tracking-wide text-muted-foreground transition-colors duration-300 group-hover:text-foreground md:text-base">
                    {item.name}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Dot Indicators */}
      <div className="mt-6 flex items-center justify-center gap-2 md:mt-8">
        {items.map((_, i) => (
          <button
            key={i}
            onClick={() => {
              setIsTransitioning(true);
              setCurrentIndex(realStartIndex + i);
            }}
            className={`h-2 rounded-full transition-all duration-300 ${
              getRealIndex() === i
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
