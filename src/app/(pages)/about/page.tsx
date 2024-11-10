import { BackgroundGradient } from "@/components/ui/background-gradient";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";

export default function AboutPage() {
  return (
    <main className="md:mb-20">
      {/* about hero */}
      <section className="py-16 md:py-24">
        <div className="dark:bg-dot-white/[0.3] bg-dot-black/[0.2] relative flex h-[70svh] w-full flex-col items-center justify-between md:h-[30rem] md:flex-row">
          {/* Radial gradient for the container to give a faded look */}
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-white [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)] dark:bg-background"></div>

          <div className="relative z-20 flex h-full max-w-2xl flex-col items-start justify-center gap-4 md:py-0">
            <p className="bg-gradient-to-b from-neutral-200 to-neutral-500 bg-clip-text pb-8 text-4xl font-bold text-transparent sm:text-7xl">
              Who We Are
            </p>
            <p className="max-w-lg text-justify text-sm md:text-base">
              We are a team of professionals pioneering the field of equine
              cloning, dedicated to preserving and enhancing the legacy of
              horses with exceptional genetic characteristics.
            </p>
            <p className="max-w-lg text-justify text-sm md:text-base">
              We are the time machine that brings the best of the past into the
              future.
            </p>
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
            height="500"
            width="500"
            className="z-20 rounded-xl object-contain"
          />
        </div>
      </section>

      {/* mission and vision */}
      <section className="flex flex-col gap-20 py-16 md:py-24">
        <div className="flex flex-col gap-8 md:flex-row">
          <div className="flex w-1/3 flex-col gap-4">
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
          <div className="w-2/3 py-6 md:py-0">
            <Image
              src="/home-about-1.jpg"
              alt="hero-about"
              width={700}
              height={350}
              className="aspect-video h-full w-full rounded-xl object-cover"
            />
          </div>
        </div>

        <div className="flex flex-col gap-8 md:flex-row-reverse">
          <div className="flex w-1/3 flex-col gap-4">
            <span className="text-3xl font-bold text-primary md:text-7xl">
              Vision
            </span>

            <p className="text-justify text-base md:text-lg">
              Our vision is to be the global leader in reproductive
              biotechnologies, charting the future course of equine reproduction
              worldwide.
            </p>
          </div>
          <div className="w-2/3 py-6 md:py-0">
            <Image
              src="/home-about-1.jpg"
              alt="hero-about"
              width={700}
              height={350}
              className="aspect-video h-full w-full rounded-xl object-cover"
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
          <div className="mx-auto h-[500px] w-full max-w-6xl rounded-xl">
            <Image
              src="/home-about-1.jpg"
              alt="hero-about"
              width={700}
              height={500}
              className="aspect-square h-full w-full rounded-xl object-cover object-center"
            />
            <span className="text-base font-light">
              Ciruelo, Palermo Grand Champion Bull of the Brangus Colorado.
            </span>
          </div>
          <div className="mx-auto h-[500px] w-full max-w-6xl rounded-xl">
            <Image
              src="/home-about-1.jpg"
              alt="hero-about"
              width={700}
              height={500}
              className="aspect-square h-full w-full rounded-xl object-cover object-center"
            />
            <span className="text-base font-light">
              Ciruelo, Palermo Grand Champion Bull of the Brangus Colorado.
            </span>
          </div>
        </div>
      </section>

      {/* statistics */}
      <section className="flex flex-col gap-8 py-16 md:py-24">
        <div className="flex flex-col gap-8 md:flex-row">
          <div className="">
            <span className="text-3xl font-bold text-primary md:text-7xl">
              Looking towards the future
            </span>
          </div>
          <div className="py-6 md:py-0">
            <Image
              src="/home-about-1.jpg"
              alt="hero-about"
              width={700}
              height={350}
              className="aspect-video h-full w-full rounded-xl object-cover"
            />
          </div>
        </div>
      </section>
    </main>
  );
}
