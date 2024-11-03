"use client";

import { useIsMobile } from "@/hooks/use-mobile";
import { MobileNavbar } from "./mobile-navbar";
import { DesktopNavbar } from "./desktop-navbar";
import { useMediaQuery } from "@/hooks/use-media-query";

export const MainNavbar = () => {
  const isMobile = useMediaQuery("(max-width: 768px)");

  if (isMobile) {
    return <MobileNavbar />;
  }

  return <DesktopNavbar />;
};
