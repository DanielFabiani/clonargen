import Image from "next/image";
import Link from "next/link";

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
import { IconQuotes } from "@tabler/icons-react";

export default function HomePage({
  params: { locale },
}: {
  params: { locale: string };
}) {
  // Enable static rendering, debe ir en cada page
  setRequestLocale(locale);

  const t = useTranslations("HomePage");
  return (
    <main className="pt-8 md:mb-20">
      <HeroEffect />

      {/* About */}
      <section className="flex flex-col gap-8 py-16 md:flex-row md:py-24">
        <div className="max-w-lg space-y-8">
          <div className="flex flex-col text-center md:text-left">
            <span className="text-5xl font-bold uppercase text-primary md:text-7xl">
              {t("20-years-title")}
            </span>{" "}
            <span className="text-2xl font-semibold leading-6">
              {t("20-years-subtitle")}
            </span>
          </div>
          <p className="text-justify text-sm md:text-base">
            {t("20-years-description")}
          </p>
        </div>
        {/* desktop */}
        <div className="hidden py-6 md:flex md:py-0">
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

      <section className="flex flex-col gap-8 py-16 md:flex-row-reverse md:py-24">
        <div className="max-w-lg space-y-8 text-center md:text-left">
          <div className="flex flex-col space-y-2">
            <span className="text-4xl font-bold text-primary md:text-4xl">
              {t("preserving-equine-genetic-title")}
            </span>{" "}
            <span className="text-2xl font-semibold md:text-2xl">
              {t("preserving-equine-genetic-subtitle")}
            </span>
          </div>
          <p className="text-justify text-sm md:text-base">
            {t("preserving-equine-genetic-description")}
          </p>
        </div>
        <div className="hidden py-6 md:flex md:py-0">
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

      {/* Services */}
      <section className="flex flex-col gap-8 py-16 md:py-24">
        <div className="flex w-full flex-col items-center justify-center gap-4 text-center">
          <h2 className="text-4xl font-bold capitalize md:text-6xl">
            {t("services-title")}
          </h2>
          {/* <span className="text-primary">for Equine Excellence</span> */}
          <p className="max-w-2xl leading-relaxed">
            {t("services-description")}
          </p>
          <Button
            variant={"secondary"}
            size={"lg"}
            asChild
            className="mt-4 capitalize"
          >
            <Link href="/contact">{t("contact-button-title")}</Link>
          </Button>
        </div>
        <div className="py-6 md:py-12">
          <ServicesBentoGrid />
        </div>
      </section>
      <section className="mx-auto flex w-full flex-col gap-6 py-6 text-center md:pb-32 md:pt-12">
        <h3 className="mx-auto w-full max-w-2xl text-2xl font-semibold md:text-4xl">
          <IconQuotes className="h-16 w-16 text-accent" />
          Every horse is a story worth listening to, but more importantly, a new
          story to be told.
        </h3>
        <span className="text-8xl font-extrabold text-accent md:text-9xl">
          100%
        </span>
        <span className="-mt-8 text-base font-light md:text-xl">
          passion in the process.
        </span>
      </section>
      {/* Research and Academic Partnerships */}
      <section className="flex flex-col gap-8 py-16 md:py-24">
        <div className="flex w-full flex-col items-center justify-center gap-8">
          <h2 className="max-w-3xl text-center text-4xl font-bold md:text-6xl">
            Research and Academic Partnerships{" "}
          </h2>
          <span className="max-w-2xl leading-relaxed">
            We are the time machine that brings the best of the past into the
            future.
          </span>
        </div>
        <div className="grid grid-cols-1 gap-6 py-6 md:grid-cols-3 md:py-12">
          <Card className="flex flex-col border border-foreground bg-transparent">
            <CardHeader className="h-1/5">
              <CardTitle className="text-lg font-bold text-accent md:text-2xl">
                Clonargen’s Scientific Contributions
              </CardTitle>
              {/* <CardDescription>Card Description</CardDescription> */}
            </CardHeader>
            <CardContent className="h-4/5 text-lg">
              Clonargen has achieved significant milestones in biotechnology,
              reaching pioneering advances in the cloning of diverse species,
              including high-performance horses. With more than 50
              internationally recognized scientific publications, our team has
              received wide global recognition, positioning us as leaders in
              academia and science.
            </CardContent>
            <CardFooter>
              <Button asChild variant={"secondary"} className="w-full">
                <Link href="/about" className="capitalize">
                  about us
                </Link>
              </Button>
            </CardFooter>
          </Card>
          <Card className="flex flex-col justify-between border border-foreground bg-transparent">
            <CardHeader className="h-1/5">
              <CardTitle className="text-lg font-bold text-accent md:text-2xl">
                Global Academic Collaborations
              </CardTitle>
              {/* <CardDescription>Card Description</CardDescription> */}
            </CardHeader>
            <CardContent className="h-4/5 text-lg">
              As a training center for undergraduate and graduate students,
              Clonargen fosters the exchange of knowledge and the creation of
              new research channels through strategic alliances with
              universities and research centers around the world. These academic
              agreements include 11 collaboration agreements and 5 research
              agreements, allowing constant feedback and the development of
              innovative projects in reproductive biotechnology.
            </CardContent>
            <CardFooter>
              <Button asChild variant={"default"} className="w-full">
                <Link href="/contact" className="capitalize">
                  contact us
                </Link>
              </Button>
            </CardFooter>
          </Card>
          <Card className="flex flex-col justify-between border border-foreground bg-transparent">
            <CardHeader className="h-1/5">
              <CardTitle className="text-lg font-bold text-accent md:text-2xl">
                Associated Academic Institutions
              </CardTitle>
              {/* <CardDescription>Card Description</CardDescription> */}
            </CardHeader>
            <CardContent className="h-4/5 text-lg">
              Our partnerships include prestigious institutions nationally and
              internationally, such as the National Institute of Agricultural,
              Food, and Environmental Research in France, the Autonomous
              University of Barcelona in Spain, and the University of Florida in
              the United States, among others. In Argentina, we work with
              multiple national universities, including La Plata, Rio Cuarto and
              Buenos Aires, consolidating our commitment to academic excellence
              and advancement in equine biotechnology.
            </CardContent>
            <CardFooter>
              <Button asChild variant={"secondary"} className="w-full">
                <Link href="/services" className="capitalize">
                  our services
                </Link>
              </Button>
            </CardFooter>
          </Card>
        </div>
      </section>

      {/* Impact and Philosophy */}
      <section className="flex flex-col gap-8 py-16 md:py-24">
        <div className="flex w-full flex-col items-center justify-between gap-8 md:flex-row">
          <div className="max-w-lg text-left">
            <h2 className="max-w-3xl pb-6 text-4xl font-bold md:text-6xl">
              Impact and Philosophy
            </h2>
            <p className="text-justify text-lg leading-relaxed">
              We recognize the profound impact an animal can have on a
              person&apos;s life, and we are proud to offer a second chance to
              those animals once thought lost, preserving their genetic legacy.
              With an unwavering vision and an unwavering commitment to
              reproductive biotechnology, we have revolutionized equine cloning,
              allowing us to bring the best of the past into the future and
              contribute to the development of elite animals that inspire and
              transcend generations.
            </p>
          </div>
          <div className="hidden py-6 md:flex md:py-0">
            <Image
              src="/home/Impact-and-Philosophy.webp"
              alt="Impact and Philosophy"
              width={800}
              height={400}
              className="aspect-video h-full w-full rounded-xl object-cover"
            />
          </div>
          {/* mobile */}
          <div className="py-6 md:hidden">
            <Image
              src="/home/Impact-and-Philosophy-mobile.webp"
              alt="2O-Years-of-Cloning"
              width={1080}
              height={1350}
              className="aspect-auto h-full w-full rounded-xl object-cover"
            />
          </div>
        </div>
      </section>
      {/* Contact, lo mismo que en la pagina */}
      {/* <section className="flex flex-col gap-8 py-16 md:py-24" id="contact">
        Contacto
      </section> */}
    </main>
  );
}
