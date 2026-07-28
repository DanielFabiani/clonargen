"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { PressItem } from "@/data/press-items";

interface PressCardProps {
  item: PressItem;
}

export function PressCard({ item }: PressCardProps) {
  const [previewImage, setPreviewImage] = useState<string | null>(
    item.image || null,
  );
  const [loading, setLoading] = useState<boolean>(!item.image && !!item.url);

  useEffect(() => {
    if (!item.image && item.url) {
      let isMounted = true;
      setLoading(true);

      fetch(`/api/og-preview?url=${encodeURIComponent(item.url)}`)
        .then((res) => res.json())
        .then((data) => {
          if (isMounted) {
            if (data.image) {
              setPreviewImage(data.image);
            } else {
              setPreviewImage("/home/garufa.jpg");
            }
            setLoading(false);
          }
        })
        .catch(() => {
          if (isMounted) {
            setPreviewImage("/home/garufa.jpg");
            setLoading(false);
          }
        });

      return () => {
        isMounted = false;
      };
    }
  }, [item.image, item.url]);

  const displayImage = previewImage || "/home/garufa.jpg";

  return (
    <a
      href={item.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex flex-col overflow-hidden rounded-xl border border-primary/[0.3] bg-[#141b26] transition-all duration-300 hover:border-primary/60 hover:shadow-lg hover:shadow-primary/10 focus:outline-none focus:ring-2 focus:ring-primary/50"
    >
      {/* Previsualización de Imagen */}
      <div className="relative aspect-square w-full overflow-hidden border-b border-white/10 bg-muted">
        {loading ? (
          <div className="h-full w-full animate-pulse bg-muted/60" />
        ) : (
          <Image
            src={displayImage}
            alt={item.title}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        )}
      </div>

      {/* Contenido (Sólo Título y Outlet / Fecha - SIN Descripción) */}
      <div className="flex flex-1 flex-col justify-between p-5 md:p-6">
        <h3 className="line-clamp-2 text-base font-semibold leading-snug text-foreground transition-colors duration-300 group-hover:text-primary">
          {item.title}
        </h3>

        {item.outlet && (
          <div className="mt-4 flex items-center justify-between">
            <span className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground/70">
              {item.outlet}
            </span>
            {item.date && (
              <span className="text-[11px] text-muted-foreground/50">
                {item.date}
              </span>
            )}
          </div>
        )}
      </div>
    </a>
  );
}
