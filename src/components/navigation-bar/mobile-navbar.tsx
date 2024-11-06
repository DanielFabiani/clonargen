"use client";

import { usePathname } from "next/navigation";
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
import { useIsMobile } from "@/hooks/use-mobile";
import Hamburger from "hamburger-react";
import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";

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

export const MobileNavbar = () => {
  const currentPath = usePathname();
  const isActive = (href: string) => currentPath === href;

  const filteredLinks = links.filter((link) => link.href !== "/contact");

  const [open, setOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 w-full border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="mx-auto flex w-full max-w-screen-2xl items-center justify-between px-6 py-6 text-sm md:px-12">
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

        <Drawer open={open} onOpenChange={setOpen}>
          <DrawerTrigger asChild>
            <Hamburger toggled={open} toggle={setOpen} />
          </DrawerTrigger>
          <DrawerContent className="gap-4">
            <DrawerHeader>
              <DrawerTitle className="text-2xl font-semibold">Menú</DrawerTitle>
              {/* <DrawerDescription>
                This action cannot be undone.
              </DrawerDescription> */}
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
                <Button className="te w-full">
                  <Link href="/contact">Contact us</Link>
                </Button>
              </DrawerClose>
            </DrawerFooter>
          </DrawerContent>
        </Drawer>
      </div>
    </nav>
  );
};
