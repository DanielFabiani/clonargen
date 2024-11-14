import { ExternalLinkIcon } from "@radix-ui/react-icons";
import Image from "next/image";
import Link from "next/link";

export default function ContactPage() {
  return (
    <section className="md:mb-20">
      <section className="py-16 md:py-24">
        <div className="flex w-full items-center justify-center">
          <div className="flex h-full max-w-4xl items-center justify-center md:py-0">
            <p className="bg-gradient-to-b from-neutral-200 to-neutral-500 bg-clip-text pb-8 text-4xl font-bold text-transparent sm:text-7xl">
              Ready to contact us?
            </p>
          </div>
        </div>
        <div className="flex w-full flex-col justify-center gap-4 py-16">
          <h2 className="text-left text-4xl font-bold md:text-5xl">
            Ubicación
          </h2>

          <div className="flex h-full w-full flex-col items-start justify-between md:flex-row">
            <Image
              src={`/maps-clonargen.webp`}
              alt="cloning"
              height="1920"
              width="1080"
              className="h-auto w-[650px] rounded-xl object-cover shadow-md"
            />

            <div>
              <p className="max-w-2xl text-left text-sm md:text-lg">
                We are here to help you with your equine cloning needs.
              </p>
              <span>Dirección</span>
              <span>RP34 Luján, Buenos Aires, Argentina.</span>
              <Link
                href={
                  "https://www.google.com.ar/maps/place/Clonargen+Biotech/@-34.5658242,-59.048096,13z/data=!4m6!3m5!1s0x95bc87d848ffafed:0x8cdfb51800a24d58!8m2!3d-34.5559838!4d-59.0300529!16s%2Fg%2F11sw6g8k00?entry=ttu&g_ep=EgoyMDI0MTExMi4wIKXMDSoASAFQAw%3D%3D"
                }
                target="_blank"
              >
                Abrir en maps <ExternalLinkIcon className="ml-2 h-5 w-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </section>
  );
}
