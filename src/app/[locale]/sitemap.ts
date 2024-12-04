import type { MetadataRoute } from 'next'
 
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: 'https://clonargen.com',
      lastModified: new Date(),
      alternates: {
        languages: {
          es: 'https://clonargen.com/es',
          en: 'https://clonargen.com/en',
        },
      },
    },
    {
      url: 'https://clonargen.com/about',
      lastModified: new Date(),
      alternates: {
        languages: {
          es: 'https://clonargen.com/es/about',
          en: 'https://clonargen.com/en/about',
        },
      },
    },
    {
      url: 'https://clonargen.com/contact',
      lastModified: new Date(),
      alternates: {
        languages: {
          es: 'https://clonargen.com/es/contact',
          en: 'https://clonargen.com/en/contact',
        },
      },
    },
    {
      url: 'https://clonargen.com/services',
      lastModified: new Date(),
      alternates: {
        languages: {
          es: 'https://clonargen.com/es/services',
          en: 'https://clonargen.com/en/services',
        },
      },
    },
  ]
}