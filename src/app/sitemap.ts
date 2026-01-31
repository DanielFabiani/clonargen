import type { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  // Fecha del último despliegue importante (Año-Mes-Día)
  const lastMod = new Date('2026-01-31')

  return [
    {
      url: 'https://clonargen.com',
      lastModified: lastMod,
      changeFrequency: 'monthly',
      priority: 1,
      alternates: {
        languages: {
          es: 'https://clonargen.com/es',
          en: 'https://clonargen.com/en',
        },
      },
    },
    {
      url: 'https://clonargen.com/about',
      lastModified: lastMod,
      changeFrequency: 'yearly',
      priority: 0.5,
      alternates: {
        languages: {
          es: 'https://clonargen.com/es/about',
          en: 'https://clonargen.com/en/about',
        },
      },
    },
    {
      url: 'https://clonargen.com/contact',
      lastModified: lastMod,
      changeFrequency: 'yearly',
      priority: 0.5,
      alternates: {
        languages: {
          es: 'https://clonargen.com/es/contact',
          en: 'https://clonargen.com/en/contact',
        },
      },
    },
    {
      url: 'https://clonargen.com/services',
      lastModified: lastMod,
      changeFrequency: 'monthly',
      priority: 0.8,
      alternates: {
        languages: {
          es: 'https://clonargen.com/es/services',
          en: 'https://clonargen.com/en/services',
        },
      },
    },
  ]
}