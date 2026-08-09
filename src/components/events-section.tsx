"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { EVENTS_ITEMS, EventItem } from "@/data/events-items";
import { EventCard } from "./event-card";
import {
  IconTrophy,
  IconSchool,
  IconWorld,
  IconCheck,
  IconBroadcast,
} from "@tabler/icons-react";

export function EventsSection() {
  const t = useTranslations("EventsSection");
  const [activeTab, setActiveTab] = useState<"all" | "sports" | "academic">(
    "all",
  );

  // Separate active events from the rest
  const activeEvents = EVENTS_ITEMS.filter((item) => item.isActive);
  const regularEvents = EVENTS_ITEMS.filter((item) => !item.isActive);

  const filteredEvents = EVENTS_ITEMS.filter((item) => {
    if (activeTab === "sports") return item.category === "sports";
    if (activeTab === "academic") return item.category === "academic";
    return true;
  });

  const sportsEvents = regularEvents.filter(
    (item) => item.category === "sports",
  );
  const academicEvents = regularEvents.filter(
    (item) => item.category === "academic",
  );

  return (
    <section className="relative w-full py-16 md:py-24">
      {/* Dynamic background illumination */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[500px] w-full max-w-7xl -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-tr from-primary/5 via-primary/10 to-transparent opacity-60 blur-3xl" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-10 text-center md:mb-14">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-primary">
            <IconWorld className="h-4 w-4" />
            <span>{t("section-badge")}</span>
          </div>

          <h2 className="text-3xl font-extrabold tracking-tight text-foreground md:text-5xl">
            {t("title")}
          </h2>

          {/* <p className="mx-auto mt-4 max-w-2xl text-base text-muted-foreground md:text-lg">
            {t("description")}
          </p> */}
        </div>

        {/* ══════════════ Active Events Banner ══════════════ */}
        {activeEvents.length > 0 && (
          <div className="mb-12">
            <div className="mb-6 flex items-center gap-3 border-b border-emerald-500/30 pb-3">
              <IconBroadcast className="h-6 w-6 text-emerald-400" />
              <h3 className="text-xl font-bold tracking-wide text-foreground md:text-2xl">
                {t("active-events-title")}
              </h3>
            </div>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {activeEvents.map((item) => (
                <EventCard key={item.id} item={item} />
              ))}
            </div>
          </div>
        )}

        {/* Filter Tabs */}
        <div className="mb-10 flex justify-center">
          <div className="inline-flex rounded-xl border border-white/10 bg-[#141b26] p-1.5 backdrop-blur-md">
            <button
              onClick={() => setActiveTab("all")}
              className={`rounded-lg px-4 py-2 text-xs font-semibold uppercase tracking-wider transition-all duration-300 md:text-sm ${
                activeTab === "all"
                  ? "bg-primary text-primary-foreground shadow-md shadow-primary/20"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {t("tab-all")}
            </button>
            <button
              onClick={() => setActiveTab("sports")}
              className={`flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-semibold uppercase tracking-wider transition-all duration-300 md:text-sm ${
                activeTab === "sports"
                  ? "bg-primary text-primary-foreground shadow-md shadow-primary/20"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <IconTrophy className="h-4 w-4" />
              {t("tab-sports")}
            </button>
            <button
              onClick={() => setActiveTab("academic")}
              className={`flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-semibold uppercase tracking-wider transition-all duration-300 md:text-sm ${
                activeTab === "academic"
                  ? "bg-primary text-primary-foreground shadow-md shadow-primary/20"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <IconSchool className="h-4 w-4" />
              {t("tab-academic")}
            </button>
          </div>
        </div>

        {/* Content Display */}
        {activeTab === "all" ? (
          <div className="space-y-12">
            {/* Sports Category Group */}
            <div>
              <div className="mb-6 flex items-center gap-3 border-b border-primary/20 pb-3">
                <IconTrophy className="h-6 w-6 text-primary" />
                <h3 className="text-xl font-bold tracking-wide text-foreground md:text-2xl">
                  {t("sports-title")}
                </h3>
              </div>
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {sportsEvents.map((item) => (
                  <EventCard key={item.id} item={item} />
                ))}
              </div>
            </div>

            {/* Academic Category Group */}
            <div>
              <div className="mb-6 flex items-center gap-3 border-b border-primary/20 pb-3">
                <IconSchool className="h-6 w-6 text-primary" />
                <h3 className="text-xl font-bold tracking-wide text-foreground md:text-2xl">
                  {t("academic-title")}
                </h3>
              </div>
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {academicEvents.map((item) => (
                  <EventCard key={item.id} item={item} />
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredEvents
              .filter((item) => !item.isActive)
              .map((item) => (
                <EventCard key={item.id} item={item} />
              ))}
          </div>
        )}

        {/* Summary List Footer Block */}
        <div className="mt-14 rounded-2xl border border-primary/30 bg-[#141b26]/90 p-6 backdrop-blur-md md:p-8">
          <h4 className="mb-4 text-lg font-bold text-foreground md:text-xl">
            {t("subtitle")}
          </h4>
          <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {EVENTS_ITEMS.map((item) => (
              <li
                key={`list-${item.id}`}
                className="flex items-start gap-2.5 text-sm text-muted-foreground"
              >
                <IconCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <span>
                  <strong className="font-semibold text-foreground">
                    {t(item.titleKey)}
                  </strong>{" "}
                  — {t(item.locationKey)}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
