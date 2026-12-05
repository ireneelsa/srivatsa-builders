/**
 * Prefix a /public path with the site's basePath.
 *
 * next/image does not apply basePath to `src`, so "/images/hero.jpg" would
 * 404 on GitHub Pages, where the site lives under /srivatsa-builders.
 * NEXT_PUBLIC_BASE_PATH comes from next.config.ts and is "" everywhere
 * except the Pages build.
 */
export function asset(path: string): string {
  return `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`;
}
