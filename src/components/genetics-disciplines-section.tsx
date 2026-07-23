"use client";

import { useState } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

interface DisciplineCategory {
  id: string;
  titleKey: string;
  descKey: string;
  image: string;
  iconSvg: React.ReactNode;
}

// 5 Placeholder SVG Icons (gold line art aesthetic matching the reference image)
const JumpingIcon = () => (
  <svg
    viewBox="0 0 64 64"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="h-14 w-14 text-amber-400 transition-transform duration-300 group-hover:scale-110 md:h-16 md:w-16"
  >
    {/* Horse jumping line art */}
    <path d="M12 40C16 36 22 30 30 26C38 22 46 22 52 28" />
    <path d="M22 28C24 22 28 16 36 14C40 13 44 14 46 18C44 20 40 22 38 26" />
    <path d="M30 26C28 32 24 38 20 44" />
    <path d="M40 24C44 30 48 36 50 44" />
    <circle cx="28" cy="46" r="1.5" fill="currentColor" />
    <circle cx="28" cy="52" r="1.5" fill="currentColor" />
    <path d="M16 48H48" strokeDasharray="3 3" />
  </svg>
);

const DressageIcon = () => (
  <svg
    viewBox="0 0 64 64"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="h-14 w-14 text-amber-400 transition-transform duration-300 group-hover:scale-110 md:h-16 md:w-16"
  >
    {/* Rider & horse dressage line art */}
    <circle cx="32" cy="14" r="3" />
    <path d="M32 17V30L26 34" />
    <path d="M24 24C28 22 36 22 42 26C46 29 48 34 46 40" />
    <path d="M24 24C22 28 20 34 22 42C24 50 28 52 30 52" />
    <path d="M36 28C38 34 40 42 38 52" />
    <path d="M42 26C44 22 42 16 38 14C34 12 30 14 28 18" />
  </svg>
);

const EnduranceIcon = () => (
  <svg
    viewBox="0 0 64 64"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="h-14 w-14 text-amber-400 transition-transform duration-300 group-hover:scale-110 md:h-16 md:w-16"
  >
    {/* Running horse endurance line art */}
    <path d="M10 36C18 32 26 28 36 28C44 28 52 32 56 36" />
    <path d="M22 28C24 20 32 14 40 14C44 14 48 16 48 20C44 22 42 26 40 28" />
    <path d="M18 36L12 48" />
    <path d="M28 32L24 48" />
    <path d="M42 30L46 48" />
    <path d="M50 34L56 48" />
  </svg>
);

const PoloIcon = () => (
  <svg
    viewBox="0 0 64 64"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="h-14 w-14 text-amber-400 transition-transform duration-300 group-hover:scale-110 md:h-16 md:w-16"
  >
    {/* Polo rider with mallet */}
    <circle cx="34" cy="12" r="3" />
    <path d="M34 15V26L28 30" />
    <path d="M38 16L52 38" />
    <path d="M50 36L55 40" />
    <path d="M20 28C26 24 34 24 42 28C48 31 50 38 48 44" />
    <path d="M22 34L16 48" />
    <path d="M44 32L48 48" />
  </svg>
);

const CriolloIcon = () => (
  <svg
    viewBox="0 0 64 64"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="h-14 w-14 text-amber-400 transition-transform duration-300 group-hover:scale-110 md:h-16 md:w-16"
  >
    {/* Decorative equine crest / mask outline */}
    <path d="M32 10C24 16 16 18 12 28C10 34 12 42 18 48C24 54 32 54 32 54C32 54 40 54 46 48C52 42 54 34 52 28C48 18 40 16 32 10Z" />
    <path d="M24 28C22 32 24 36 28 36C30 36 32 34 32 32" />
    <path d="M40 28C42 32 40 36 36 36C34 36 32 34 32 32" />
    <path d="M32 10V22" />
    <path d="M32 40V48" />
  </svg>
);

const DISCIPLINE_CATEGORIES: DisciplineCategory[] = [
  {
    id: "polo",
    titleKey: "cat-polo-title",
    descKey: "cat-polo-desc",
    image: "/home/hannah-montana.webp",
    iconSvg: <PoloIcon />,
  },
  {
    id: "jumping",
    titleKey: "cat-jumping-title",
    descKey: "cat-jumping-desc",
    image: "/home/sportivo.webp",
    iconSvg: <JumpingIcon />,
  },
  {
    id: "dressage",
    titleKey: "cat-dressage-title",
    descKey: "cat-dressage-desc",
    image: "/home/tatiana.jpg",
    iconSvg: <DressageIcon />,
  },
  {
    id: "endurance",
    titleKey: "cat-endurance-title",
    descKey: "cat-endurance-desc",
    image: "/home/rodhesia.jpg",
    iconSvg: <EnduranceIcon />,
  },
  {
    id: "criollo",
    titleKey: "cat-criollo-title",
    descKey: "cat-criollo-desc",
    image: "/home/ciruelo.webp",
    iconSvg: <CriolloIcon />,
  },
];

export function GeneticsDisciplinesSection() {
  const t = useTranslations("HomePage");
  const [selectedDiscipline, setSelectedDiscipline] =
    useState<DisciplineCategory | null>(null);

  return (
    <section className="w-full py-12 md:py-16">
      <div className="mx-auto max-w-7xl px-4 md:px-0">
        {/* Container with same background (#141b26) and border (border-primary/[0.3]) as Experience Carousel */}
        <div className="overflow-hidden rounded-xl border border-primary/[0.3] bg-[#141b26] p-6 shadow-xl md:p-10">
          {/* Section Header */}
          <div className="mb-8 text-center md:mb-10">
            <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">
              {t("genetics-disciplines-title")}
            </h2>
            <p className="mx-auto mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground md:text-base">
              {t("genetics-disciplines-subtitle")}
            </p>
          </div>

          {/* 5-Column layout without internal card borders */}
          <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-5 lg:gap-4">
            {DISCIPLINE_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedDiscipline(cat)}
                className="group flex flex-col items-center justify-center p-4 text-center transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-primary/40 rounded-lg hover:bg-white/[0.03]"
              >
                {/* Icon wrapper */}
                <div className="flex h-20 w-20 items-center justify-center rounded-full bg-primary/10 transition-colors duration-300 group-hover:bg-primary/20">
                  {cat.iconSvg}
                </div>

                {/* Title */}
                <span className="mt-4 text-sm font-semibold tracking-wide text-foreground transition-colors duration-300 group-hover:text-amber-400 md:text-base">
                  {t(cat.titleKey)}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Modal Dialog for detailed discipline information */}
      <Dialog
        open={!!selectedDiscipline}
        onOpenChange={(open) => {
          if (!open) setSelectedDiscipline(null);
        }}
      >
        {selectedDiscipline && (
          <DialogContent className="max-w-lg md:max-w-xl">
            {/* Header */}
            <DialogHeader>
              <DialogTitle className="text-2xl font-bold text-amber-400">
                {t(selectedDiscipline.titleKey)}
              </DialogTitle>
              <DialogDescription className="text-xs uppercase tracking-wider text-muted-foreground">
                {t("genetics-disciplines-title")}
              </DialogDescription>
            </DialogHeader>

            {/* Representative Image */}
            <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-white/10 bg-black/40">
              <Image
                src={selectedDiscipline.image}
                alt={t(selectedDiscipline.titleKey)}
                fill
                className="object-cover object-center"
              />
            </div>

            {/* Description Body */}
            <div className="space-y-4">
              <p className="text-sm leading-relaxed text-foreground/90 md:text-base">
                {t(selectedDiscipline.descKey)}
              </p>

              {/* Key Features / Badges */}
              <div className="grid grid-cols-2 gap-3 pt-2">
                <div className="rounded-lg border border-primary/20 bg-primary/10 p-3 text-center">
                  <span className="block text-xs text-muted-foreground">
                    Genotipo
                  </span>
                  <span className="text-sm font-bold text-foreground">
                    100% Idéntico
                  </span>
                </div>
                <div className="rounded-lg border border-primary/20 bg-primary/10 p-3 text-center">
                  <span className="block text-xs text-muted-foreground">
                    Preservación
                  </span>
                  <span className="text-sm font-bold text-foreground">
                    Banco Genético
                  </span>
                </div>
              </div>
            </div>

            {/* Footer action */}
            <div className="mt-4 flex justify-end gap-3">
              <Button
                asChild
                variant="secondary"
                size="sm"
                onClick={() => setSelectedDiscipline(null)}
              >
                <Link href="/contact">{t("contact-button-title")}</Link>
              </Button>
            </div>
          </DialogContent>
        )}
      </Dialog>
    </section>
  );
}
