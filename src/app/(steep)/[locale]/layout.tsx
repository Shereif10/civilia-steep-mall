import type { Metadata, Viewport } from "next";
import { Archivo } from "next/font/google";
import { content, langs, type Lang } from "@/steep/lib/content";
import { steepPath } from "@/steep/lib/site";
import "@/steep/steep.css";

/* A root layout of its own: the Steep Mall page keeps its styles, fonts and scroll apart from the rest of the site.
   The Arabic face is in steep.css, because it needs its own size. */
const archivo = Archivo({ subsets: ["latin"], weight: ["300", "400", "500", "600", "700"], variable: "--font-archivo" });

type Props = { params: Promise<{ locale: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => langs.map((locale) => ({ locale }));

export const viewport: Viewport = { themeColor: "#EDE7D1" };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = (await params).locale as Lang;
  const { title, description } = content[lang];
  return {
    metadataBase: new URL("https://civiliadevelopments.com"),
    title,
    description,
    alternates: { canonical: steepPath(lang), languages: { en: steepPath("en"), ar: steepPath("ar") } },
    openGraph: { title, description, url: steepPath(lang), siteName: "Civilia Developments", images: ["/steep/img/hero-sun-1280.webp"], locale: lang === "ar" ? "ar_EG" : "en_US", type: "website" },
  };
}

export default async function SteepLayout({ children, params }: Props & { children: React.ReactNode }) {
  const lang = (await params).locale;
  /* class "js" keeps the page behind the opening screen until the pictures are in; the experience removes it */
  return (
    <html lang={lang} dir={lang === "ar" ? "rtl" : "ltr"} className={`js ${archivo.variable}`} suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
