/**
 * Site configuration settings
 */

interface SiteConfig {
  name: string;
  description: string;
  /** Get the base URL of the site */
  getBaseUrl: () => string;
  /** Get metadata base URL for Next.js metadata configuration */
  getMetadataBase: () => URL;
}

/**
 * Get the base URL for the site based on the environment
 * Uses environment variables if available, falls back to defaults
 */
const getBaseUrl = (): string => {
  // Use NEXT_PUBLIC_ prefixed environment variables for client-side access
  // Or fall back to default values based on the environment
  if (process.env.NEXT_PUBLIC_SITE_URL) {
    return process.env.NEXT_PUBLIC_SITE_URL;
  }
  
  return process.env.NODE_ENV === 'development'
    ? 'http://localhost:3000'
    : 'https://clonargen.com'; // Replace with your actual production URL
};

/**
 * Create a URL object from the base URL with error handling
 */
const getMetadataBase = (): URL => {
  try {
    return new URL(getBaseUrl());
  } catch (e) {
    console.error("Failed to create URL object for metadataBase:", e);
    // Fallback to a valid URL object
    return new URL('http://localhost:3000');
  }
};

export const siteConfig: SiteConfig = {
  name: "Clonargen",
  description: "Clonargen website",
  getBaseUrl,
  getMetadataBase
};

