import { setRequestLocale } from "next-intl/server";
import { useTranslations } from "next-intl";
import { PRESS_ITEMS } from "@/data/press-items";
import { PressCard } from "@/components/press-card";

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
            <PressCard key={item.id} item={item} />
          ))}
        </div>
      </section>
    </main>
  );
}
