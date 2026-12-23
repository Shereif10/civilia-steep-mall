import { getPathname } from "@/i18n/navigation";
import type { Lang } from "./content";

/* plain links do not get the folder of the GitHub Pages copy on their own */
const ROOT = process.env.NEXT_PUBLIC_BASE || "";
const to = (locale: Lang, href: Parameters<typeof getPathname>[0]["href"]) => ROOT + getPathname({ locale, href });

/* the pages of the CIVILIA site this page links to, each in the visitor's language */
export const siteLinks = (locale: Lang) => ({
  home: to(locale, "/"),
  about: to(locale, "/about"),
  projects: to(locale, "/projects"),
  civWest: to(locale, "/projects/civ-west"),
  news: to(locale, "/news"),
  careers: to(locale, "/careers"),
  contact: to(locale, "/contact"),
});
export type SiteLinks = ReturnType<typeof siteLinks>;

export const steepPath = (locale: Lang) => to(locale, "/projects/steep-mall");
