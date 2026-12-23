import { getTranslations } from "next-intl/server";
import type { Lang } from "@/steep/lib/content";
import type { SiteLinks } from "@/steep/lib/site";
import { CiviliaLogo } from "./CiviliaLogo";

const social = [
  { name: "Facebook", href: "https://web.facebook.com/Civiliadevelopments/", d: "M14 8h3V4h-3a4 4 0 0 0-4 4v2H8v4h2v8h4v-8h3l1-4h-4V8a0 0 0 0 1 0 0z" },
  { name: "Instagram", href: "https://www.instagram.com/civiliadevelopments/", d: "M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4zm0 2a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2H7zm5 3.5a3.5 3.5 0 1 1 0 7 3.5 3.5 0 0 1 0-7zm0 2a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3zM17.2 6a1 1 0 1 1 0 2 1 1 0 0 1 0-2z" },
  { name: "LinkedIn", href: "https://www.linkedin.com/company/civiliadevelopments/", d: "M5 9h3v11H5V9zm1.5-5a1.7 1.7 0 1 1 0 3.4 1.7 1.7 0 0 1 0-3.4zM10 9h3v1.6c.5-.9 1.6-1.8 3.3-1.8 3.3 0 3.7 2.1 3.7 4.9V20h-3v-5.6c0-1.4 0-3-1.9-3s-2.1 1.4-2.1 2.9V20h-3V9z" },
  { name: "YouTube", href: "https://www.youtube.com/@civiliadevelopments", d: "M21.6 7.2a2.6 2.6 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.6 2.6 0 0 0 2.4 7.2 27 27 0 0 0 2 12a27 27 0 0 0 .4 4.8 2.6 2.6 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.6 2.6 0 0 0 1.8-1.8A27 27 0 0 0 22 12a27 27 0 0 0-.4-4.8zM10 15V9l5.2 3L10 15z" },
  { name: "TikTok", href: "https://www.tiktok.com/@civilia.developments", d: "M16.6 3c.4 2.1 1.7 3.6 3.9 3.8v3a7 7 0 0 1-3.9-1.2v6.2a5.8 5.8 0 1 1-5-5.7v3.1a2.7 2.7 0 1 0 1.9 2.6V3h3.1z" },
];
const quick = ["home", "about", "projects", "news", "careers", "contact"] as const;

/* CIVILIA's footer in this page's colours, with the site's own words */
export async function Footer({ lang, links }: { lang: Lang; links: SiteLinks }) {
  const t = await getTranslations({ locale: lang, namespace: "footer" });
  return (
    <footer className="cft">
      <div className="cft-in">
        <div>
          <a className="brand" href={links.home} aria-label="CIVILIA"><CiviliaLogo /></a>
          <p className="line">{t("tagline")}</p>
          <h4>{t("talkToTeam")}</h4>
          <a className="num" href="tel:17703">17703</a>
          <p className="small">{t("phoneAvailability")}</p>
        </div>
        <div className="c2">
          <h3>{t("quickLinks")}</h3>
          {quick.map((k) => <a key={k} className={k === "projects" ? "on" : undefined} href={links[k]}>{t(`links.${k}`)}</a>)}
        </div>
        <div>
          <h4>{t("contactInfo")}</h4>
          <p className="ci"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h18v12H3z M3 6l9 7 9-7" fill="none" stroke="currentColor" strokeWidth="1.6" /></svg>Info@civiliadevelopments.com</p>
          <p className="ci"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 22s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12zm0-9a3 3 0 1 1 0-6 3 3 0 0 1 0 6z" fill="currentColor" /></svg><bdi>Agora Mall, Sheikh Zayed City.</bdi></p>
          <h4 className="up">{t("stayUpdated")}</h4>
          <p className="small">{t("stayUpdatedDesc")}</p>
          {/* like the site's footer, the address is not sent anywhere yet */}
          <div className="nl" role="group" aria-label={t("stayUpdated")}>
            <input type="email" placeholder={t("emailLabel")} aria-label={t("emailLabel")} />
            <button type="button">{t("emailPlaceholder")}</button>
          </div>
          <div className="soc">
            {social.map((s) => <a key={s.name} href={s.href} target="_blank" rel="noreferrer" aria-label={s.name}><svg viewBox="0 0 24 24" aria-hidden="true"><path d={s.d} fill="currentColor" /></svg></a>)}
          </div>
        </div>
      </div>
      <p className="copy">{t("copyright")}</p>
    </footer>
  );
}
