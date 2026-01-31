import type { MetadataRoute } from 'next'

// Esta función DEBE llamarse 'sitemap' y exportarse como default
export default function sitemap(): MetadataRoute.Sitemap {
  const lastMod = new Date('2026-01-31') // Fecha de hoy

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