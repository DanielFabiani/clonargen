import Image from "next/image";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
import { Button } from "@/components/ui/button";
import { PRESS_ITEMS } from "@/data/press-items";

export function PressSection() {
  const t = useTranslations("PressSection");
  const items = PRESS_ITEMS.slice(0, 5);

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
          {items.map((item) => (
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

        {/* Botón Ver Más */}
        <div className="mt-12 flex justify-center">
          <Button asChild variant="secondary" size="lg" className="min-w-44">
            <Link href="/media">{t("view-more")}</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
