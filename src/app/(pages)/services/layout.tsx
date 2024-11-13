import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Services | Clonargen Biotech",
  description: "Cloning Equine",
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
