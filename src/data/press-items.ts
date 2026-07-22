export interface PressItem {
  id: string;
  title: string;
  description: string;
  image: string;
  url: string;
  outlet?: string;
  date?: string;
  type?: "news" | "youtube" | "spotify";
}

export const PRESS_ITEMS: PressItem[] = [
  {
    id: "1",
    title: '"La clonación es una herramienta biotecnológica que permite optimizar la producción animal"',
    description:
      "En La Vuelta del Perro hablamos con Nicolás Mucci, médico veterinario, director de Clonargen Biotech clonación equina, quien brindó detalles de esta técnica.",
    image: "https://www.lv16.com.ar/archivos/img/m/178424_1691164560_456.jpeg",
    url: "https://www.lv16.com.ar/sg/nota-178424/la-clonacion-es-una-herramienta-biotecnologica-que-permite-optimizar-la-produccion-animal",
    outlet: "LV16",
    date: "2023",
    type: "news",
  },
  {
    id: "2",
    title: "Clonación Equina y Biotecnología de Vanguardia en Argentina",
    description:
      "Entrevista especial sobre los avances científicos y el impacto del banco genético en el futuro del deporte hípico y polo.",
    image: "/home/garufa.jpg",
    url: "https://youtube.com",
    outlet: "YouTube Interview",
    date: "2024",
    type: "youtube",
  },
  {
    id: "3",
    title: "Podcast: El Legado de la Clonación y Selección Genética",
    description:
      "Escucha el episodio completo sobre conservación de genética equina de alto rendimiento y la experiencia Clonargen.",
    image: "/home/rodhesia.jpg",
    url: "https://spotify.com",
    outlet: "Spotify Podcast",
    date: "2024",
    type: "spotify",
  },
  {
    id: "4",
    title: "Clonargen Biotech: Innovación y Preservación Genética",
    description:
      "Reportaje sobre la primera compañía argentina especializada en la clonación equina y edición genética.",
    image: "/home/sportivo.webp",
    url: "https://example.com/press/reportaje",
    outlet: "Diario Prensa",
    date: "2025",
    type: "news",
  },
  {
    id: "5",
    title: "Avances Científicos en la Clonación de Caballos de Polo",
    description:
      "Un recorrido por los hitos más relevantes desde el primer clon de polo argentino hasta el banco genético internacional.",
    image: "/home/ciruelo.webp",
    url: "https://example.com/press/avances-cientificos",
    outlet: "Ciencia & Campo",
    date: "2026",
    type: "news",
  },
  {
    id: "6",
    title: "El Futuro del Banco Genético Equino en América Latina",
    description:
      "Análisis sobre la criopreservación de embriones y la generación de células madre para potenciar el linaje genético de campeones.",
    image: "/home/tatiana.jpg",
    url: "https://example.com/press/banco-genetico-latam",
    outlet: "Biotech Today",
    date: "2025",
    type: "news",
  },
  {
    id: "7",
    title: "Entrevista en Radio: Biotecnología Reproductiva de Alto Rendimiento",
    description:
      "Diálogo en profundidad acerca de los procedimientos biotecnológicos de clonación equina y estándares de bioseguridad internacional.",
    image: "/home/hannah-montana.webp",
    url: "https://spotify.com",
    outlet: "Radio Agro / Spotify",
    date: "2025",
    type: "spotify",
  },
  {
    id: "8",
    title: "Documental Audiovisual: Pioneros en Clonación de Caballos",
    description:
      "Documental que muestra los laboratorios de Clonargen y el cuidado intensivo neonatal de potrillos clonados.",
    image: "/home/2O-Years-of-Cloning.webp",
    url: "https://youtube.com",
    outlet: "YouTube Docu",
    date: "2024",
    type: "youtube",
  },
  {
    id: "9",
    title: "Publicación Científica: Control de Puntos Clave en la Reprogramación Celular",
    description:
      "Destacado avance en investigación científica publicado en revistas internacionales sobre eficiencia en clonación animal.",
    image: "/home/Preserving-Equine-Genetic.webp",
    url: "https://example.com/press/publicacion-cientifica",
    outlet: "Scientific Journal",
    date: "2024",
    type: "news",
  },
  {
    id: "10",
    title: "Atención Neonatal Especializada para Potros Clonavil",
    description:
      "Protocolos avanzados de enfermería e intensivo neonatal implementados en las instalaciones de Clonargen Biotech.",
    image: "/home/garufa.jpg",
    url: "https://example.com/press/neonatal-equino",
    outlet: "Veterinaria & Salud",
    date: "2023",
    type: "news",
  },
  {
    id: "11",
    title: "Convenios Académicos Internacionales e Investigación",
    description:
      "Alianzas institucionales con centros de investigación y universidades globales para impulsar la edición genética equina.",
    image: "/home/rodhesia.jpg",
    url: "https://example.com/press/convenios-academicos",
    outlet: "Academia Biotech",
    date: "2023",
    type: "news",
  },
];
