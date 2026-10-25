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
import { cn } from "@/lib/utils";

interface DisciplineCategory {
  id: string;
  titleKey: string;
  descKey: string;
  images?: string[];
  iconPath: string;
}

const DISCIPLINE_CATEGORIES: DisciplineCategory[] = [
  {
    id: "polo",
    titleKey: "cat-polo-title",
    descKey: "cat-polo-desc",
    images: ["/genetics-disciplines/polo.webp"],
    iconPath: "/genetics-icons/POLO.svg",
  },
  {
    id: "salto",
    titleKey: "cat-salto-title",
    descKey: "cat-salto-desc",
    images: ["/genetics-disciplines/salto.webp"],
    iconPath: "/genetics-icons/SALTO.svg",
  },
  {
    id: "dressage",
    titleKey: "cat-dressage-title",
    descKey: "cat-dressage-desc",
    images: ["/genetics-disciplines/dressage.webp"],
    iconPath: "/genetics-icons/DRESSAGE.svg",
  },
  {
    id: "cuartomilla",
    titleKey: "cat-cuartomilla-title",
    descKey: "cat-cuartomilla-desc",
    images: ["/genetics-disciplines/cuarto-de-milla.webp"],
    iconPath: "/genetics-icons/CUARTO-DE-MILLA.svg",
  },
  {
    id: "jineteada",
    titleKey: "cat-jineteada-title",
    descKey: "cat-jineteada-desc",
    images: ["/genetics-disciplines/jinetada.webp"],
    iconPath: "/genetics-icons/JINETEADA.svg",
  },
  {
    id: "arabe",
    titleKey: "cat-arabe-title",
    descKey: "cat-arabe-desc",
    iconPath: "/genetics-icons/arabe.svg",
  },
  {
    id: "criollo",
    titleKey: "cat-criollo-title",
    descKey: "cat-criollo-desc",
    iconPath: "/genetics-icons/criollo.svg",
  },
  {
    id: "puroespanol",
    titleKey: "cat-puroespanol-title",
    descKey: "cat-puroespanol-desc",
    iconPath: "/genetics-icons/puro-espanol.svg",
  },
  {
    id: "puroperuano",
    titleKey: "cat-puroperuano-title",
    descKey: "cat-puroperuano-desc",
    iconPath: "/genetics-icons/puro-peruano.svg",
  },
  {
    id: "lusitano",
    titleKey: "cat-lusitano-title",
    descKey: "cat-lusitano-desc",
    iconPath: "/genetics-icons/lusitano.svg",
  },
];

/** Component to render 1, 2, 3, or 4 images using the exact asymmetric Bento Grid layout */
function BentoImageGrid({
  images,
  title,
}: {
  images: string[];
  title: string;
}) {
  if (!images || images.length === 0) return null;

  // Single Image layout (vertical portrait orientation matching vertical horse photos)
  if (images.length === 1) {
    return (
      <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#0d131d]">
        <Image
          src={images[0]}
          alt={title}
          fill
          className="object-cover object-center transition-transform duration-500 hover:scale-105"
        />
      </div>
    );
  }

  // 2 Images layout (5/12 + 7/12 ratio)
  if (images.length === 2) {
    return (
      <div className="grid grid-cols-1 gap-3 md:grid-cols-12 md:gap-4">
        <div className="group relative min-h-[200px] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#0d131d] md:col-span-5 md:min-h-[240px]">
          <Image
            src={images[0]}
            alt={`${title} 1`}
            fill
            className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
          />
        </div>
        <div className="group relative min-h-[200px] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#0d131d] md:col-span-7 md:min-h-[240px]">
          <Image
            src={images[1]}
            alt={`${title} 2`}
            fill
            className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
          />
        </div>
      </div>
    );
  }

  // 3 Images layout (5/12 + 7/12 top row, 12/12 bottom row)
  if (images.length === 3) {
    return (
      <div className="grid grid-cols-1 gap-3 md:grid-cols-12 md:gap-4">
        <div className="group relative min-h-[200px] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#0d131d] md:col-span-5 md:min-h-[220px]">
          <Image
            src={images[0]}
            alt={`${title} 1`}
            fill
            className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
          />
        </div>
        <div className="group relative min-h-[200px] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#0d131d] md:col-span-7 md:min-h-[220px]">
          <Image
            src={images[1]}
            alt={`${title} 2`}
            fill
            className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
          />
        </div>
        <div className="group relative min-h-[200px] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#0d131d] md:col-span-12 md:min-h-[220px]">
          <Image
            src={images[2]}
            alt={`${title} 3`}
            fill
            className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
          />
        </div>
      </div>
    );
  }

  // 4 Images layout matching the exact reference image (Top: 5/12 + 7/12, Bottom: 7/12 + 5/12)
  return (
    <div className="grid grid-cols-1 gap-3 md:grid-cols-12 md:gap-4">
      {/* Top-Left: ~40% width (5 of 12) */}
      <div className="group relative min-h-[200px] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#0d131d] md:col-span-5 md:min-h-[240px]">
        <Image
          src={images[0]}
          alt={`${title} 1`}
          fill
          className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
        />
      </div>

      {/* Top-Right: ~60% width (7 of 12) */}
      <div className="group relative min-h-[200px] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#0d131d] md:col-span-7 md:min-h-[240px]">
        <Image
          src={images[1]}
          alt={`${title} 2`}
          fill
          className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
        />
      </div>

      {/* Bottom-Left: ~60% width (7 of 12) */}
      <div className="group relative min-h-[200px] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#0d131d] md:col-span-7 md:min-h-[240px]">
        <Image
          src={images[2]}
          alt={`${title} 3`}
          fill
          className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
        />
      </div>

      {/* Bottom-Right: ~40% width (5 of 12) */}
      <div className="group relative min-h-[200px] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#0d131d] md:col-span-5 md:min-h-[240px]">
        <Image
          src={images[3]}
          alt={`${title} 4`}
          fill
          className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
        />
      </div>
    </div>
  );
}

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

          {/* Layout in 2 rows to display all 9 categories comfortably without overlapping */}
          <div className="flex flex-wrap items-start justify-center gap-6 gap-y-10 md:gap-8 md:gap-y-12">
            {DISCIPLINE_CATEGORIES.map((cat) => {
              const hasImages = Boolean(cat.images && cat.images.length > 0);

              const content = (
                <>
                  {/* Circle Icon Wrapper */}
                  <div
                    className={cn(
                      "flex h-24 w-24 items-center justify-center rounded-full bg-primary/10 p-3.5 transition-all duration-300 md:h-32 md:w-32 md:p-4",
                      hasImages && "group-hover:bg-primary/25"
                    )}
                  >
                    <Image
                      src={cat.iconPath}
                      alt={t(cat.titleKey)}
                      width={120}
                      height={120}
                      className={cn(
                        "h-full w-full object-contain brightness-0 invert filter transition-transform duration-300",
                        hasImages && "group-hover:scale-110"
                      )}
                    />
                  </div>

                  {/* Title */}
                  <span
                    className={cn(
                      "mt-4 text-sm font-semibold tracking-wide text-foreground transition-colors duration-300 md:text-base",
                      hasImages && "group-hover:text-primary"
                    )}
                  >
                    {t(cat.titleKey)}
                  </span>
                </>
              );

              if (!hasImages) {
                return (
                  <div
                    key={cat.id}
                    className="flex w-[140px] cursor-default flex-col items-center justify-center rounded-lg p-2 text-center md:w-[160px]"
                  >
                    {content}
                  </div>
                );
              }

              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedDiscipline(cat)}
                  className="group flex w-[140px] cursor-pointer flex-col items-center justify-center rounded-lg p-2 text-center transition-all duration-300 hover:bg-white/[0.03] focus:outline-none focus:ring-2 focus:ring-primary/40 md:w-[160px]"
                >
                  {content}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Modal Dialog for detailed discipline information with Asymmetric Bento Grid Images */}
      <Dialog
        open={!!selectedDiscipline}
        onOpenChange={(open) => {
          if (!open) setSelectedDiscipline(null);
        }}
      >
        {selectedDiscipline && (
          <DialogContent
            className={
              selectedDiscipline.images?.length === 1
                ? "max-h-[90vh] max-w-sm overflow-y-auto p-5 sm:max-w-md sm:p-6 md:max-w-lg"
                : "max-h-[90vh] max-w-xl overflow-y-auto p-6 md:max-w-3xl lg:max-w-4xl"
            }
          >
            {/* Header */}
            <DialogHeader>
              <DialogTitle className="text-2xl font-bold text-primary md:text-3xl">
                {t(selectedDiscipline.titleKey)}
              </DialogTitle>
              <DialogDescription className="text-xs uppercase tracking-wider text-muted-foreground">
                {t("genetics-disciplines-title")}
              </DialogDescription>
            </DialogHeader>

            {/* Asymmetric Bento Grid matching the reference image layout */}
            <BentoImageGrid
              images={selectedDiscipline.images || []}
              title={t(selectedDiscipline.titleKey)}
            />

            {/* Description Body */}
            {/* <div className="space-y-4 pt-2">
              <p className="text-sm leading-relaxed text-foreground/90 md:text-base">
                {t(selectedDiscipline.descKey)}
              </p>

              
              <div className="grid grid-cols-2 gap-3 pt-2 sm:grid-cols-3">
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
                <div className="col-span-2 rounded-lg border border-primary/20 bg-primary/10 p-3 text-center sm:col-span-1">
                  <span className="block text-xs text-muted-foreground">
                    Especialidad
                  </span>
                  <span className="text-sm font-bold text-foreground">
                    Alto Rendimiento
                  </span>
                </div>
              </div>
            </div> */}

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
