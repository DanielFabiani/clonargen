import Image from "next/image";
import Link from "next/link";

import { setRequestLocale } from "next-intl/server";
import { useTranslations } from "next-intl";

import { Button } from "@/components/ui/button";

import { ExternalLinkIcon } from "@radix-ui/react-icons";
import {
  IconBrandFacebook,
  IconBrandInstagram,
  IconBrandWhatsapp,
  IconCopy,
  IconMail,
} from "@tabler/icons-react";
import CopyToClipboard from "@/components/copyToClipboard";
import ContactForm from "@/components/contact-form";

export default function ContactPage({
  params: { locale },
}: {
  params: { locale: string };
}) {
  setRequestLocale(locale);

  const t = useTranslations("ContactPage");

  return (
    <section className="mx-auto max-w-6xl md:mb-20">
      <section className="flex flex-col gap-20 py-12 md:pb-16">
        <div className="flex w-full items-center justify-center">
          <div className="flex h-full max-w-5xl items-center justify-center py-0">
            <p className="bg-gradient-to-b from-neutral-200 to-neutral-500 bg-clip-text pb-4 text-4xl font-bold text-transparent sm:text-6xl lg:pb-8">
              {t("contact-title")}
            </p>
          </div>
        </div>

        <div className="flex w-full flex-col justify-center gap-6 py-8 md:py-12">
          <section className="flex h-full w-full flex-col items-start justify-between gap-10 md:flex-row-reverse">
            {/* <Image
              src={`/contact.webp`}
              alt="cloning location"
              height="1920"
              width="1080"
              className="h-auto w-full max-w-lg rounded-xl object-cover shadow-md lg:max-w-[600px]"
            /> */}

            {/* Contact Form */}
            <ContactForm />
            {/* textos de contacto */}
            <div className="flex h-full w-full flex-col gap-20">
              <div className="flex w-full flex-col gap-3 md:w-fit">
                <h2 className="text-center text-3xl font-bold md:text-left md:text-4xl">
                  {t("write-us")}
                </h2>
                <div className="flex flex-col">
                  <span className="text-lg font-semibold">{t("email")}</span>
                  <Button
                    variant={"link"}
                    asChild
                    className="w-fit p-0 text-lg"
                  >
                    <Link
                      href="mailto:info@clonargen.com"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <IconMail size={20} className="mr-2" /> info@clonargen.com
                    </Link>
                  </Button>
                </div>

                <div className="flex flex-col">
                  <div className="flex w-fit flex-col">
                    <span className="text-lg font-semibold">{t("phone")}</span>
                    <CopyToClipboard
                      textToCopy="+54 9 2266 66-1306"
                      textToast={t("copy-to-clipboard")}
                      className="w-fit p-0 text-base"
                    >
                      +54 9 2266 66-1306 <IconCopy className="ml-3 h-4 w-4" />
                    </CopyToClipboard>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-lg font-semibold">
                      {t("follow-us")}
                    </span>
                    <div className="flex justify-start gap-4 py-4 md:justify-start">
                      <Button variant={"outline"} asChild size={"icon"}>
                        <Link
                          href={"https://www.instagram.com/clonargen/"}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <IconBrandInstagram size={28} />
                        </Link>
                      </Button>
                      <Button variant={"outline"} asChild size={"icon"}>
                        <Link
                          href={"https://www.facebook.com/Clonargenbiotech"}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <IconBrandFacebook size={28} />
                        </Link>
                      </Button>
                      {/* Poner aca el boton de WhatsApp */}
                      <Button variant={"outline"} asChild size={"icon"}>
                        <Link
                          href={
                            "https://wa.me/5492266661306?text=Hola,%20quiero%20información%20sobre%20clonación%20equina"
                          }
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <IconBrandWhatsapp size={28} />
                        </Link>
                      </Button>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex w-full flex-col gap-6 md:w-96">
                <h2 className="text-center text-3xl font-bold md:text-left md:text-4xl">
                  {t("location-title")}
                </h2>
                <p className="max-w-2xl text-left text-base md:text-lg">
                  {t("location-description")}
                </p>

                <div className="flex flex-col gap-10 md:gap-6">
                  <div className="flex flex-col gap-2">
                    {/* <span className="text-lg font-semibold">
                    {t("address-title")}
                  </span> */}
                    <span>{t("address-description")}</span>
                    <Button
                      asChild
                      variant={"link"}
                      className="w-fit p-0 text-base"
                    >
                      <Link
                        href={
                          "https://www.google.com.ar/maps/place/Clonargen+Biotech/@-34.5658242,-59.048096,13z/data=!4m6!3m5!1s0x95bc87d848ffafed:0x8cdfb51800a24d58!8m2!3d-34.5559838!4d-59.0300529!16s%2Fg%2F11sw6g8k00?entry=ttu&g_ep=EgoyMDI0MTExMi4wIKXMDSoASAFQAw%3D%3D"
                        }
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {t("open-map")}{" "}
                        <ExternalLinkIcon className="ml-2 h-4 w-4" />
                      </Link>
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
        {/* Location section */}
        <section className="flex w-full max-w-6xl justify-center">
          <div className="aspect-square w-full max-w-lg overflow-hidden rounded-xl shadow-md sm:aspect-video lg:aspect-[16/9] lg:max-w-4xl">
            <iframe
              src="https://maps.google.com/maps?q=Clonargen%20Biotech,%20Argentina&t=&z=14&ie=UTF8&output=embed"
              width="100%"
              className="-mt-[120px] h-[calc(100%+120px)] border-0"
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </section>
      </section>
    </section>
  );
}
