import Image from "next/image";
import { Link } from "@/i18n/routing";

import { setRequestLocale } from "next-intl/server";
import { useTranslations } from "next-intl";

import { HeroEffect } from "@/components/heroEffect";
import { ServicesBentoGrid } from "@/components/services-bento-grid";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { IconCopy, IconQuotes } from "@tabler/icons-react";

import { VideosSection } from "@/components/videos-section";
import { PressSection } from "@/components/press-section";
import { EventsSection } from "@/components/events-section";
import NumberTicker from "@/components/ui/number-ticker";
import { FAQSection } from "@/components/faq-section";
import { ExperienceCarousel } from "@/components/experience-carousel";
import { GeneticsDisciplinesSection } from "@/components/genetics-disciplines-section";

export default function HomePage({
  params: { locale },
}: {
  params: { locale: string };
}) {
  // Enable static rendering, debe ir en cada page
  setRequestLocale(locale);

  const t = useTranslations("HomePage");
  return (
    <main className="md:mb-20">
      <HeroEffect />

      {/*//- About */}
      <section className="mt-10 flex flex-col gap-8 pb-16 md:py-24 lg:flex-row">
        <div className="space-y-5 lg:w-1/2">
          <div className="flex flex-col text-center lg:text-left">
            <span className="text-5xl font-bold uppercase text-primary md:text-7xl">
              {t("20-years-title")}
            </span>{" "}
            <span className="text-2xl font-semibold leading-6">
              {t("20-years-subtitle")}
            </span>
          </div>
          <p className="whitespace-pre-wrap text-justify text-sm md:text-base">
            {t("20-years-description")}
          </p>
        </div>
        {/* desktop */}
        <div className="hidden py-6 md:flex md:py-0 lg:w-1/2">
          <Image
            src="home/2O-Years-of-Cloning.webp"
            alt="2O-Years-of-Cloning"
            width={800}
            height={400}
            className="aspect-video h-full w-full rounded-xl object-cover"
          />
        </div>
        {/* mobile */}
        <div className="py-6 md:hidden">
          <Image
            src="home/2O-Years-of-Cloning-mobile.webp"
            alt="2O-Years-of-Cloning"
            width={1080}
            height={1350}
            className="aspect-auto h-full w-full rounded-xl object-cover"
          />
        </div>
      </section>

      <section className="flex flex-col gap-8 py-16 md:py-24 lg:flex-row-reverse">
        <div className="space-y-5 lg:w-1/2">
          <div className="flex flex-col gap-2">
            <span className="text-4xl font-bold text-primary md:text-4xl">
              {t("preserving-equine-genetic-title")}
            </span>{" "}
            <span className="text-2xl font-semibold md:text-2xl">
              {t("preserving-equine-genetic-subtitle")}
            </span>
          </div>
          <p className="text whitespace-pre-wrap text-justify text-sm md:text-base">
            {t("preserving-equine-genetic-description")}
          </p>
        </div>
        <div className="hidden py-6 md:flex md:py-0 lg:w-1/2">
          <Image
            src="/home/Preserving-Equine-Genetic.webp"
            alt="Preserving-Equine Genetic"
            width={800}
            height={400}
            className="aspect-video h-full w-full rounded-xl object-cover"
          />
        </div>
        {/* mobile */}
        <div className="py-6 md:hidden">
          <Image
            src="home/Preserving-Equine-Genetic-mobile.webp"
            alt="2O-Years-of-Cloning"
            width={1080}
            height={1350}
            className="aspect-auto h-full w-full rounded-xl object-cover"
          />
        </div>
      </section>

      {/* //-statistics */}
      <section className="py-16 md:py-20">
        <div className="flex flex-col justify-center gap-20 lg:flex-row">
          <div className="text-center lg:max-w-lg lg:text-left">
            <span className="text-5xl font-bold text-primary md:text-7xl">
              {t("statistics-title")}
            </span>
          </div>

          <section className="flex flex-col items-center justify-center sm:flex-row md:gap-20 lg:flex-col lg:items-start">
            <div className="flex flex-col items-center justify-between gap-14 py-6 md:items-start md:py-0 lg:flex-row">
              <div className="">
                <p className="text-7xl font-extrabold">
                  <NumberTicker value={200} />
                </p>
                <p className="max-w-56 text-wrap text-base">
                  {t("statistics-clone")}
                </p>
              </div>
              <div className="">
                <p className="text-7xl font-extrabold">
                  +<NumberTicker value={35} />%
                </p>
                <p className="max-w-56 text-wrap text-base">
                  {t("statistics-growth")}
                </p>
              </div>
            </div>

            <div className="flex flex-col items-center justify-between gap-14 py-6 md:py-0 lg:flex-row lg:items-start">
              <div className="">
                <p className="text-7xl font-extrabold">
                  <NumberTicker value={32} />%
                </p>
                <p className="max-w-56 text-wrap text-base">
                  {t("statistics-growth-rate")}
                </p>
              </div>
              <div className="">
                <p className="text-7xl font-extrabold">
                  <NumberTicker value={85} />%
                </p>
                <p className="max-w-56 text-wrap text-base">
                  {t("statistics-birthing-success")}
                </p>
              </div>
            </div>
          </section>
        </div>
      </section>
      {/* statistics end */}

      {/* Genetics & Disciplines */}
      <GeneticsDisciplinesSection />

      {/*//- experience */}
      <section className="flex flex-col gap-8 py-16 md:py-12">
        <div className="flex w-full flex-col items-center justify-center gap-4 px-4 text-center">
          <h2 className="text-3xl font-bold md:text-5xl">
            {t("h2-experience")}
          </h2>

          <p className="max-w-4xl text-sm leading-relaxed text-muted-foreground md:text-base">
            {t("experience-description")}
          </p>
        </div>

        {/* carrusel de imágenes en sección experience */}
        <div className="py-6 md:py-12">
          <ExperienceCarousel
            items={[
              {
                src: "/home/garufa.jpg",
                alt: t("garufa"),
                name: "Garufa",
              },
              {
                src: "/home/rodhesia.jpg",
                alt: t("rodhesia"),
                name: "Rodhesia",
              },
              {
                src: "/home/sportivo.webp",
                alt: t("sportivo"),
                name: "Sportivo",
              },
              {
                src: "/home/tatiana.jpg",
                alt: t("tatiana"),
                name: "Tatiana",
              },
              {
                src: "/home/ciruelo.webp",
                alt: t("ciruelo"),
                name: "Ciruelo",
              },
              {
                src: "/home/hannah-montana.webp",
                alt: t("hannah-montana"),
                name: "Hannah Montana",
              },
              {
                src: "/home/Sasha.webp",
                alt: t("sasha"),
                name: "Sasha",
              },
              {
                src: "/home/Sage.webp",
                alt: t("sage"),
                name: "Sage",
              },
            ]}
          />
        </div>
      </section>
      {/* end experience */}

      {/*//- Videos section */}
      <VideosSection />

      {/*//- Press / Scientific Milestones Section */}
      <PressSection />

      {/*//- Events Section */}
      <EventsSection />

      {/*//- Services */}
      {/* <section className="flex flex-col gap-8 py-16 md:py-24">
        <div className="flex w-full flex-col items-center justify-center gap-4 text-center">
          <h2 className="text-4xl font-bold capitalize md:text-6xl">
            {t("services-title")}
          </h2>

          <p className="max-w-3xl whitespace-pre-wrap leading-relaxed">
            {t("services-description")}
          </p>
          <Button asChild variant={"secondary"} size={"lg"} className="mt-4">
            <Link href="/contact">{t("contact-button-title")}</Link>
          </Button>
        </div>
        <div className="py-6 md:py-12">
          <ServicesBentoGrid />
        </div>
      </section> */}
      {/*//- end Services */}

      {/*//- Quote */}
      <section className="mx-auto flex w-full flex-col gap-6 py-6 text-center md:pb-32 md:pt-12">
        <h3 className="mx-auto w-full max-w-2xl text-2xl font-semibold md:text-4xl">
          <IconQuotes className="h-16 w-16 text-accent" />
          {t("quote")}
        </h3>
        <span className="text-5xl font-extrabold text-accent md:text-8xl">
          100%
        </span>
        <span className="mx-auto -mt-4 w-full max-w-2xl text-2xl font-semibold md:text-4xl">
          {t("quote-sub")}
        </span>
      </section>

      {/* FAQs section */}
      <FAQSection />

      {/* CTA section */}
      <section className="flex flex-col items-center justify-center gap-6 px-4 py-8 text-center md:py-2">
        <h2 className="text-3xl font-bold md:text-4xl lg:max-w-3xl">
          {t("cta-cloning-title")}
        </h2>
        <Button asChild variant="secondary" size="lg">
          <Link href="/contact">{t("contact-button-title")}</Link>
        </Button>
      </section>
    </main>
  );
}
