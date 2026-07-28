"use client";

import { usePathname } from "next/navigation";
import Image from "next/image";
import { cn } from "@/lib/utils";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";

import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "../ui/drawer";
import { Button } from "../ui/button";
import { useState } from "react";
import Hamburger from "hamburger-react";

import { LanguageToggle } from "../ui/language-toggle";

export const MobileNavbar = () => {
  const t = useTranslations("navBar");
  const links = [
    { title: t("home"), href: "/" },
    {
      title: t("about-us"),
      href: "/about",
    },
    {
      title: t("our-services"),
      href: "/services",
    },
    {
      title: t("media"),
      href: "/media",
    },
    { title: t("contact"), href: "/contact" },
  ];
  const currentPath = usePathname();
  const isActive = (href: string) => {
    const normalizedPath = currentPath.replace(/^\/[a-z]{2}/, "");
    return normalizedPath === href;
  };

  const filteredLinks = links.filter((link) => link.href !== "/contact");

  const [open, setOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 w-full border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="mx-auto flex w-full max-w-screen-2xl items-center justify-between px-6 py-6 text-sm md:px-12">
        <Link href={"/"} className="flex items-center justify-center">
          <Image
            src={"/logo/clg-logo-completo.png"}
            className="aspect-auto h-auto w-40 object-contain object-center"
            alt="clg-logo-completo"
            width={785}
            height={318}
          />
        </Link>

        <Drawer open={open} onOpenChange={setOpen}>
          <DrawerTrigger asChild>
            <Hamburger toggled={open} toggle={setOpen} />
          </DrawerTrigger>
          <DrawerContent className="gap-4">
            <DrawerHeader>
              <DrawerTitle className="mb-2 text-2xl font-semibold">
                {t("menu")}
              </DrawerTitle>
              <DrawerDescription>
                <LanguageToggle />
              </DrawerDescription>
            </DrawerHeader>
            <div className="flex flex-col items-start justify-start gap-3 px-4 capitalize">
              {filteredLinks.map((link) => (
                <Button
                  asChild
                  variant={"ghost"}
                  key={link.title}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "flex w-full items-center justify-start px-4 py-3 text-base font-bold text-foreground/70",
                    isActive(link.href) ? "text-secondary-foreground" : "",
                  )}
                >
                  <Link href={link.href}>{link.title}</Link>
                </Button>
              ))}
            </div>
            <DrawerFooter className="pb-4">
              <DrawerClose>
                <Button className="w-full">
                  <Link href="/contact">{t("contact")}</Link>
                </Button>
              </DrawerClose>
            </DrawerFooter>
          </DrawerContent>
        </Drawer>
      </div>
    </nav>
  );
};
