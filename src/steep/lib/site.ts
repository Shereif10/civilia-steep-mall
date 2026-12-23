import { getPathname } from "@/i18n/navigation";
import type { Lang } from "./content";

/* the pages of the CIVILIA site this page links to, each in the visitor's language */
export const siteLinks = (locale: Lang) => ({
  home: getPathname({ locale, href: "/" }),
  about: getPathname({ locale, href: "/about" }),
  projects: getPathname({ locale, href: "/projects" }),
  civWest: getPathname({ locale, href: "/projects/civ-west" }),
  news: getPathname({ locale, href: "/news" }),
  careers: getPathname({ locale, href: "/careers" }),
  contact: getPathname({ locale, href: "/contact" }),
});
export type SiteLinks = ReturnType<typeof siteLinks>;

export const steepPath = (locale: Lang) => getPathname({ locale, href: "/projects/steep-mall" });
