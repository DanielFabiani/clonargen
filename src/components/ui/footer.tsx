"use client";

import Image from "next/image";
import Link from "next/link";
import { Button } from "./button";
import {
  IconBrandFacebook,
  IconBrandInstagram,
  IconBrandLinkedin,
  IconMail,
} from "@tabler/icons-react";
import { Separator } from "./separator";
import { useTranslations } from "next-intl";

export const Footer = () => {
  const t = useTranslations("footer");
  return (
    <footer className="mx-auto w-full max-w-screen-2xl px-20 py-10">
      <div className="flex w-full flex-col-reverse items-center justify-between text-sm lg:flex-row">
        <Link
          href={"/"}
          className="flex flex-col items-center gap-2 py-2 text-sm font-semibold lg:flex-row lg:justify-center lg:py-0"
        >
          <Image
            src={"/logo/clg-logo-gris.png"}
            className="h-7 w-7 object-cover object-center"
            alt="logo"
            width={50}
            height={50}
          />
          Clonargen Biotech.
          <span className="pl-1 text-xs font-light">{t("rights")}</span>
        </Link>

        <div className="flex flex-col gap-2 lg:flex-row lg:gap-4">
          <Button variant={"link"} asChild className="text-lg">
            <Link href="mailto:info@clonargen.com" target="_blank">
              <IconMail size={20} className="mr-2" /> info@clonargen.com
            </Link>
          </Button>
          <div className="flex justify-between gap-2 py-3 lg:justify-end lg:py-0">
            <Button variant={"outline"} asChild size={"icon"}>
              <Link
                href={"https://www.instagram.com/clonargen/"}
                target="_blank"
                rel="noopener noreferrer"
              >
                <IconBrandInstagram size={18} />
              </Link>
            </Button>
            <Button variant={"outline"} asChild size={"icon"}>
              <Link
                href={"https://www.facebook.com/Clonargenbiotech"}
                target="_blank"
                rel="noopener noreferrer"
              >
                <IconBrandFacebook size={18} />
              </Link>
            </Button>
            <Button variant={"outline"} asChild size={"icon"}>
              <Link
                href={"https://www.instagram.com/"}
                target="_blank"
                rel="noopener noreferrer"
              >
                <IconBrandLinkedin size={18} />
              </Link>
            </Button>
          </div>
        </div>
      </div>
      <Separator orientation="horizontal" className="my-3 bg-foreground/30" />
      <div className="flex w-full items-center justify-center pt-4">
        <Link
          href={"https://danielfabiani.vercel.app/"}
          target="_blank"
          rel="noopener noreferrer"
          className="text-center text-xs text-foreground/50 hover:text-foreground"
        >
          {t("created-by")}
        </Link>
      </div>
    </footer>
  );
};
