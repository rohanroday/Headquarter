"use client";

import { useState, type FormEvent } from "react";
import { needs, site, whatsappLink } from "@/lib/site";

type Field = "name" | "phone" | "message";

const checks: Record<Field, { ok: (v: string) => boolean; error: string }> = {
  name: { ok: (v) => v.length > 0, error: "Add your name so we know who to reply to." },
  phone: { ok: (v) => /^[+\d][\d\s-]{7,}$/.test(v), error: "Add a phone or WhatsApp number we can reach." },
  message: { ok: (v) => v.length > 9, error: "Add a line or two about the project." },
};
const fields = Object.keys(checks) as Field[];

// No backend: the brief opens in the visitor's own WhatsApp, already written, so nothing is stored
// and an enquiry can't fail silently.
export function ContactForm() {
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [sentLink, setSentLink] = useState("");

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const value = (f: Field) => String(data.get(f) ?? "").trim();
    const found: Partial<Record<Field, string>> = {};
    fields.forEach((f) => {
      if (!checks[f].ok(value(f))) found[f] = checks[f].error;
    });
    setErrors(found);
    const first = fields.find((f) => found[f]);
    if (first) {
      form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    const need = data.getAll("need").join(", ");
    const link = whatsappLink(
      ["Hi Headquarter! New project enquiry from the website.", "", `Name: ${value("name")}`, `Phone: ${value("phone")}`, need ? `Looking for: ${need}` : false, "", value("message")]
        .filter((line) => line !== false)
        .join("\n"),
    );
    setSentLink(link);
    window.open(link, "_blank", "noopener,noreferrer");
  };

  const error = (f: Field) => ({ "aria-invalid": errors[f] ? true : undefined, "aria-describedby": `${f}-error` });
  const note = (f: Field) => (
    <p className="err" id={`${f}-error`}>
      {errors[f]}
    </p>
  );

  return (
    <form noValidate onSubmit={submit}>
      <div className="two">
        <div>
          <label htmlFor="name">Your name</label>
          <input id="name" name="name" type="text" autoComplete="name" maxLength={80} {...error("name")} />
          {note("name")}
        </div>
        <div>
          <label htmlFor="phone">Phone or WhatsApp</label>
          <input id="phone" name="phone" type="tel" autoComplete="tel" placeholder="+91" maxLength={20} {...error("phone")} />
          {note("phone")}
        </div>
      </div>
      <fieldset>
        <legend>What do you need?</legend>
        <div className="chips">
          {needs.map((n) => (
            <label key={n}>
              <input type="checkbox" name="need" value={n} />
              <span>{n}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <div>
        <label htmlFor="message">Your project</label>
        <textarea id="message" name="message" maxLength={1500} placeholder="What are you launching, when, and who should it reach?" {...error("message")} />
        {note("message")}
      </div>
      <div>
        <button className="btn" type="submit">
          Send on WhatsApp
        </button>
      </div>
      <p className="sent" role="status" hidden={!sentLink}>
        {sentLink && (
          <>
            Your message is ready in WhatsApp, just press send. Nothing opened?{" "}
            <a href={sentLink} target="_blank" rel="noopener noreferrer">
              Open WhatsApp
            </a>{" "}
            or <a href={`mailto:${site.email}`}>email us</a>.
          </>
        )}
      </p>
    </form>
  );
}
