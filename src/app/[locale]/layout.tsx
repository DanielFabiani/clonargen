import type { Metadata } from "next";
import { Inter as FontSans } from "next/font/google";

import { NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";
import { notFound } from "next/navigation";
import Script from 'next/script';
import { routing } from "@/i18n/routing";
import { setRequestLocale } from "next-intl/server";
import { getTranslations } from "next-intl/server";
import "./globals.css";
import { cn } from "../../lib/utils";
import { ThemeProvider } from "@/components/theme-provider";
import { MainNavbar } from "@/components/navigation-bar/main-navbar";
import { Footer } from "@/components/ui/footer";
import { Toaster } from "@/components/ui/toaster";

const fontSans = FontSans({ subsets: ["latin"], variable: "--font-sans" });

export async function generateMetadata({
  params: { locale },
}: {
  params: { locale: string };
}): Promise<Metadata> {
  // Obtener las traducciones para los metadatos desde el namespace "Metadata"
  const t = await getTranslations({ locale, namespace: "Metadata" });

  return {
    title: t("title"),
    description: t("description"),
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
            <Script
              id="metricool-tracker"
              strategy="afterInteractive"
              src="https://tracker.metricool.com/resources/be.js"
              onLoad={() => {
                (window as any).beTracker.t({ hash: "8f492ba01b14ccde82cd009ca80e4c6f" });
              }}
            />
          </ThemeProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
