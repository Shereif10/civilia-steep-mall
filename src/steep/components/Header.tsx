"use client";

import { useEffect, useRef, useState } from "react";
import type { Lang } from "@/steep/lib/content";
import type { SiteLinks } from "@/steep/lib/site";
import { CiviliaLogo } from "./CiviliaLogo";

type Label = keyof SiteLinks | "steepMall";
type Props = { lang: Lang; links: SiteLinks; labels: Record<Label, string>; paths: Record<Lang, string> };

/* CIVILIA's navbar in this page's colours. Every link is a full page load on purpose:
   this page has its own styles and background, separate from the rest of the site. */
export function Header({ lang, links, labels, paths }: Props) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLElement>(null);

  /* on the element itself: the experience also switches classes on this header */
  useEffect(() => {
    ref.current?.classList.toggle("open", open);
    if (!open) return;
    const outside = (e: MouseEvent) => { if (!ref.current?.contains(e.target as Node)) setOpen(false); };
    const esc = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("mousedown", outside);
    document.addEventListener("keydown", esc);
    return () => { document.removeEventListener("mousedown", outside); document.removeEventListener("keydown", esc); };
  }, [open]);

  const item = (k: keyof SiteLinks, className?: string) => (
    <a className={className} href={links[k]}>{labels[k]}</a>
  );
  const here = (className: string) => (
    <a className={className} href="#hero" aria-current="page" onClick={() => setOpen(false)}>{labels.steepMall}</a>
  );
  const language = (
    <span className="lang">
      {lang === "en" ? <><b>EN</b><a href={paths.ar} lang="ar" aria-label="العربية">ع</a></> : <><a href={paths.en} lang="en" aria-label="English">EN</a><b>ع</b></>}
    </span>
  );

  return (
    <header id="top" className="civ" ref={ref}>
      <a className="brand" href={links.home} aria-label="CIVILIA"><CiviliaLogo /></a>
      <nav className="cnav" aria-label="CIVILIA">
        {item("home")}
        {item("about")}
        <div className="dd">
          <a className="on" href={links.projects}>
            {labels.projects} <svg viewBox="0 0 10 6" aria-hidden="true"><path d="M1 1l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.4" /></svg>
          </a>
          <div className="menu">{item("civWest")}{here("here")}</div>
        </div>
        {item("news")}
        {item("careers")}
        {item("contact", "ctab")}
        {language}
      </nav>
      <button className="burger" type="button" aria-label="Toggle navigation" aria-expanded={open} aria-controls="mmenu" onClick={() => setOpen(!open)}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d={open ? "M6 6l12 12M18 6L6 18" : "M4 7h16M4 12h16M4 17h16"} stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
      </button>
      <div className="mmenu" id="mmenu">
        {item("home")}
        {item("about")}
        {item("projects")}
        {item("civWest", "sub")}
        {here("sub here")}
        {item("news")}
        {item("careers")}
        {item("contact")}
        {language}
      </div>
    </header>
  );
}
