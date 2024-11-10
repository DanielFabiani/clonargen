import { BackgroundGradient } from "@/components/ui/background-gradient";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";

export default function AboutPage() {
  return (
    <main className="md:mb-20">
      {/* about hero */}
      <section className="py-16 md:py-24">
        <div className="dark:bg-dot-white/[0.3] bg-dot-black/[0.2] relative flex h-[30rem] w-full items-center justify-between">
          {/* Radial gradient for the container to give a faded look */}
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-white [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)] dark:bg-background"></div>

          <div className="relative z-20 flex h-full max-w-2xl flex-col items-start justify-center gap-4 py-0">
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
            <Button asChild variant={"secondary"} className="mt-4 capitalize">
              <Link href="/contact">contact us</Link>
            </Button>
          </div>
          <Image
            src={`/about-team.png`}
            alt="jordans"
            height="500"
            width="500"
            className="rounded-xl object-contain"
          />
        </div>
      </section>
    </main>
  );
}
