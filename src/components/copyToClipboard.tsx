"use client";

import React, { ReactNode } from "react";
import { useToast } from "@/hooks/use-toast";
import { Button } from "./ui/button";
import { cn } from "../lib/utils";

interface CopyToClipboardProps {
  textToCopy: string; // Texto que será copiado al portapapeles
  children: ReactNode; // El contenido personalizado que se mostrará (texto, ícono, etc.)
  textToast?: string; // Mensaje de confirmación al copiar el texto
  buttonVariant?: "link" | "default"; // Variante del botón
  className?: string; // Clase adicional para el botón
}

const CopyToClipboard: React.FC<CopyToClipboardProps> = ({
  textToCopy,
  children,
  textToast,
  buttonVariant,
  className,
}) => {
  const { toast } = useToast();

  const handleCopy = () => {
    navigator.clipboard
      .writeText(textToCopy)
      .then(() => {
        toast({
          variant: "default",
          description: textToast ?? "Copied to clipboard",
        });
      })
      .catch((error) => {
        console.error("Error al copiar el texto: ", error);
      });
  };

  return (
    <Button
      variant={buttonVariant ?? "link"}
      size={"lg"}
      onClick={handleCopy}
      className={cn(className, "flex max-w-md flex-wrap md:flex-nowrap")}
    >
      {children}
    </Button>
  );
};

export default CopyToClipboard;
