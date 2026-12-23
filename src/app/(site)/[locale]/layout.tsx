import type { Metadata } from "next";
import { IBM_Plex_Sans_Arabic } from "next/font/google";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { getMessages, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import "../../globals.css";

const ibmPlexArabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic", "latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
  variable: "--font-ibm-plex-arabic",
  preload: false,
});

const siteUrl = "https://civilia-developments.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Civilia Developments | From Land To Landmark",
    template: "%s | Civilia Developments",
  },
  description:
    "Civilia Developments is a leading real estate developer with over 20 years of expertise in construction and real estate development across Egypt. Discover our premium residential projects including CIV.WEST in Sheikh Zayed.",
  keywords: [
    "Civilia Developments",
    "real estate developer Egypt",
    "CIV.WEST",
    "property developer Sheikh Zayed",
    "luxury residential compounds",
    "real estate investment Egypt",
    "from land to landmark",
  ],
  authors: [{ name: "Civilia Developments" }],
  creator: "Civilia Developments",
  publisher: "Civilia Developments",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: siteUrl,
    languages: {
      en: siteUrl,
      ar: `${siteUrl}/ar`,
    },
  },
  openGraph: {
    title: "Civilia Developments | From Land To Landmark",
    description:
      "Civilia Developments delivers real estate communities built on construction expertise, reliability, and long-term value. Discover CIV.WEST in Sheikh Zayed.",
    url: siteUrl,
    siteName: "Civilia Developments",
    images: [
      {
        url: "/assets/hero.webp",
        width: 1200,
        height: 630,
        alt: "Civilia Developments - Real Estate Developer Egypt",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Civilia Developments | From Land To Landmark",
    description:
      "Civilia Developments delivers real estate communities built on construction expertise, reliability, and long-term value.",
    images: ["/assets/hero.webp"],
    creator: "@CiviliaDev",
    site: "@CiviliaDev",
  },
  icons: {
    icon: "/icon.svg",
    apple: "/apple-touch-icon.webp",
  },
  manifest: "/site.webmanifest",
  category: "real estate",
};

export const generateStaticParams = () =>
  routing.locales.map((locale) => ({ locale }));

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);

  const messages = await getMessages();
  const isArabic = locale === "ar";

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "RealEstateAgent",
    name: "Civilia Developments",
    url: siteUrl,
    logo: `${siteUrl}/logo.webp`,
    image: `${siteUrl}/assets/hero.webp`,
    description:
      "Civilia Developments is a leading real estate developer with over 20 years of expertise in construction and real estate development across Egypt.",
    foundingDate: "2004",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Sheikh Zayed",
      addressRegion: "Giza",
      addressCountry: "EG",
    },
    priceRange: "$$$",
    openingHours: "Sa-Th 09:00-17:00",
    sameAs: [
      "https://www.linkedin.com/company/civiliadevelopments",
      "https://www.facebook.com/civiliadevelopments",
      "https://www.instagram.com/civiliadevelopments",
    ],
    knowsAbout: [
      "Real Estate Development",
      "Residential Compounds",
      "Luxury Homes",
      "Infrastructure Projects",
      "Property Management",
    ],
  };

  return (
    <html
      lang={locale}
      dir={isArabic ? "rtl" : "ltr"}
      className={`font-sans ${ibmPlexArabic.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={isArabic ? "font-arabic" : ""}>
        <NextIntlClientProvider messages={messages}>
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
