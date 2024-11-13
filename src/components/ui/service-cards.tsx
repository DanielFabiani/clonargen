"use client";

import { HoverEffect } from "../ui/card-hover-effect";

export function ServiceCards() {
  return (
    <div className="mx-auto max-w-6xl px-2">
      <HoverEffect items={service} />
    </div>
  );
}
export const service = [
  {
    title: "Cloning",
    description:
      "We create genetically identical clones, allowing for the preservation of excellence across equine disciplines. We work with all equine disciplines.",
    header: "/home/services/Equine-Cloning.webp",
  },
  {
    title: "Genetic Editing",
    description:
      "We utilize advanced transgenesis and gene- editing techniques to improve animal genetics and develop solutions for human medicine.",
    header: "/home/services/Genetic-Editing.webp",
  },
  {
    title: "Genetic Bank",
    description:
      "We offer comprehensive biopsy collection services and genetic preservation through cryobanking, storing over 400 equine specimens of historical significance. We have more than 400 specimens, among the most important in global equine production, stored in our genetic bank.",
    header: "/home/services/Genetic-Bank.webp",
  },
  {
    title: "Embryo Cryopreservation",
    description:
      "Embryo preservation is a powerful tool that allows the decoupling of production timing and location from the transfer process. Our expertise in vitrification and cryopreservation ensures optimal embryo viability, achieving birth rates comparable to those of fresh embryos.",
    header: "/home/services/Embryo-Cryopreservation.webp",
  },
  {
    title: "Stem Cell Generation",
    description:
      "We develop and apply cutting-edge protocols to generate stem cells for use in cloning and regenerative therapies. Our cryobank stores these cells for future use, ensuring rapid recovery for high- performance horses.",
    header: "/home/services/celulas-madre.webp",
  },
  {
    title: "ICSI",
    description:
      "ICSI (Intracytoplasmic Sperm Injection) is a powerful tool for producing embryos from high-value donors. It offers numerous advantages, including the ability to produce embryos year-round and use sexed semen. For every 100 embryos produced through ICSI, we achieve a 75% pregnancy success rate.",
    header: "/home/services/ICSI.webp",
  },
  {
    title: "Neonatal Care for Clones",
    description:
      "Management of foals from birth through weaning with a dedicated Equine Neonatology Unit and expansive green spaces for optimal care.",
    header: "/home/services/Neonatal-Care.webp",
  },
  {
    title: "Distribution Channels",
    description:
      "Thanks to our strategic global partnerships, Clonargen Biotech offers its services worldwide. We have no geographical boundaries, working with local laboratories to store genetic material and ensuring delivery to any destination.",
    header: "/home/services/Distribution-Channels.webp",
  },
];
