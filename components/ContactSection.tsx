"use client";

import { FormEvent, useState } from "react";

const WHATSAPP = "919645497235";

function InstagramIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-5 w-5"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function WhatsAppIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-5 w-5"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <path d="M20 11.5a8.5 8.5 0 0 1-12.5 7.5L4 20l1-3.2A8.5 8.5 0 1 1 20 11.5Z" />
      <path d="M9.5 9.2c.2-.4.5-.4.8-.4h.5c.2 0 .4.1.5.4l.6 1.4c.1.3 0 .5-.2.7l-.4.5c.3.6.8 1.1 1.4 1.4l.5-.4c.2-.2.5-.3.7-.2l1.4.6c.3.1.4.3.4.5v.5c0 .3 0 .6-.4.8-.5.3-1.2.4-1.8.2-1.8-.6-3.2-2-3.8-3.8-.2-.6-.1-1.3.2-1.8Z" />
    </svg>
  );
}

function YouTubeIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-5 w-5"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <rect x="2" y="6" width="20" height="12" rx="3" />
      <path d="m10 9 5 3-5 3V9Z" fill="currentColor" stroke="none" />
    </svg>
  );
}

export default function ContactSection() {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const text = `Hello, I'm ${name}. ${message}`;
    window.open(
      `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`,
      "_blank",
    );
  };

  return (
    <section id="contact" className="bg-cream px-4 py-20 md:px-8">
      <div className="mx-auto max-w-6xl">
        <h2 className="mb-10 text-center text-5xl text-charcoal">
          Get in Touch
        </h2>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <article className="rounded-2xl bg-warmwhite p-6 shadow-md md:max-w-sm">
            <h3 className="text-xl font-medium text-charcoal">Follow Us</h3>
            <div className="mt-4 space-y-3">
              <a
                href="https://instagram.com/leen_official__"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 rounded-lg border border-gold-light bg-white px-4 py-3 text-charcoal transition hover:bg-gold/10"
              >
                <InstagramIcon />
                <span>@leen_official__</span>
              </a>
              <a
                href={`https://wa.me/${WHATSAPP}`}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 rounded-lg border border-gold-light bg-white px-4 py-3 text-charcoal transition hover:bg-gold/10"
              >
                <WhatsAppIcon />
                <span>WhatsApp Chat</span>
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 rounded-lg border border-gold-light bg-white px-4 py-3 text-charcoal transition hover:bg-gold/10"
              >
                <YouTubeIcon />
                <span>YouTube</span>
              </a>
            </div>
          </article>

          <article className="rounded-2xl bg-warmwhite p-6 shadow-md">
            <h3 className="text-xl font-medium text-charcoal">Send Message</h3>
            <form className="mt-4 space-y-3" onSubmit={onSubmit}>
              <input
                type="text"
                required
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="Name"
                className="w-full rounded-lg border border-gold-light bg-white px-3 py-2 outline-none"
              />
              <textarea
                required
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                placeholder="Message"
                rows={4}
                className="w-full rounded-lg border border-gold-light bg-white px-3 py-2 outline-none"
              />
              <button
                type="submit"
                className="rounded-lg bg-gold px-4 py-2 font-medium text-charcoal"
              >
                Send
              </button>
            </form>
          </article>
        </div>
      </div>
    </section>
  );
}
