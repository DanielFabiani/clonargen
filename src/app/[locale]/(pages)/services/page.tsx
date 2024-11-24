import Image from "next/image";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { ServiceCards } from "@/components/ui/service-cards";

export default function ServicesPage() {
  return (
    <section className="relative overflow-hidden md:mb-20">
      <section className="absolute -left-24 top-6 -z-10 flex w-full justify-start">
        <Image
          src={`/logo/clg-logo-gris.png`}
          alt="jordans"
          height="2000"
          width="2000"
          className="h-auto w-2/4 object-cover object-center opacity-20"
        />
      </section>

      <section className="z-20 py-16 md:py-24">
        <div className="flex w-full flex-col items-center justify-between md:flex-row">
          <div className="flex h-full max-w-2xl flex-col items-start justify-center gap-4 md:py-0">
            <p className="bg-gradient-to-b from-neutral-200 to-neutral-500 bg-clip-text pb-8 text-4xl font-bold text-transparent sm:text-7xl">
              What We Do
            </p>
            <h1 className="max-w-lg text-justify text-sm md:text-base">
              We are the only cloning center in Argentina equipped with an
              exclusive Equine Neonatology Unit for clones and 50 hectares of
              green space to manage foals from birth until weaning.
            </h1>
            <h2 className="max-w-lg text-justify text-sm md:text-base">
              From laboratory to delivery, we care for the health of both the
              clone and the recipient mare.
            </h2>

            <Button
              asChild
              variant={"secondary"}
              className="mt-4 w-full capitalize md:w-fit"
            >
              <Link href="/contact">contact us</Link>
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

      <section className="py-16 md:py-24">
        <div className="flex w-full flex-col items-center justify-center gap-4 text-center">
          <p className="text-4xl font-bold md:text-6xl">Our Services</p>

          <h3 className="max-w-4xl text-lg leading-relaxed">
            At Clonargen Biotech, we lead the way in reproductive
            biotechnologies, offering advanced equine cloning, gene editing,
            stem cell preservation and embryo cryopreservation techniques. Our
            expert team and specialized facilities allow us to provide
            comprehensive care from laboratory to clone delivery, ensuring the
            preservation and advancement of the best equine lineages globally.
          </h3>
        </div>
        <ServiceCards />
      </section>
    </section>
  );
}
