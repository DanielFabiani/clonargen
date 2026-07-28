import { useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
import { Button } from "@/components/ui/button";
import { PRESS_ITEMS } from "@/data/press-items";
import { PressCard } from "./press-card";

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
            <PressCard key={item.id} item={item} />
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
