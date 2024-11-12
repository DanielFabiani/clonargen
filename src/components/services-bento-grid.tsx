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

export function ServicesBentoGrid() {
  return (
    <BentoGrid className="mx-auto max-w-5xl">
      {items.map((item, i) => (
        <BentoGridItem
          key={i}
          title={item.title}
          description={item.description}
          header={item.header}
          icon={item.icon}
          className={i === 3 || i === 6 ? "md:col-span-2" : ""}
        />
      ))}
    </BentoGrid>
  );
}

const items = [
  {
    title: "Genetic Bank and Cryopreservation",
    description:
      "Biopsy Collection and Genetic Preservation: Storage of over 400 historically significant equine specimens.",
    header: "/home/services/Genetic-Bank.webp",
    icon: <IconBuildingBank className="h-4 w-4 text-neutral-500" />,
  },
  {
    title: "Embryo Cryopreservation",
    description:
      "Embryo preservation is a powerful tool that allows the decoupling of production timing and location from the transfer process. Our expertise in vitrification and cryopreservation ensures optimal embryo viability, achieving birth rates comparable to those of fresh embryos.",
    header: "/home/services/Embryo-Cryopreservation.webp",
    icon: <IconBrandSnowflake className="h-4 w-4 text-neutral-500" />,
  },
  {
    title: "Stem Cell Generation and Cryopreservation",
    description:
      "We develop and apply cutting-edge protocols to generate stem cells for use in cloning and regenerative therapies. Our cryobank stores these cells for future use, ensuring rapid recovery for high- performance horses.",
    header: "/home/services/celulas-madre.webp",
    icon: <IconCell className="h-4 w-4 text-neutral-500" />,
  },
  {
    title: "Equine Cloning",
    description:
      "We create genetically identical clones, allowing for the preservation of excellence across equine disciplines.We work with all equine disciplines.",
    header: "/home/services/Equine-Cloning.webp",
    icon: <IconDna2 className="h-4 w-4 text-neutral-500" />,
  },
  {
    title: "Genetic Editing",
    description:
      "We utilize advanced transgenesis and gene- editing techniques to improve animal genetics and develop solutions for human medicine.",
    header: "/home/services/Genetic-Editing.webp",
    icon: <IconDna className="h-4 w-4 text-neutral-500" />,
  },
  {
    title: "Neonatal Care for Clones",
    description:
      "Management of foals from birth through weaning with a dedicated Equine Neonatology Unit and expansive green spaces for optimal care.",
    header: "/home/services/Neonatal-Care.webp",
    icon: <IconHorse className="h-4 w-4 text-neutral-500" />,
  },
  {
    title: "ICSI (Intracytoplasmic Sperm Injection)",
    description:
      "ICSI is a powerful tool for producing embryos from high-value donors. It offers numerous advantages, including the ability to produce embryos year-round and use sexed semen. For every 100 embryos produced through ICSI, we achieve a 75% pregnancy success rate.",
    header: "/home/services/ICSI.webp",
    icon: <IconVaccine className="h-4 w-4 text-neutral-500" />,
  },
];
