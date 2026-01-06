import Image from "next/image";
import { Link } from "@/i18n/routing";

import { setRequestLocale } from "next-intl/server";
import { useTranslations } from "next-intl";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import NumberTicker from "@/components/ui/number-ticker";
import { IconPoint, IconBrandLinkedin, IconBrandLinkedinFilled } from "@tabler/icons-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export default function AboutPage({
  params: { locale },
}: {
  params: { locale: string };
}) {
  setRequestLocale(locale);

  const t = useTranslations("AboutPage");
  return (
    <main className="md:mb-20">
      {/* about hero */}
      <section className="pb-16 pt-4 md:py-24">
        <div className="relative flex h-[70svh] w-full flex-col items-center justify-between bg-dot-black/[0.2] dark:bg-dot-white/[0.3] md:h-[30rem] md:flex-row">
          {/* Radial gradient for the container to give a faded look */}
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-white [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)] dark:bg-background"></div>

          <div className="relative z-20 flex h-full max-w-2xl flex-col items-center justify-center gap-4 sm:items-start md:mr-6 md:py-0">
            <h2 className="bg-gradient-to-b from-neutral-200 to-neutral-500 bg-clip-text pb-8 text-5xl font-bold text-transparent sm:text-7xl">
              {t("who-we-are")}
            </h2>
            <h1 className="max-w-lg text-justify text-sm md:text-base">
              {t("h1-title-about")}
            </h1>
            <h3 className="max-w-lg text-justify text-sm md:text-base">
              {t("h3-subtitle-about")}
            </h3>
            {/* boton */}
            <Button
              asChild
              variant={"secondary"}
              className="mt-4 w-full capitalize md:w-fit"
            >
              <Link href="/contact">{t("contact-button-title")}</Link>
            </Button>
          </div>
          <Image
            src="/about/about-team.webp"
            alt="jordans"
            height="600"
            width="600"
            className="z-20 rounded-xl object-cover"
          />
        </div>
      </section>

      {/* mission and vision */}
      <section className="flex flex-col gap-20 py-16 md:gap-32 md:py-24">
        <div className="flex flex-col gap-8 md:flex-row">
          <div className="flex flex-col gap-4 md:w-1/3">
            <span className="text-3xl font-bold text-primary md:text-7xl">
              {t("mission")}
            </span>

            <p className="text-justify text-base md:text-lg">
              {t("mission-description")}
            </p>
          </div>
          <div className="hidden py-6 md:flex md:w-2/3 md:py-0">
            <Image
              src="/about/mision.webp"
              alt="Our mission"
              width={700}
              height={350}
              className="aspect-video h-full w-full rounded-xl object-cover"
            />
          </div>
          {/* mobile */}
          <div className="py-6 md:hidden">
            <Image
              src="/about/mission-mobile.webp"
              alt="2O-Years-of-Cloning"
              width={1080}
              height={1350}
              className="aspect-auto h-full w-full rounded-xl object-cover"
            />
          </div>
        </div>

        <div className="flex flex-col gap-8 md:flex-row-reverse">
          <div className="flex flex-col gap-4 md:w-1/3">
            <span className="text-3xl font-bold text-primary md:text-7xl">
              {t("vision")}
            </span>

            <p className="text-justify text-base md:text-lg">
              {t("vision-description")}
            </p>
          </div>
          <div className="hidden py-6 md:flex md:w-2/3 md:py-0">
            <Image
              src="/about/vision.webp"
              alt="Our vision"
              width={700}
              height={350}
              className="aspect-video h-full w-full rounded-xl object-cover"
            />
          </div>
          {/* mobile */}
          <div className="py-6 md:hidden">
            <Image
              src="/about/vision-mobile.webp"
              alt="2O-Years-of-Cloning"
              width={1080}
              height={1350}
              className="aspect-auto h-full w-full rounded-xl object-cover"
            />
          </div>
        </div>
      </section>

      {/* experience */}
      <section className="flex flex-col gap-8 py-16 md:py-24">
        <div className="flex w-full flex-col items-center justify-center gap-4 text-center">
          <h2 className="text-4xl font-bold md:text-6xl">
            {t("h2-experience")}
          </h2>

          <p className="max-w-4xl text-lg leading-relaxed">
            {t("experience-description")}
            {/*  "experience-description":"experience-description": "En 2007, nació el primer clon de Ciruelo, el toro Gran Campeón Macho Palermo de la Raza Brangus Colorado 2006, marcando un hito en nuestra trayectoria. Este logro nos llevó a fundar Clonargen Biotech en 2011, convirtiéndonos en la primera compañía Argentina especializada en clonación equina. En 2013, celebramos otro éxito con el nacimiento del Clon 01 de Hannah Montana, primero de la raza Polo Argentino en el país." */}
          </p>
        </div>
        <div className="flex flex-col gap-20 py-6 md:py-12">
          <div className="mx-auto w-full max-w-3xl rounded-xl md:h-[400px]">
            <Image
              src="/about/ciruelo.webp"
              alt={t("ciruelo-image-alt")}
              width={700}
              height={500}
              className="h-full w-full rounded-xl object-cover object-center md:aspect-video"
            />
            <span className="text-base font-light">
              {t("ciruelo-image-alt")}
            </span>
          </div>
          <div className="mx-auto w-full max-w-3xl rounded-xl md:h-[400px]">
            <Image
              src="/about/hannah.webp"
              alt={t("hannah-montana")}
              width={700}
              height={500}
              className="h-full w-full rounded-xl object-cover object-center md:aspect-square"
            />
            <span className="text-base font-light">{t("hannah-montana")}</span>
          </div>
        </div>
      </section>

      

      {/* statistics */}
      <section className="py-16 md:py-24">
        <div className="flex flex-col gap-8 lg:flex-row">
          <div className="text-center lg:max-w-lg lg:text-left">
            <span className="text-6xl font-bold text-primary md:text-7xl">
              {t("statistics-title")}
            </span>
          </div>

          <section className="flex flex-col items-center justify-center sm:flex-row md:gap-20 lg:flex-col lg:items-start">
            <div className="flex flex-col items-center justify-between gap-14 py-6 md:items-start md:py-0 lg:flex-row">
              <div className="">
                <p className="text-8xl font-extrabold">
                  <NumberTicker value={200} />
                </p>
                <p className="max-w-56 text-wrap text-base">
                  {t("statistics-clone")}
                </p>
              </div>
              <div className="">
                <p className="text-8xl font-extrabold">
                  +<NumberTicker value={35} />%
                </p>
                <p className="max-w-56 text-wrap text-base">
                  {t("statistics-growth")}
                </p>
              </div>
            </div>

            <div className="flex flex-col items-center justify-between gap-14 py-6 md:py-0 lg:flex-row lg:items-start">
              <div className="">
                <p className="text-8xl font-extrabold">
                  <NumberTicker value={32} />%
                </p>
                <p className="max-w-56 text-wrap text-base">
                  {t("statistics-growth-rate")}
                </p>
              </div>
              <div className="">
                <p className="text-8xl font-extrabold">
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

      <section className="flex flex-col justify-between gap-20 py-16 md:py-24">
        <div className="flex flex-col gap-20 lg:flex-row">
          <div className="flex flex-col justify-start text-center lg:w-1/2">
            <div className="flex w-full flex-col text-5xl font-bold md:text-6xl lg:h-60 xl:h-fit">
              <span>{t("why-we-do")}</span>
              <span>{t("what-we-do")}</span>
            </div>
            <p className="whitespace-pre-wrap pt-6 text-justify text-base md:text-lg">
              {t("do-description")}
            </p>
          </div>
          <div className="flex flex-col justify-start text-center lg:w-1/2">
            <span className="text-5xl font-bold md:text-6xl lg:h-60 xl:h-fit">
              {t("milestones-title")}
            </span>
            <p className="whitespace-pre-wrap pt-6 text-justify text-base md:text-lg">
              {t("milestones-description")}
            </p>
          </div>
        </div>
        <div className="mx-auto max-w-5xl text-center">
          <div className="flex flex-col items-center justify-between gap-10 py-6 md:flex-row md:gap-40 md:py-0">
            <div className="">
              <p className="text-8xl font-extrabold tracking-tighter text-primary">
                +50
              </p>
              <div className="flex max-w-64 flex-col text-wrap text-base">
                {t("scientific-publications")}
              </div>
            </div>
            <div className="">
              <p className="text-8xl font-extrabold tracking-tighter text-primary">
                11
              </p>
              <div className="flex max-w-52 flex-col text-wrap text-base">
                {t("academic-framework-agreements")}
              </div>
            </div>
            <div className="">
              <p className="text-8xl font-extrabold tracking-tighter text-primary">
                5
              </p>
              <div className="flex max-w-36 flex-col text-wrap text-base">
                {t("research-agreements")}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* team */}
      <section className="flex flex-col gap-8 py-16 md:py-24">
        <div className="flex w-full flex-col items-center justify-center gap-4 text-center">
          <h2 className="text-4xl font-bold md:text-6xl">{t("team-title")}</h2>

          <p className="max-w-4xl text-lg leading-relaxed">
            {t("team-description")}
          </p>
        </div>

        <section className="grid grid-cols-1 gap-6 py-6 md:grid-cols-2 md:py-12">
          <Card className="flex flex-col border border-foreground bg-card-foreground/85 text-card">
            <CardHeader className="flex flex-row items-center justify-start gap-4">
              <Avatar>
                <AvatarImage
                  src="/about/MUCCI-NICOLÁS.webp"
                  className="object-cover"
                />
                <AvatarFallback>D-CB</AvatarFallback>
              </Avatar>
              <div>
                <CardTitle className="text-lg font-bold text-accent md:text-2xl">
                  {t("mucci-title")}
                </CardTitle>
                <CardDescription className="text-muted flex flex-row items-center gap-2">
                  <Link 
                    href="https://www.linkedin.com/in/nicol%C3%A1s-mucci-747403b2/" 
                    target="_blank"
                    className="flex flex-row items-center gap-2"
                  ><IconBrandLinkedinFilled className="text-primary" />{t("mucci-description")}</Link> 
                </CardDescription>
              </div>
            </CardHeader>
            <CardContent className="whitespace-pre-wrap text-base">
              {t("mucci-content")}
            </CardContent>
          </Card>

          <Card className="flex flex-col border border-foreground bg-transparent">
            <CardHeader className="flex flex-row items-center justify-start gap-4">
              <Avatar>
                <AvatarImage
                  src="/about/KISER-GERMAN.webp"
                  className="object-cover"
                />
                <AvatarFallback>HL</AvatarFallback>
              </Avatar>
              <div>
                <CardTitle className="text-lg font-bold text-accent md:text-2xl">
                  {t("kiser-title")}
                </CardTitle>
                <CardDescription>
                  <Link 
                    href="https://www.linkedin.com/in/kaiser-german-55b56335/" 
                    target="_blank"
                    className="flex flex-row items-center gap-2"
                  ><IconBrandLinkedin className="text-primary" />{t("kiser-description")}</Link> 
                </CardDescription>
              </div>
            </CardHeader>
            <CardContent className="whitespace-pre-wrap text-base">
              {t("kiser-content")}
            </CardContent>
          </Card>

          <Card className="flex flex-col border border-foreground bg-transparent">
            <CardHeader className="flex flex-row items-center justify-start gap-4">
              <Avatar>
                <AvatarImage
                  src="/about/SORIANO-MERCEDES.webp"
                  className="object-cover"
                />
                <AvatarFallback>HL</AvatarFallback>
              </Avatar>

              <div>
                <CardTitle className="text-lg font-bold text-accent md:text-2xl">
                  {t("soriano-title")}
                </CardTitle>
                <CardDescription>{t("soriano-description")}</CardDescription>
              </div>
            </CardHeader>
            <CardContent className="whitespace-pre-wrap text-base">
              {t("soriano-content")}
            </CardContent>
          </Card>

          <Card className="flex flex-col border border-foreground bg-transparent">
            <CardHeader className="flex flex-row items-center justify-start gap-4">
              <Avatar>
                <AvatarImage
                  src="/about/MERTIAN-JULIETA.webp"
                  className="object-cover object-center"
                />
                <AvatarFallback>HL</AvatarFallback>
              </Avatar>
              <div>
                <CardTitle className="text-lg font-bold text-accent md:text-2xl">
                  {t("mertian-title")}
                </CardTitle>
                <CardDescription>{t("mertian-description")}</CardDescription>
              </div>
            </CardHeader>
            <CardContent className="whitespace-pre-wrap text-base">
              {t("mertian-content")}
            </CardContent>
          </Card>
        </section>
      </section>

      {/* partners */}
      <section className="flex flex-col gap-8 py-16 md:py-24">
        <div className="flex w-full flex-col items-center justify-center gap-4 text-center">
          <h2 className="text-5xl font-bold md:text-6xl max-w-6xl">
            {t("partnerships-title")}
          </h2>
          <p className="max-w-4xl text-lg leading-relaxed md:text-left">
            {t("partnerships-description")}
          </p>

          <div className="mx-auto flex w-full max-w-6xl flex-col items-start justify-center gap-20 md:flex-row">
            <ul className="max-w-md space-y-3 text-left">
              <p className="pt-6 text-xl font-semibold text-accent">
                {t("partnerships-national-academic")}
              </p>
              <li className="flex">
                <IconPoint size={34} />
                {t("partnerships-national-academic-1")}
              </li>
              <li className="flex">
                <IconPoint size={30} />
                {t("partnerships-national-academic-2")}
              </li>
              <li className="flex">
                <IconPoint />
                {t("partnerships-national-academic-4")}
              </li>

              <p className="pt-6 text-xl font-semibold text-accent">
                {t("comercial-partnerships")}
              </p>
              <li className="flex">
                <IconPoint size={30} />
                {t("comercial-partnerships-1")}
              </li>
              <li className="flex">
                <IconPoint />
                {t("comercial-partnerships-2")}
              </li>
              <li className="flex">
                <IconPoint size={30} />
                {t("comercial-partnerships-3")}
              </li>
              <li className="flex">
                <IconPoint />
                {t("comercial-partnerships-4")}
              </li>
            </ul>

            <ul className="max-w-lg space-y-3 text-left">
              <p className="pt-6 text-xl font-semibold text-accent">
                {t("academic-partnerships-abroad")}
              </p>
              <li className="flex">
                <IconPoint />
                {t("academic-partnerships-abroad-1")}
              </li>
              <li className="flex">
                <IconPoint />
                {t("academic-partnerships-abroad-2")}
              </li>
              <li className="flex">
                <IconPoint />
                {t("academic-partnerships-abroad-3")}
              </li>

              <p className="pt-6 text-xl font-semibold text-accent">
                {t("academic-partnership-argentina")}
              </p>
              <li className="flex">
                <IconPoint />
                {t("academic-partnership-argentina-1")}
              </li>
              <li className="flex">
                <IconPoint />
                {t("academic-partnership-argentina-2")}
              </li>
              <li className="flex">
                <IconPoint />
                {t("academic-partnership-argentina-3")}
              </li>
              <li className="flex">
                <IconPoint />
                {t("academic-partnership-argentina-4")}
              </li>
              <li className="flex">
                <IconPoint />
                {t("academic-partnership-argentina-5")}
              </li>
              <li className="flex">
                <IconPoint />
                {t("academic-partnership-argentina-6")}
              </li>
              <li className="flex">
                <IconPoint />
                {t("academic-partnership-argentina-7")}
              </li>
              <li className="flex">
                <IconPoint />
                {t("academic-partnership-argentina-8")}
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* success stories */}
      <section className="flex flex-col gap-8 py-16 max-w-6xl mx-auto">
        <div className="flex w-full flex-col items-center justify-center gap-4 text-center">
          <h2 className="text-4xl font-bold md:text-6xl">
            {t("success-stories-title")}
          </h2>
          <div className="flex max-w-4xl flex-col gap-4 text-justify text-lg leading-relaxed md:text-left mt-6">
          <p className="max-w-4xl whitespace-pre-line text-lg leading-relaxed">
            {t("success-stories-description")}
          </p>
            <h3 className="text-xl font-bold">{t("success-stories-p1-title")}</h3>
            <p className="whitespace-pre-line">{t("success-stories-p1")}</p>
            <h3 className="text-xl font-bold">{t("success-stories-p2-title")}</h3>
            <p className="whitespace-pre-line">{t("success-stories-p2")}</p>
            <h3 className="text-xl font-bold">{t("success-stories-p3-title")}</h3>
            <p className="whitespace-pre-line">{t("success-stories-p3")}</p>
          </div>
          {/* boton a la pagina de servicios */}
          <Link href="/services">
            <Button className="mt-6">{t("services-button-title")}</Button>
          </Link>
        </div>
      </section>
    </main>
  );
}
