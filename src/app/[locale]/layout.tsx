import type { Metadata } from "next";
import { Inter as FontSans } from "next/font/google";

import { NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";
import { notFound } from "next/navigation";
import { MetricoolTracker } from "@/components/metricool-tracker";
import { MetaPixel } from "@/components/meta-pixel";
import { GoogleTag } from "@/components/google-tag";
import { routing } from "@/i18n/routing";
import { setRequestLocale } from "next-intl/server";
import { getTranslations } from "next-intl/server";
import "./globals.css";
import { cn } from "../../lib/utils";
import { ThemeProvider } from "@/components/theme-provider";
import { MainNavbar } from "@/components/navigation-bar/main-navbar";
import { Footer } from "@/components/ui/footer";
import { Toaster } from "@/components/ui/toaster";
import { siteConfig } from "@/config/site";

const fontSans = FontSans({ subsets: ["latin"], variable: "--font-sans" });

export async function generateMetadata({
  params: { locale },
}: {
  params: { locale: string };
}): Promise<Metadata> {
  // Obtener las traducciones para los metadatos desde el namespace "Metadata"
  const t = await getTranslations({ locale, namespace: "Metadata" });
  const baseUrl = siteConfig.getBaseUrl();
  const title = t("title");
  const description = t("description");

  return {
    metadataBase: siteConfig.getMetadataBase(),
    title,
    description,
    openGraph: {
      title,
      description,
      url: `${baseUrl}/${locale}`,
      siteName: "Clonargen Biotech",
      locale: locale === "es" ? "es_AR" : "en_US",
      type: "website",
      images: [
        {
          url: "/opengraph-image.png",
          width: 1200,
          height: 630,
          alt: "Clonargen Biotech - Líderes en clonación equina",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/opengraph-image.png"],
    },
  };
}

export async function generateStaticParams() {
  // Genera rutas estáticas para los idiomas definidos en routing
  return routing.locales.map((locale) => ({ locale }));
}

export default async function RootLayout({
  children,
  params: { locale },
}: Readonly<{
  children: React.ReactNode;
  params: { locale: string };
}>) {
  // Ensure that the incoming `locale` is valid
  if (!routing.locales.includes(locale as any)) {
    notFound();
  }

  // Enable static rendering
  setRequestLocale(locale);

  // Providing all messages to the client
  // side is the easiest way to get started
  const messages = await getMessages({ locale });

  return (
    <html
      lang={locale}
      className="scroll-smooth transition-colors duration-300"
      suppressHydrationWarning
    >
      <body className={cn("", fontSans.variable)}>
        <NextIntlClientProvider messages={messages}>
          <ThemeProvider
            attribute="class"
            defaultTheme="dark"
            enableSystem
            disableTransitionOnChange={false}
          >
            <MainNavbar />
            <main className="mx-auto max-w-screen-2xl px-6 md:px-12 lg:px-28">
              {children}
            </main>
            <Footer />
            <Toaster />
            {/* Script de Metricool */}
            <MetricoolTracker />
            {/* Script de Meta Pixel */}
            <MetaPixel />
            {/* Script de Google Tag */}
            <GoogleTag />
          </ThemeProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
