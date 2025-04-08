"use client";

import React, { ReactNode } from "react";
import { useToast } from "@/hooks/use-toast";
import { Button } from "./ui/button";

interface CopyToClipboardProps {
  textToCopy: string; // Texto que será copiado al portapapeles
  children: ReactNode; // El contenido personalizado que se mostrará (texto, ícono, etc.)
  textToast?: string; // Mensaje de confirmación al copiar el texto
}

const CopyToClipboard: React.FC<CopyToClipboardProps> = ({
  textToCopy,
  children,
  textToast,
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
      variant={"link"}
      size={"lg"}
      onClick={handleCopy}
      className="flex cursor-pointer items-center justify-center p-0 text-base text-white"
    >
      {children}
    </Button>
  );
};

export default CopyToClipboard;
