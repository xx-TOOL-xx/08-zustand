/**
 * Absolute site address for Open Graph URLs. On Vercel the production domain
 * comes from a system environment variable; locally it is the dev server.
 */
export const SITE_URL = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "http://localhost:3000";

export const SITE_NAME = "NoteHub";

/** The course's Open Graph image for NoteHub. */
export const OG_IMAGE = {
  url: "https://ac.goit.global/fullstack/react/notehub-og-meta.jpg",
  width: 1200,
  height: 630,
  alt: "NoteHub — personal notes app",
};
