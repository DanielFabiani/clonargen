import { BackgroundGradient } from "@/components/ui/background-gradient";
import Image from "next/image";

export default function AboutPage() {
  return (
    <main className="md:mb-20">
      {/* about hero */}
      <section className="py-16 md:py-24">
        <BackgroundGradient className="flex flex-col justify-between gap-6 rounded-[22px] bg-white p-4 dark:bg-background sm:p-10 md:flex-row">
          <div className="max-w-2xl">
            <p className="flex flex-col text-left text-xl font-semibold leading-6 md:text-4xl">
              <span className="pb-4 text-3xl font-bold text-primary md:text-7xl">
                Who We Are
              </span>{" "}
            </p>
            <p className="max-w-lg pb-4 text-justify text-sm md:text-base">
              We are a team of professionals pioneering the field of equine
              cloning, dedicated to preserving and enhancing the legacy of
              horses with exceptional genetic characteristics.
            </p>
            <p className="max-w-lg text-justify text-sm md:text-base">
              We are the time machine that brings the best of the past into the
              future.
            </p>
          </div>
          <Image
            src={`/about-team.png`}
            alt="jordans"
            height="500"
            width="500"
            className="rounded-xl object-contain"
          />
          {/* boton */}
        </BackgroundGradient>
      </section>
    </main>
  );
}
