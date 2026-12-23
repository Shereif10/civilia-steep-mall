"use client";

import { useState, type FormEvent } from "react";
import { WEB3FORMS_KEY } from "@/lib/web3forms";
import { content, type Content } from "@/steep/lib/content";

const Options = ({ of }: { of: Content["contact"]["modes"] }) =>
  of.map(([value, text]) => <option key={value} value={value}>{text}</option>);

/* the message is always in English, whichever language the visitor used */
const inEnglish = (of: Content["contact"]["modes"], value: FormDataEntryValue | null) => of.find(([v]) => v === value)?.[1];

/* Requests go out through Web3Forms, like the site's contact page. */
export function ContactForm({ c }: { c: Content["contact"] }) {
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);
  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (sending) return;
    const form = e.currentTarget, data = new FormData(form);
    const name = String(data.get("name")).trim();
    const digits = String(data.get("phone")).replace(/[^\d٠-٩]/g, "");
    if (!name || digits.length < 8) return setMessage(c.missing);
    setSending(true);
    setMessage(c.sending);
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: `Steep Mall request - ${name}`,
          from_name: "Steep Mall page",
          name,
          phone: data.get("phone"),
          looking_to: inEnglish(content.en.contact.modes, data.get("mode")),
          space: inEnglish(content.en.contact.types, data.get("type")),
          page_language: document.documentElement.lang === "ar" ? "Arabic" : "English",
        }),
      });
      if (!(await response.json()).success) throw new Error("Web3Forms refused the request");
      form.reset();
      setMessage(c.done.replace("{name}", () => name));
    } catch {
      setMessage(c.failed);
    } finally {
      setSending(false);
    }
  };
  return (
    <form id="form" className="blk-in" noValidate onSubmit={submit}>
      <div className="two">
        <label>{c.name}<input id="fname" name="name" autoComplete="name" required /></label>
        <label>{c.mobile}<input id="fphone" name="phone" type="tel" inputMode="tel" autoComplete="tel" required /></label>
      </div>
      <div className="two">
        <label>{c.want}<select id="fmode" name="mode"><Options of={c.modes} /></select></label>
        <label>{c.space}<select id="ftype" name="type"><Options of={c.types} /></select></label>
      </div>
      <button type="submit" aria-disabled={sending}>{c.send}</button>
      <p id="sent" role="status" aria-live="polite">{message}</p>
    </form>
  );
}
