import Image from "next/image";
import { setRequestLocale } from "next-intl/server";
import { useTranslations } from "next-intl";
import { PRESS_ITEMS } from "@/data/press-items";

export default function MediaPage({
  params: { locale },
}: {
  params: { locale: string };
}) {
  setRequestLocale(locale);

  const t = useTranslations("MediaPage");

  return (
    <main className="pb-16 pt-12 md:pb-24">
      {/* Header de la Subpágina */}
      <section className="mb-12 text-center md:mb-16">
        <div className="mx-auto max-w-4xl px-4 space-y-4">
          <h1 className="text-4xl font-bold tracking-tight text-foreground md:text-6xl">
            {t("page-title")}
          </h1>
          <p className="text-sm text-muted-foreground md:text-base max-w-2xl mx-auto">
            {t("page-description")}
          </p>
        </div>
      </section>

      {/* Grid de 4 columnas con las 11 noticias */}
      <section className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {PRESS_ITEMS.map((item) => (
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
                  sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              {/* Contenido (Título + Descripción) */}
              <div className="flex flex-1 flex-col justify-between p-5 md:p-6">
                <div className="space-y-2">
                  <h2 className="line-clamp-2 text-base font-semibold leading-snug text-foreground transition-colors duration-300 group-hover:text-primary">
                    {item.title}
                  </h2>
                  <p className="line-clamp-3 text-xs leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                </div>

                {item.outlet && (
                  <div className="mt-4 flex items-center justify-between">
                    <span className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground/70">
                      {item.outlet}
                    </span>
                    {item.date && (
                      <span className="text-[11px] text-muted-foreground/50">
                        {item.date}
                      </span>
                    )}
                  </div>
                )}
              </div>
            </a>
          ))}
        </div>
      </section>
    </main>
  );
}
