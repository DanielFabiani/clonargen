import Image from "next/image";
import { useTranslations } from "next-intl";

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

const MOCK_PRESS_ITEMS: PressItem[] = [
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
];

export function PressSection() {
  const t = useTranslations("PressSection");

  return (
    <section className="w-full py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-0">
        {/* Header de la sección */}
        <div className="mb-10 text-center md:mb-14">
          <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-5xl">
            {t("title")}
          </h2>
        </div>

        {/* Grid de 5 columnas */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
          {MOCK_PRESS_ITEMS.map((item) => (
            <a
              key={item.id}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col overflow-hidden rounded-xl border border-primary/[0.3] bg-[#141b26] transition-all duration-300 hover:border-primary/60 hover:shadow-lg hover:shadow-primary/10 focus:outline-none focus:ring-2 focus:ring-primary/50"
            >
              {/* Previsualización de Imagen */}
              <div className="relative aspect-square w-full overflow-hidden border-b border-white/10 bg-muted">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 20vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              {/* Contenido (Título + Descripción) */}
              <div className="flex flex-1 flex-col justify-between p-5 md:p-6">
                <div className="space-y-2">
                  <h3 className="line-clamp-2 text-base font-semibold leading-snug text-foreground transition-colors duration-300 group-hover:text-primary">
                    {item.title}
                  </h3>
                  <p className="line-clamp-3 text-xs leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                </div>

                {item.outlet && (
                  <span className="mt-4 text-[11px] font-medium uppercase tracking-wider text-muted-foreground/70">
                    {item.outlet}
                  </span>
                )}
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
