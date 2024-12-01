import { Footer } from "@/components/ui/footer";
import { cn } from "@/lib/utils";
import { Inter as FontSans } from "next/font/google";

const fontSans = FontSans({ subsets: ["latin"], variable: "--font-sans" });
export default function AppsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="bg-background" suppressHydrationWarning>
      <body className={cn("", fontSans.variable)}>
        <main className="mx-auto">{children}</main>
      </body>
    </html>
  );
}
