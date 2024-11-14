import type { Metadata } from "next";
import { Inter as FontSans } from "next/font/google";
import "./globals.css";
import { cn } from "../lib/utils";
import { ThemeProvider } from "@/components/theme-provider";
import { MainNavbar } from "@/components/navigation-bar/main-navbar";
import { Footer } from "@/components/ui/footer";
import { Toaster } from "@/components/ui/toaster";

const fontSans = FontSans({ subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = {
  title: "Clonargen Biotech | Cloning Equine",
  description: "Cloning Equine",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className="scroll-smooth transition-colors duration-300 [&_*]:transition-colors"
      suppressHydrationWarning
    >
      <body className={cn("", fontSans.variable)}>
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
        </ThemeProvider>
      </body>
    </html>
  );
}
