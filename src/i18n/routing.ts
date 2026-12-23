import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["en", "ar"],
  defaultLocale: "en",
  pathnames: {
    "/": "/",
    "/about": {
      en: "/about",
      ar: "/من-نحن",
    },
    "/projects": {
      en: "/projects",
      ar: "/المشاريع",
    },
    "/contact": {
      en: "/contact",
      ar: "/تواصل-معنا",
    },
    "/news": {
      en: "/news",
      ar: "/الأخبار",
    },
    "/news/[slug]": {
      en: "/news/[slug]",
      ar: "/news/[slug]",
    },
    "/projects/civ-west": {
      en: "/projects/civ-west",
      ar: "/المشاريع/civ-west",
    },
    "/projects/steep-mall": {
      en: "/projects/steep-mall",
      ar: "/المشاريع/steep-mall",
    },
    "/careers": {
      en: "/careers",
      ar: "/الوظائف",
    },
  },
});
