import { Hero } from "@/components/hero";
import Image from "next/image";

export default function Home() {
  return (
    <main className="pt-8 md:mb-20">
      <Hero />

      {/* About */}
      <section className="mt-24 flex flex-col gap-8 py-16 md:flex-row md:py-24">
        <div className="max-w-lg space-y-8">
          <p className="flex flex-col text-left text-xl font-semibold leading-6 md:text-4xl">
            <span className="text-3xl font-bold text-primary md:text-7xl">
              20 YEARS
            </span>{" "}
            of Cloning Experience
          </p>
          <p className="text-justify text-sm md:text-base">
            In 2007, we successfully cloned Ciruelo, the 2006 Palermo Grand
            Champion Bull of the Brangus Colorado breed, marking a key milestone
            in our journey. This breakthrough led to the establishment of
            Clonargen Biotech in 2011, making us Argentina’s first equine
            cloning company. In 2013, we further cemented our leadership with
            the birth of Clone 01 of Hannah Montana, the first Polo Argentino
            horse clone.
          </p>
        </div>
        <div className="py-6 md:py-0">
          <Image
            src="/home-about-1.jpg"
            alt="hero-about"
            width={800}
            height={400}
            className="aspect-video h-full w-full rounded-xl object-cover"
          />
        </div>
      </section>
      <section className="flex flex-col gap-8 py-16 md:flex-row-reverse md:py-24">
        <div className="max-w-lg space-y-8 text-left">
          <p className="flex flex-col space-y-2 text-xl font-semibold leading-6 md:text-2xl">
            <span className="font-bold text-primary md:text-4xl">
              Preserving Equine Genetic Excellence
            </span>{" "}
            Innovation in Cloning and Reproductive Biotechnology
          </p>
          <p className="text-justify text-sm md:text-base">
            At Clonargen Biotech, we are committed to advancing the development
            and application of reproductive biotechnologies, particularly in
            equine cloning and stem cell research. Our goal is to preserve and
            enhance the genetic legacy of horses with exceptional traits by
            providing innovative solutions and collaborating on cutting-edge
            research projects worldwide. Our mission is to transform animal
            breeding, ensuring that the genetic excellence of the finest horses
            endures. We take pride in being the first equine cloning center in
            Argentina and in partnering with organizations around the globe to
            explore new frontiers in animal genetics.
          </p>
        </div>
        <div className="py-6 md:py-0">
          <Image
            src="/home-about-1.jpg"
            alt="hero-about"
            width={800}
            height={400}
            className="aspect-video h-full w-full rounded-xl object-cover"
          />
        </div>
      </section>
    </main>
  );
}
