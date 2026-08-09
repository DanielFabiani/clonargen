"use client";

import { useTranslations } from "next-intl";
import { EventItem } from "@/data/events-items";
import {
  IconMapPin,
  IconTrophy,
  IconSchool,
  IconCalendarEvent,
  IconExternalLink,
  IconPointFilled,
} from "@tabler/icons-react";

interface EventCardProps {
  item: EventItem;
}

export function EventCard({ item }: EventCardProps) {
  const t = useTranslations("EventsSection");

  const isSports = item.category === "sports";
  const isActive = item.isActive;

  const cardContent = (
    <div
      className={`group relative flex flex-col justify-between overflow-hidden rounded-xl border p-6 transition-all duration-300 ${
        isActive
          ? "border-primary/50 bg-[#141b26] shadow-md shadow-primary/10 hover:border-primary hover:shadow-lg hover:shadow-primary/20"
          : "border-primary/20 bg-[#141b26] hover:border-primary/60 hover:shadow-lg hover:shadow-primary/10"
      }`}
    >
      {/* Decorative top accent glow */}
      <div
        className={`absolute -right-10 -top-10 rounded-full blur-xl transition-all duration-500 ${
          isActive
            ? "h-32 w-32 bg-primary/15 group-hover:bg-primary/25"
            : "h-24 w-24 bg-primary/10 group-hover:bg-primary/20"
        }`}
      />

      {/* Active event: LIVE badge */}
      {isActive && (
        <div className="absolute right-4 top-4 z-10 inline-flex items-center gap-1 rounded-full border border-emerald-500/40 bg-emerald-500/15 px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest text-emerald-400">
          <IconPointFilled className="h-3 w-3 animate-pulse" />
          <span>LIVE</span>
        </div>
      )}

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
        <h3
          className={`text-lg font-bold leading-snug transition-colors duration-300 md:text-xl ${
            isActive
              ? "text-foreground group-hover:text-primary"
              : "text-foreground group-hover:text-primary"
          }`}
        >
          {isActive && item.activeTitleKey
            ? t(item.activeTitleKey)
            : t(item.titleKey)}
        </h3>

        {/* Active event: dates, discipline & link info */}
        {isActive && (
          <div className="mt-4 space-y-2.5">
            {item.dateRangeKey && (
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <IconCalendarEvent className="h-4 w-4 shrink-0 text-primary/80" />
                <span>{t(item.dateRangeKey)}</span>
              </div>
            )}
            {item.disciplineKey && (
              <div className="inline-flex items-center gap-1.5 rounded-md border border-white/10 bg-white/5 px-2.5 py-1 text-xs font-medium text-muted-foreground">
                <IconTrophy className="h-3.5 w-3.5 text-primary/70" />
                <span>{t(item.disciplineKey)}</span>
              </div>
            )}
            {item.url && (
              <div className="flex items-center gap-1.5 text-xs font-medium text-primary/80 transition-colors duration-300 group-hover:text-primary">
                <IconExternalLink className="h-3.5 w-3.5" />
                <span>{t("visit-event")}</span>
              </div>
            )}
          </div>
        )}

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

  // Wrap in a link if the event has a URL
  if (isActive && item.url) {
    return (
      <a
        href={item.url}
        target="_blank"
        rel="noopener noreferrer"
        className="block focus:outline-none focus:ring-2 focus:ring-primary/50 rounded-xl"
      >
        {cardContent}
      </a>
    );
  }

  return cardContent;
}
