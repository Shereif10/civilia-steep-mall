import { Brochure } from "@/steep/components/Brochure";
import { Contact } from "@/steep/components/Contact";
import { Experience } from "@/steep/components/Experience";
import { Footer } from "@/steep/components/Footer";
import { Header } from "@/steep/components/Header";
import { Hero } from "@/steep/components/Hero";
import { Levels } from "@/steep/components/Levels";
import { Loader } from "@/steep/components/Loader";
import { Location, MapPlaces } from "@/steep/components/Location";
import { Opening } from "@/steep/components/Opening";
import { Partners } from "@/steep/components/Partners";
import { Ridge, RidgePoints } from "@/steep/components/Ridge";
import { content, type Lang } from "@/steep/lib/content";
import { siteLinks, steepPath } from "@/steep/lib/site";
import { getTranslations, setRequestLocale } from "next-intl/server";

/* a stretch of soft cloud before a chapter: the background changes picture behind it */
const Veil = () => <div className="veil" aria-hidden="true" />;

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const lang = (await params).locale as Lang;
  setRequestLocale(lang);
  const c = content[lang];
  const links = siteLinks(lang);
  const t = await getTranslations({ locale: lang, namespace: "nav" });
  const labels = {
    home: t("home"), about: t("about"), projects: t("projects"), civWest: t("civWest"), steepMall: t("steepMall"),
    news: t("news"), careers: t("careers"), contact: t("contact"),
  };
  return (
    <>
      <a className="skip" href="#location">{c.skip}</a>
      <Loader c={c} />
      <div id="bg" aria-hidden="true" />
      <RidgePoints c={c} />
      <MapPlaces c={c} />
      <div id="bar" aria-hidden="true" />
      <Header lang={lang} links={links} labels={labels} paths={{ en: steepPath("en"), ar: steepPath("ar") }} />
      <div id="smooth-wrapper">
        <div id="smooth-content">
          <main>
            <Hero c={c} />
            <Veil />
            <Location c={c} />
            <Veil />
            <Ridge c={c} />
            <Veil />
            <Partners c={c} />
            <Levels c={c} />
            <Brochure c={c} />
            <Veil />
            <Opening c={c} />
            <Contact c={c} />
          </main>
          <Footer lang={lang} links={links} />
        </div>
      </div>
      <Experience />
    </>
  );
}
