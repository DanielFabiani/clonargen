import { Metadata } from "next";

export const metadata: Metadata = {
  title: "About | Clonargen Biotech",
  description: "Cloning Equine",
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
