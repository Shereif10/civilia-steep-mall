/* The website's Web3Forms key. It is public by design: it only says which inbox the messages go to. */
const WEB3FORMS_KEY = "a1190a07-0021-4148-900a-93a3224fae5b";

/* All the forms go to one inbox: the sender's name, the subject and the first line say which form a message came from. */
export async function sendForm(
  form: "Contact form" | "Careers form" | "Steep Mall form",
  { name, ...fields }: { name: string } & Record<string, unknown>
) {
  const response = await fetch("https://api.web3forms.com/submit", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      access_key: WEB3FORMS_KEY,
      from_name: `CIVILIA - ${form}`,
      subject: `${form} - ${name}`,
      form,
      name,
      ...fields,
      page_language: document.documentElement.lang === "ar" ? "Arabic" : "English",
    }),
  });
  if (!(await response.json()).success) throw new Error("Web3Forms refused the message");
}
