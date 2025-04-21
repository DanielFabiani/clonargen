import { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { siteConfig } from "@/config/site";
export async function generateMetadata({
  params: { locale },
}: {
  params: { locale: string };
}): Promise<Metadata> {
  // Obtener las traducciones para los metadatos desde el namespace "Metadata"
  const t = await getTranslations({ locale, namespace: "Metadata" });
  return {
    metadataBase: siteConfig.getMetadataBase(),
    title: t("title-services"),
    description: t("description-services"),
    twitter: {
      card: "summary_large_image",
    },
  };
}

export default function ServicesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
