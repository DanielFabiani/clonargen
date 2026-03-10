import React from "react";

import {
  IconBrandSnowflake,
  IconBuildingBank,
  IconCell,
  IconDna,
  IconDna2,
  IconHorse,
  IconVaccine,
} from "@tabler/icons-react";
import { BentoGrid, BentoGridItem } from "./ui/bento-grid";
import { useTranslations } from "next-intl";

export function ServicesBentoGrid() {
  const t = useTranslations("ServicesHomeSection");
  const items = [
    {
      title: t("genetic-bank-title"),
      description: t("genetic-bank-description"),
      header: "/home/services/Genetic-Bank.webp",
      icon: <IconBuildingBank className="h-4 w-4 text-neutral-500" />,
    },
    {
      title: t("stem-cell"),
      description: t("stem-cell-description"),
      header: "/home/services/celulas-madre.webp",
      icon: <IconCell className="h-4 w-4 text-neutral-500" />,
    },
    {
      title: t("icsi"),
      description: t("icsi-description"),
      header: "/home/services/ICSI.webp",
      icon: <IconVaccine className="h-4 w-4 text-neutral-500" />,
    },
    {
      title: t("equine-cloning"),
      description: t("equine-cloning-description"),
      header: "/home/services/Equine-Cloning.webp",
      icon: <IconDna2 className="h-4 w-4 text-neutral-500" />,
    },
    {
      title: t("embryo-cryopreservation"),
      description: t("embryo-cryopreservation-description"),
      header: "/home/services/Embryo-Cryopreservation.webp",
      icon: <IconBrandSnowflake className="h-4 w-4 text-neutral-500" />,
    },
    /* {
      title: t("genetic-editing"),
      description: t("genetic-editing-description"),
      header: "/home/services/Genetic-Editing.webp",
      icon: <IconDna className="h-4 w-4 text-neutral-500" />,
    }, */
    {
      title: t("neonatal-care"),
      description: t("neonatal-care-description"),
      header: "/home/services/Neonatal-Care.webp",
      icon: <IconHorse className="h-4 w-4 text-neutral-500" />,
    },
  ];

  return (
    <BentoGrid className="mx-auto max-w-5xl">
      {items.map((item, i) => (
        <BentoGridItem
          key={i}
          title={item.title}
          description={item.description}
          header={item.header}
          icon={item.icon}
          className={i === 0 || i === 3 || i === 4 ? "md:col-span-2" : ""}
        />
      ))}
    </BentoGrid>
  );
}
