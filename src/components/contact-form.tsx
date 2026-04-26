"use client";

import React, { useState } from "react";
import { useForm, SubmitHandler } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type FormInputs = {
  name: string;
  email: string;
  country: string;
  message: string;
};

export default function ContactForm({ className }: { className?: string }) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormInputs>();

  const [isSuccess, setIsSuccess] = useState(false);

  const onSubmit: SubmitHandler<FormInputs> = async (data) => {
    try {
      const response = await fetch("/api/send-email", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (result.success) {
        // Disparar evento Lead de Meta Pixel solo tras envío exitoso
        if (typeof window !== "undefined" && typeof window.fbq === "function") {
          window.fbq("track", "Lead");
        }

        setIsSuccess(true);
        reset();

        // Ocultar mensaje de éxito después de unos segundos
        setTimeout(() => {
          setIsSuccess(false);
        }, 5000);
      } else {
        alert(
          result.message ||
            "Lo sentimos, hubo un error al enviar el formulario.",
        );
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      alert(
        "Ocurrió un error inesperado. Por favor, intenta de nuevo más tarde.",
      );
    }
  };

  const inputStyles =
    "flex w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 transition-colors";

  return (
    <div
      className={cn(
        "w-full rounded-xl border border-border bg-card p-6 shadow-md md:p-8",
        className,
      )}
    >
      <div className="mb-6 flex flex-col gap-2">
        <h2 className="text-3xl font-bold md:text-left md:text-4xl">
          {/* Hacer la internalization de este texto */}
          Consultar sobre clonación equina.
        </h2>
        <p className="text-sm text-muted-foreground">
          Nuestro equipo científico revisara tu caso y responderá con
          información sobre la viabilidad del proceso.
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
        {/* Nombre */}
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="name"
            className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
          >
            Nombre
          </label>
          <input
            id="name"
            className={cn(
              inputStyles,
              "h-10",
              errors.name &&
                "border-destructive focus-visible:ring-destructive",
            )}
            placeholder="Tu nombre completo"
            {...register("name", { required: "El nombre es obligatorio" })}
          />
          {errors.name && (
            <span className="text-xs text-destructive">
              {errors.name.message}
            </span>
          )}
        </div>

        {/* Email */}
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="email"
            className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
          >
            Email
          </label>
          <input
            id="email"
            type="email"
            className={cn(
              inputStyles,
              "h-10",
              errors.email &&
                "border-destructive focus-visible:ring-destructive",
            )}
            placeholder="tu@email.com"
            {...register("email", {
              required: "El email es obligatorio",
              pattern: {
                value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                message: "Asegúrate de ingresar un email válido",
              },
            })}
          />
          {errors.email && (
            <span className="text-xs text-destructive">
              {errors.email.message}
            </span>
          )}
        </div>

        {/* País */}
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="country"
            className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
          >
            País
          </label>
          <input
            id="country"
            className={cn(
              inputStyles,
              "h-10",
              errors.country &&
                "border-destructive focus-visible:ring-destructive",
            )}
            placeholder="Tu país de residencia"
            {...register("country", { required: "El país es obligatorio" })}
          />
          {errors.country && (
            <span className="text-xs text-destructive">
              {errors.country.message}
            </span>
          )}
        </div>

        {/* Mensaje */}
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="message"
            className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
          >
            Mensaje
          </label>
          <textarea
            id="message"
            className={cn(
              inputStyles,
              "min-h-[100px] resize-y",
              errors.message &&
                "border-destructive focus-visible:ring-destructive",
            )}
            placeholder="Cuéntanos sobre tu caso..."
            {...register("message", { required: "El mensaje es obligatorio" })}
          />
          {errors.message && (
            <span className="text-xs text-destructive">
              {errors.message.message}
            </span>
          )}
        </div>

        {isSuccess && (
          <div className="rounded-md bg-green-500/15 p-3 text-sm font-medium text-green-500">
            ¡Gracias! Hemos recibido tu consulta y nos contactaremos a la
            brevedad.
          </div>
        )}

        <Button
          type="submit"
          className="mt-2 w-full text-base"
          size="lg"
          disabled={isSubmitting}
        >
          {isSubmitting ? "Enviando..." : "Solicitar información"}
        </Button>
      </form>
    </div>
  );
}
