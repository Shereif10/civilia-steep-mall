import { setRequestLocale } from "next-intl/server";
import { ReusableHeroSection } from "@/components/home/ReusableHeroSection";
import { Footer } from "@/components/layout/Footer";
import { GsapProvider } from "@/components/motion/GsapProvider";
import { NewsSection } from "@/components/news/NewsSection";
import { fetchNewsItems } from "@/lib/api";

type Props = {
  params: Promise<{ locale: string }>;
};

// news from the dashboard shows up within a minute, also after the dashboard was unreachable during a build
export const revalidate = 60;

export default async function News({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale as "en" | "ar");
  const articles = await fetchNewsItems(locale);

  return (
    <GsapProvider>
      <main className="overflow-hidden bg-civilia-paper text-civilia-ink">
        <ReusableHeroSection variant="news" />
        <NewsSection articles={articles} />
      </main>
      <Footer />
    </GsapProvider>
  );
}
