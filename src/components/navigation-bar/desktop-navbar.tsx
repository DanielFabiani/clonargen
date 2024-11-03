"use client";

import { usePathname } from "next/navigation";
import Image from "next/image";
import Link from "next/link";

import { cn } from "@/lib/utils";
import { Button } from "../ui/button";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "../ui/navigation-menu";

const links = [
  { title: "home", href: "/" },
  {
    title: "about us",
    href: "/about",
  },
  {
    title: "our services",
    href: "/services",
  },
  { title: "contact", href: "/contact" },
];

export const DesktopNavbar = () => {
  const currentPath = usePathname();
  const isActive = (href: string) => currentPath === href;

  const filteredLinks = links.filter((link) => link.href !== "/contact");

  return (
    <header className="sticky top-0 z-50 w-full border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <NavigationMenu className="mx-auto flex w-full max-w-screen-2xl items-center justify-between px-20 pb-3 pt-9 text-sm">
        <Link
          href={"/"}
          className="flex items-center gap-2 font-semibold uppercase"
        >
          <Image
            src={"/logo/logoipsum.svg"}
            className="h-8 w-8 rounded"
            alt="logo"
            width={100}
            height={100}
          />
          clonargen <br /> biotech
        </Link>

        <NavigationMenuList>
          {filteredLinks.map((link) => (
            <NavigationMenuItem key={link.title}>
              <Link href={link.href} legacyBehavior passHref>
                <NavigationMenuLink
                  className={cn(
                    "group inline-flex h-9 w-max list-none items-center justify-center rounded-md bg-background px-4 py-2 font-medium capitalize text-foreground/70 transition-colors hover:bg-transparent hover:text-accent-foreground focus:bg-accent/80 focus:text-accent-foreground focus:outline-none disabled:pointer-events-none disabled:opacity-50 data-[active]:bg-accent/80 data-[state=open]:bg-accent/80",
                    isActive(link.href) ? "text-secondary-foreground" : "",
                  )}
                >
                  {link.title}
                </NavigationMenuLink>
              </Link>
            </NavigationMenuItem>
          ))}
        </NavigationMenuList>

        <Button>
          <Link href="/contact">Contact us</Link>
        </Button>
      </NavigationMenu>
    </header>
  );
};
