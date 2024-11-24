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
import { IconPoint } from "@tabler/icons-react";
import Image from "next/image";
import Link from "next/link";

export default function AboutPage() {
  return (
    <main className="md:mb-20">
      {/* about hero */}
      <section className="pb-16 pt-4 md:py-24">
        <div className="relative flex h-[70svh] w-full flex-col items-center justify-between bg-dot-black/[0.2] dark:bg-dot-white/[0.3] md:h-[30rem] md:flex-row">
          {/* Radial gradient for the container to give a faded look */}
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-white [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)] dark:bg-background"></div>

          <div className="relative z-20 flex h-full max-w-2xl flex-col items-center justify-center gap-4 sm:items-start md:py-0">
            <h2 className="bg-gradient-to-b from-neutral-200 to-neutral-500 bg-clip-text pb-8 text-5xl font-bold text-transparent sm:text-7xl">
              Who We Are
            </h2>
            <h1 className="max-w-lg text-justify text-sm md:text-base">
              We are a team of professionals pioneering the field of equine
              cloning, dedicated to preserving and enhancing the legacy of
              horses with exceptional genetic characteristics.
            </h1>
            <h3 className="max-w-lg text-justify text-sm md:text-base">
              We are the time machine that brings the best of the past into the
              future.
            </h3>
            {/* boton */}
            <Button
              asChild
              variant={"secondary"}
              className="mt-4 w-full capitalize md:w-fit"
            >
              <Link href="/contact">contact us</Link>
            </Button>
          </div>
          <Image
            src={`/about-team.png`}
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
              Mission
            </span>

            <p className="text-justify text-base md:text-lg">
              Our mission is to lead the development and application of
              reproductive biotechnologies, specializing in horse cloning and
              the use of stem cells. We strive to provide innovative solutions
              and collaborate in groundbreaking research projects on a global
              scale.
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
              Vision
            </span>

            <p className="text-justify text-base md:text-lg">
              Our vision is to be the global leader in reproductive
              biotechnologies, charting the future course of equine reproduction
              worldwide.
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
            20 YEARS of Cloning Experience
          </h2>

          <p className="max-w-4xl text-lg leading-relaxed">
            In 2007, we successfully cloned Ciruelo, the 2006 Palermo Grand
            Champion Bull of the Brangus Colorado breed, marking a key milestone
            in our journey. This breakthrough led to the establishment of
            Clonargen Biotech in 2011, making us Argentina’s first equine
            cloning company. In 2013, we further cemented our leadership with
            the birth of Clone 01 of Hannah Montana, the first Polo Argentino
            horse clone.
          </p>
        </div>
        <div className="flex flex-col gap-20 py-6 md:py-12">
          <div className="mx-auto w-full max-w-3xl rounded-xl md:h-[400px]">
            <Image
              src="/about/ciruelo.webp"
              alt="experience"
              width={700}
              height={500}
              className="h-full w-full rounded-xl object-cover object-center md:aspect-video"
            />
            <span className="text-base font-light">
              Ciruelo, Palermo Grand Champion Bull of the Brangus Colorado.
            </span>
          </div>
          <div className="mx-auto w-full max-w-3xl rounded-xl md:h-[400px]">
            <Image
              src="/about/hannah.webp"
              alt="hero-about"
              width={700}
              height={500}
              className="h-full w-full rounded-xl object-cover object-center md:aspect-square"
            />
            <span className="text-base font-light">
              Ciruelo, Palermo Grand Champion Bull of the Brangus Colorado.
            </span>
          </div>
        </div>
      </section>

      {/* statistics */}
      <section className="py-16 md:py-24">
        <div className="flex flex-col md:flex-row">
          <div className="max-w-lg text-center md:text-left">
            <span className="text-3xl font-bold text-primary md:text-7xl">
              Looking towards the future
            </span>
          </div>

          <section className="flex flex-col gap-10">
            <div className="flex flex-col items-center justify-between gap-20 py-6 md:flex-row md:py-0">
              <div className="">
                <p className="text-8xl font-extrabold tracking-tighter">
                  <NumberTicker value={200} />
                </p>
                <span className="text-base">Clones produced annually.</span>
              </div>
              <div className="">
                <p className="text-8xl font-extrabold tracking-tighter">
                  +<NumberTicker value={35} />%
                </p>
                <span className="text-base">
                  Annual growth rate in productivity.
                </span>
              </div>
            </div>

            <div className="flex flex-col items-center justify-between gap-20 py-6 md:flex-row md:py-0">
              <div className="">
                <p className="text-8xl font-extrabold tracking-tighter">
                  <NumberTicker value={32} />%
                </p>
                <span className="text-base">
                  Growth rate across all <br /> productivity indices.
                </span>
              </div>
              <div className="">
                <p className="text-8xl font-extrabold tracking-tighter">
                  <NumberTicker value={85} />%
                </p>
                <span className="text-base">Birthing success</span>
              </div>
            </div>
          </section>
        </div>
      </section>

      <section className="flex flex-col justify-between gap-20 py-16 md:py-24">
        <div className="flex flex-col gap-20 md:flex-row">
          <div className="flex flex-col justify-between text-center">
            <span className="text-3xl font-bold md:text-6xl">
              Why We Do <br /> What We Do
            </span>
            <p className="pt-6 text-justify text-base md:text-lg">
              We recognize the profound impact that an animal can have on a
              person’s life. It is our pride to offer a second chance to animals
              once thought lost by preserving their genetic legacy. Cloning has
              revolutionized the production of elite horses, allowing us to
              bring the best of the past into the future.
            </p>
          </div>
          <div className="flex flex-col justify-between text-center">
            <span className="text-3xl font-bold md:text-6xl">Milestones</span>
            <p className="pt-6 text-justify text-base md:text-lg">
              Our team has made significant contributions to biotechnology,
              achieving breakthroughs in the cloning of various species. We have
              received international recognition for our scientific publications
              and are leaders in training undergraduate and postgraduate
              students through global partnerships.
            </p>
          </div>
        </div>
        <div className="mx-auto max-w-5xl text-center">
          <div className="flex flex-col items-center justify-between gap-10 py-6 md:flex-row md:gap-40 md:py-0">
            <div className="">
              <p className="text-8xl font-extrabold tracking-tighter text-primary">
                +50
              </p>
              <span className="text-base">
                Scientific publications <br /> recognized internationally.
              </span>
            </div>
            <div className="">
              <p className="text-8xl font-extrabold tracking-tighter text-primary">
                11
              </p>
              <span className="text-base">
                Academic Framework <br /> Agreements
              </span>
            </div>
            <div className="">
              <p className="text-8xl font-extrabold tracking-tighter text-primary">
                5
              </p>
              <span className="text-base">
                Research <br /> Agreements{" "}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* team */}
      <section className="flex flex-col gap-8 py-16 md:py-24">
        <div className="flex w-full flex-col items-center justify-center gap-4 text-center">
          <h2 className="text-4xl font-bold md:text-6xl">Our Professionals</h2>

          <p className="max-w-4xl text-lg leading-relaxed">
            Our scientific and technical team is recognized worldwide for their
            expertise in cloning, research, and education. Led by Dr. Nicolás
            Mucci and supported by experts such as Dr. Germán Kiser and Dr.
            Mercedes Soriano, our team is at the forefront of equine cloning and
            neonatal care.
          </p>
        </div>

        <section className="flex flex-col justify-between gap-10 md:flex-row">
          <div className="w-full md:w-1/3">
            <Card className="flex flex-col justify-between border border-foreground bg-transparent">
              <CardHeader className="">
                <CardTitle className="text-lg font-bold text-accent md:text-2xl">
                  MUCCI, NICOLÁS
                </CardTitle>
                <CardDescription>Director of Clonargen Biotech</CardDescription>
              </CardHeader>
              <CardContent className="text-lg">
                Veterinary Medicine Degree from the National University of La
                Plata. Master&apos;s degree in Animal Production. Professor at
                the National University of San Martín, specializing in Cloning
                and Genetic Improvement. Member of the Latin American
                Biotechnology Advisory Committee by invitation of
                Argentina&apos;s Ministry of Science, Technology, and
                Innovation. Co-director of the Master&apos;s in Veterinary
                Sciences at the National University of the Republic of Uruguay.
              </CardContent>
            </Card>
          </div>
          <div className="flex w-full flex-col gap-10 md:w-2/3">
            <Card className="flex flex-col justify-between border border-foreground bg-transparent">
              <CardHeader className="">
                <CardTitle className="text-lg font-bold text-accent md:text-2xl">
                  KISER, GERMÁN
                </CardTitle>
                <CardDescription>Head of Laboratory</CardDescription>
              </CardHeader>
              <CardContent className="text-lg">
                Veterinary Medicine Degree from the National University of the
                Center of Tandil. Master&apos;s degree in Animal Production
                Sciences (Reproduction focus), specialist in Animal Health.
                Recipient of 10 national and international awards for
                achievements in genetically modified organisms (GMOs).
              </CardContent>
            </Card>
            <Card className="flex flex-col justify-between border border-foreground bg-transparent">
              <CardHeader className="">
                <CardTitle className="text-lg font-bold text-accent md:text-2xl">
                  SORIANO, MERCEDES
                </CardTitle>
                <CardDescription>
                  Head of the Neonatal Unit and Foal Clinic
                </CardDescription>
              </CardHeader>
              <CardContent className="text-lg">
                Veterinary Medicine Degree, Grand Master in Equine Veterinary
                Medicine from Tech Technological University of Spain.
              </CardContent>
            </Card>
          </div>
        </section>
      </section>

      {/* partners */}
      <section className="flex flex-col gap-8 py-16 md:py-24">
        <div className="flex w-full flex-col items-center justify-center gap-4 text-center">
          <h2 className="text-4xl font-bold md:text-6xl">
            Partnerships and Academic Collaborations
          </h2>

          <div className="mx-auto flex w-full max-w-6xl flex-col items-start justify-center gap-20 md:flex-row">
            <ul className="max-w-md space-y-3 text-left">
              <p className="pt-6 text-xl font-semibold text-accent">
                Partnerships with national academic institutions:
              </p>
              <li className="flex">
                <IconPoint />
                National Institute of Agricultural, Food, and Environmental
                Research (France)
              </li>
              <li className="flex">
                <IconPoint />
                National Institute of Agricultural Technology (Argentina, in
                preparation)
              </li>
              <li className="flex">
                <IconPoint />
                Cell Cultures Laboratory, Autonomous University of Barcelona
                (Agreement)
              </li>
              <li className="flex">
                <IconPoint />
                Ovohorse, Equine Reproduction Center in Marbella.
              </li>
              <li className="flex">
                <IconPoint />
                Equine Reproductive Clinic, Gainesville, Florida (Florida
                University)
              </li>
            </ul>
            <ul className="max-w-lg space-y-3 text-left">
              <p className="pt-6 text-xl font-semibold text-accent">
                Academic partnerships abroad:
              </p>
              <li className="flex">
                <IconPoint />
                Universidad de la República (Uruguay)
              </li>
              <li className="flex">
                <IconPoint />
                Zamorano University (Honduras)
              </li>
              <li className="flex">
                <IconPoint />
                Florida University (USA)
              </li>
              <p className="pt-6 text-xl font-semibold text-accent">
                academic partnership in argentina:
              </p>
              <li className="flex">
                <IconPoint />
                National University of Río Cuarto
              </li>
              <li className="flex">
                <IconPoint />
                National University of La Plata
              </li>
              <li className="flex">
                <IconPoint />
                National University of Buenos Aires
              </li>
              <li className="flex">
                <IconPoint />
                Catholic University of Cuyo
              </li>
              <li className="flex">
                <IconPoint />
                Catholic University of Córdoba
              </li>
              <li className="flex">
                <IconPoint />
                National University of Río Negro
              </li>
              <li className="flex">
                <IconPoint />
                Universidad del Salvador
              </li>
              <li className="flex">
                <IconPoint />
                National University of the Center
              </li>
            </ul>
          </div>
        </div>
      </section>
    </main>
  );
}
