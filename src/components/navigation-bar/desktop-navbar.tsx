"use client";

import { usePathname } from "next/navigation";
import Image from "next/image";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";

import { cn } from "@/lib/utils";
import { Button } from "../ui/button";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  navigationMenuTriggerStyle,
} from "../ui/navigation-menu";
import { LanguageToggle } from "../ui/language-toggle";

export const DesktopNavbar = () => {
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

  return (
    <header className="sticky top-0 z-50 w-full border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <NavigationMenu className="mx-auto flex w-full max-w-screen-2xl items-center justify-between px-20 pb-3 pt-9 text-sm">
        <Link href={"/"} className="flex items-center justify-center">
          <Image
            src={"/logo/clg-logo-completo.png"}
            className="aspect-auto h-auto w-52 object-contain object-center"
            alt="clg-logo-completo"
            width={785}
            height={318}
          />
        </Link>

        <NavigationMenuList>
          {filteredLinks.map((link) => (
            <NavigationMenuItem key={link.title}>
              <NavigationMenuLink
                asChild
                className={cn(
                  "group inline-flex h-9 w-max list-none items-center justify-center rounded-md bg-background px-4 py-2 font-medium capitalize text-foreground/70 transition-colors hover:bg-transparent hover:text-accent-foreground focus:bg-accent/80 focus:text-accent-foreground focus:outline-none disabled:pointer-events-none disabled:opacity-50 data-[active]:bg-accent/80 data-[state=open]:bg-accent/80",
                  isActive(link.href) ? "text-secondary-foreground" : "",
                )}
              >
                <Link href={link.href}>{link.title}</Link>
              </NavigationMenuLink>
            </NavigationMenuItem>
          ))}
        </NavigationMenuList>

        <div className="flex items-center gap-4">
          <LanguageToggle />

          <Button>
            <Link href="/contact">{t("contact")}</Link>
          </Button>
        </div>
      </NavigationMenu>
    </header>
  );
};
