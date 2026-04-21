import Image from "next/image";
import { Link } from "@/i18n/routing";

import { setRequestLocale } from "next-intl/server";
import { useTranslations } from "next-intl";

import { Button } from "@/components/ui/button";
import { ServiceCards } from "@/components/ui/service-cards";

export default function ServicesPage({
  params: { locale },
}: {
  params: { locale: string };
}) {
  setRequestLocale(locale);

  const t = useTranslations("ServicesPage");

  return (
    <section className="relative overflow-hidden md:mb-20">
      {/* <section className="absolute -left-24 -z-10 flex w-full justify-start">
        <Image
          src={`/logo/clg-logo-gris.png`}
          alt="cloning equine"
          height="1000"
          width="1000"
          className="h-auto w-2/5 object-cover object-center opacity-20"
        />
      </section> */}

      <section className="z-20 pb-16 pt-16 lg:pb-10">
        <div className="flex w-full flex-col items-start justify-between gap-8 lg:flex-row">
          <div className="flex h-full max-w-2xl flex-col items-start justify-center gap-4 md:py-0">
            <p className="bg-gradient-to-b from-neutral-200 to-neutral-500 bg-clip-text pb-8 text-4xl font-bold text-transparent sm:text-7xl">
              {/* //- title */}
              {t("services-title")}
            </p>
            <h1 className="max-w-lg text-justify text-sm md:text-base">
              {/* //- h1 title */}
              {t("h1-title-services")}
            </h1>
            <h2 className="max-w-lg text-justify text-sm md:text-base">
              {t("h2-title-services")}
            </h2>

            <Button
              asChild
              variant={"secondary"}
              className="mt-4 w-full capitalize lg:w-fit"
            >
              <Link href="/contact">{t("contact-button-title")}</Link>
            </Button>
          </div>

          <Image
            src={`/services/service-cloning.webp`}
            alt="jordans"
            height="1920"
            width="1080"
            className="z-20 h-auto w-[650px] rounded-xl object-cover"
          />
        </div>
      </section>

      <section className="py-16 md:mt-6 md:py-24">
        <div className="flex w-full flex-col items-center justify-center gap-4 text-justify lg:text-center">
          <p className="text-4xl font-bold md:text-6xl">{t("our-services")}</p>

          <h3 className="max-w-4xl text-lg">{t("services-description")}</h3>
        </div>
        <ServiceCards />
      </section>
    </section>
  );
}
