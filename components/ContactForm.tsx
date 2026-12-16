"use client";

import { useState } from "react";
import { person } from "@/lib/content";
import { SendIcon } from "./Icons";

export function ContactForm() {
  const [sent, setSent] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") ?? "");
    const email = String(data.get("email") ?? "");
    const message = String(data.get("message") ?? "");
    const subject = `Website enquiry from ${name}`;
    const body = `${message}\n\n${name}\n${email}`;
    window.location.href = `mailto:${person.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  return (
    <form className="form" onSubmit={onSubmit}>
      <label>
        Name
        <input name="name" type="text" placeholder="Your name" required autoComplete="name" />
      </label>
      <label>
        Email
        <input name="email" type="email" placeholder="you@email.com" required autoComplete="email" />
      </label>
      <label>
        Message
        <textarea name="message" rows={5} placeholder="Tell me what your team is trying to launch or roll out" required />
      </label>
      <button className="button" type="submit">
        <SendIcon /> Send message
      </button>
      {sent && (
        <p className="form-note" role="status" aria-live="polite">
          Your email app should open with the message ready to send.
        </p>
      )}
    </form>
  );
}
