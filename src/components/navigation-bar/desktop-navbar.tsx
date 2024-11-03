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
import { navigationMenuTriggerStyle } from "@/components/ui/navigation-menu";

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

{
  /* <NavigationMenu>
<NavigationMenuList>
  <NavigationMenuItem>
    <NavigationMenuTrigger>Getting started</NavigationMenuTrigger>
    <NavigationMenuContent>
      <ul className="grid gap-3 p-4 md:w-[400px] lg:w-[500px] lg:grid-cols-[.75fr_1fr]">
        <li className="row-span-3">
          <NavigationMenuLink asChild>
            <a
              className="flex h-full w-full select-none flex-col justify-end rounded-md bg-gradient-to-b from-muted/50 to-muted p-6 no-underline outline-none focus:shadow-md"
              href="/"
            >
              <Icons.logo className="h-6 w-6" />
              <div className="mb-2 mt-4 text-lg font-medium">
                shadcn/ui
              </div>
              <p className="text-sm leading-tight text-muted-foreground">
                Beautifully designed components built with Radix UI and
                Tailwind CSS.
              </p>
            </a>
          </NavigationMenuLink>
        </li>
        <ListItem href="/docs" title="Introduction">
          Re-usable components built using Radix UI and Tailwind CSS.
        </ListItem>
        <ListItem href="/docs/installation" title="Installation">
          How to install dependencies and structure your app.
        </ListItem>
        <ListItem href="/docs/primitives/typography" title="Typography">
          Styles for headings, paragraphs, lists...etc
        </ListItem>
      </ul>
    </NavigationMenuContent>
  </NavigationMenuItem>

  <NavigationMenuItem>
    <NavigationMenuTrigger>Components</NavigationMenuTrigger>
    <NavigationMenuContent>
      <ul className="grid w-[400px] gap-3 p-4 md:w-[500px] md:grid-cols-2 lg:w-[600px] ">
        {components.map((component) => (
          <ListItem
            key={component.title}
            title={component.title}
            href={component.href}
          >
            {component.description}
          </ListItem>
        ))}
      </ul>
    </NavigationMenuContent>
  </NavigationMenuItem>

  <NavigationMenuItem>
    <Link href="/docs" legacyBehavior passHref>
      <NavigationMenuLink className={navigationMenuTriggerStyle()}>
        Documentation
      </NavigationMenuLink>
    </Link>
  </NavigationMenuItem>

</NavigationMenuList>
</NavigationMenu> */
}
