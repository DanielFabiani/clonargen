"use client";

import { useTranslations } from "next-intl";

import { HoverEffect } from "../ui/card-hover-effect";

export function ServiceCards() {
  const t = useTranslations("ServicesPage");

  const service = [
    {
      title: t("cloning-title"),
      description: t("cloning-description"),
      header: "/home/services/Equine-Cloning.webp",
    },
    {
      title: t("genetic-editing-title"),
      description: t("genetic-editing-description"),
      header: "/home/services/Genetic-Editing.webp",
    },
    {
      title: t("genetic-bank-title"),
      description: t("genetic-bank-description"),
      header: "/home/services/Genetic-Bank.webp",
    },
    {
      title: t("embryo-cryopreservation-title"),
      description: t("embryo-cryopreservation-description"),
      header: "/home/services/Embryo-Cryopreservation.webp",
    },
    {
      title: t("stem-cell-title"),
      description: t("stem-cell-description"),
      header: "/home/services/celulas-madre.webp",
    },
    {
      title: t("icsi-title"),
      description: t("icsi-description"),
      header: "/home/services/ICSI.webp",
    },
    {
      title: t("neonatal-care-title"),
      description: t("neonatal-care-description"),
      header: "/home/services/Neonatal-Care.webp",
    },
    {
      title: t("distribution-title"),
      description: t("distribution-description"),
      header: "/home/services/Distribution-Channels.webp",
    },
  ];
  return (
    <div className="mx-auto max-w-6xl px-2">
      <HoverEffect items={service} />
    </div>
  );
}
