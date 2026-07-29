"use client";

import { useTranslations } from "next-intl";
import { EventItem } from "@/data/events-items";
import {
  IconMapPin,
  IconTrophy,
  IconSchool,
  IconWorld,
} from "@tabler/icons-react";

interface EventCardProps {
  item: EventItem;
}

export function EventCard({ item }: EventCardProps) {
  const t = useTranslations("EventsSection");

  const isSports = item.category === "sports";

  return (
    <div className="group relative flex flex-col justify-between overflow-hidden rounded-xl border border-primary/20 bg-[#141b26] p-6 transition-all duration-300 hover:border-primary/60 hover:shadow-lg hover:shadow-primary/10">
      {/* Decorative top accent glow */}
      <div className="absolute -right-10 -top-10 h-24 w-24 rounded-full bg-primary/10 blur-xl transition-all duration-500 group-hover:bg-primary/20" />

      <div>
        {/* Category & Location Header */}
        <div className="mb-4 flex flex-col items-start justify-between gap-4">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
            {isSports ? (
              <IconTrophy className="h-3.5 w-3.5 text-primary" />
            ) : (
              <IconSchool className="h-3.5 w-3.5 text-primary" />
            )}
            <span>{isSports ? t("tab-sports") : t("tab-academic")}</span>
          </div>

          <div className="flex items-center gap-1 text-xs font-medium text-muted-foreground/80">
            <IconMapPin className="h-3.5 w-3.5 text-primary/80" />
            <span>{t(item.locationKey)}</span>
          </div>
        </div>

        {/* Event Title */}
        <h3 className="text-lg font-bold leading-snug text-foreground transition-colors duration-300 group-hover:text-primary md:text-xl">
          {t(item.titleKey)}
        </h3>

        {/* 
          ESPACIO DE DESCRIPCIÓN (Comentado según requerimiento del cliente)
          Descomentar si en el futuro se desea mostrar la descripción extendida del evento:
          
          {item.descriptionKey && (
            <p className="mt-3 text-sm text-muted-foreground/90 leading-relaxed">
              {t(item.descriptionKey)}
            </p>
          )}
        */}
      </div>

      {/* Footer list indicator bullet */}
      {/* <div className="mt-4 flex items-center gap-2 border-t border-white/5 pt-3 text-xs text-muted-foreground/60">
        <span className="h-1.5 w-1.5 rounded-full bg-primary/60" />
        <span>Clonargen Biotech</span>
      </div> */}
    </div>
  );
}
