"use client";

import { useState, type FormEvent } from "react";
import { Check, Copy, ExternalLink, Loader2, Mail, Send } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { Reveal } from "./Reveal";

const SOCIAL_ITEMS = [
  { label: "GitHub", handle: "@Cymone06", href: PROFILE.socials.github },
  { label: "LinkedIn", handle: "Cymone Lopez", href: PROFILE.socials.linkedin },
  { label: "X / Twitter", handle: "@oluochsimon88", href: PROFILE.socials.x },
  { label: "Instagram", handle: "@cymone.lopez.77", href: PROFILE.socials.instagram },
  { label: "Facebook", handle: "cymone.lopez.77", href: PROFILE.socials.facebook },
  { label: "Aura Digital Hub", handle: "Book Services", href: PROFILE.socials.company },
];

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [sending, setSending] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [service, setService] = useState("Full Stack Web Development");
  const [message, setMessage] = useState("");

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;

    setSending(true);
    setStatusMessage(null);
    setErrorMessage(null);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, service, message }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        mode?: string;
        accessKey?: string;
        message?: string;
        error?: string;
      };

      if (!res.ok || !data.ok) {
        setErrorMessage(data.error || "Could not send message.");
        return;
      }

      if (data.mode === "client-web3forms" && data.accessKey) {
        const w3Res = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            access_key: data.accessKey,
            subject: `[Portfolio] ${service} — from ${name}`,
            from_name: name,
            email,
            replyto: email,
            message: `Topic: ${service}\n\n${message}`,
          }),
        });
        const w3Data = (await w3Res.json()) as {
          success?: boolean;
          message?: string;
        };
        if (!w3Res.ok || !w3Data.success) {
          setErrorMessage(w3Data.message || "Could not send message via Web3Forms.");
          return;
        }
        setStatusMessage("Message sent! I will get back to you soon.");
        setName("");
        setEmail("");
        setMessage("");
      } else if (data.mode === "mailto-fallback") {
        const subject = encodeURIComponent(
          `[Portfolio Inquiry] ${service} — from ${name}`
        );
        const body = encodeURIComponent(
          `Name: ${name}\nEmail: ${email}\nTopic: ${service}\n\n${message}`
        );
        window.open(
          `mailto:${PROFILE.email}?subject=${subject}&body=${body}`,
          "_self"
        );
        setStatusMessage(
          `Thanks, ${name}! Your email client has been opened to send your inquiry to ${PROFILE.email}.`
        );
      } else {
        setStatusMessage(
          data.message || `Thanks, ${name}! Your message has been sent.`
        );
        setName("");
        setEmail("");
        setMessage("");
      }
    } catch {
      setErrorMessage("Network error. Please try again or email directly.");
    } finally {
      setSending(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative py-16 sm:py-24 lg:py-32 border-t border-zinc-200 dark:border-zinc-900"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <Reveal>
          <div className="mb-14">
            <p className="text-xs font-mono uppercase tracking-[0.2em] text-zinc-500">
              05 / Let&apos;s Connect
            </p>
            <h2 className="mt-2 text-3xl sm:text-5xl font-bold tracking-tight text-zinc-950 dark:text-white">
              Let&apos;s build something{" "}
              <span className="text-zinc-500 dark:text-zinc-400">
                great together.
              </span>
            </h2>
          </div>
        </Reveal>

        <div className="grid lg:grid-cols-12 gap-8">
          {/* Left: Direct Contact & Socials */}
          <Reveal className="lg:col-span-5 min-w-0" delay={60}>
            <div className="h-full rounded-2xl border border-zinc-200 dark:border-zinc-800/80 bg-white dark:bg-zinc-900/40 p-6 sm:p-8 flex flex-col justify-between space-y-8">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 rounded-full border border-zinc-300 dark:border-zinc-700 bg-zinc-100 dark:bg-zinc-900 px-3.5 py-1 text-xs font-mono text-zinc-700 dark:text-zinc-300">
                  Available for projects
                </div>
                <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  Have a project in mind, need a website or mobile app, or want to
                  collaborate on an idea? Drop a message or reach out directly.
                </p>

                <div className="pt-2">
                  <p className="text-xs font-mono uppercase tracking-wider text-zinc-500 mb-2">
                    Direct Email
                  </p>
                  <div className="flex items-center justify-between gap-2 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 px-4 py-3">
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="inline-flex items-center gap-2 text-sm font-medium text-zinc-950 dark:text-white hover:text-zinc-600 dark:hover:text-zinc-300 truncate"
                    >
                      <Mail className="w-4 h-4 text-zinc-500 dark:text-zinc-400 shrink-0" />
                      <span className="truncate">{PROFILE.email}</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex items-center gap-1 rounded-lg bg-zinc-200 dark:bg-zinc-800 px-3 py-1.5 text-xs font-semibold text-zinc-800 dark:text-zinc-200 hover:bg-zinc-300 dark:hover:bg-zinc-700 transition-colors shrink-0 cursor-pointer"
                    >
                      {copied ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          Copy
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>

              <div>
                <p className="text-xs font-mono uppercase tracking-wider text-zinc-500 mb-3">
                  Socials &amp; Links
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {SOCIAL_ITEMS.map((item) => (
                    <a
                      key={item.label}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950/70 px-3.5 py-2.5 hover:border-zinc-400 dark:hover:border-zinc-600 transition-all"
                    >
                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-zinc-950 dark:text-white truncate">
                          {item.label}
                        </p>
                        <p className="text-[11px] text-zinc-500 truncate">
                          {item.handle}
                        </p>
                      </div>
                      <ExternalLink className="w-3.5 h-3.5 text-zinc-400 dark:text-zinc-600 group-hover:text-zinc-950 dark:group-hover:text-zinc-200 shrink-0" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right: Interactive Form */}
          <Reveal className="lg:col-span-7 min-w-0" delay={140}>
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl border border-zinc-200 dark:border-zinc-800/80 bg-white dark:bg-zinc-900/30 p-6 sm:p-9 space-y-5"
            >
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-mono uppercase tracking-wider text-zinc-500 mb-2"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Jane Doe"
                    className="w-full rounded-xl border border-zinc-300 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 px-4 py-3 text-sm text-zinc-950 dark:text-white placeholder:text-zinc-400 dark:placeholder:text-zinc-600 focus:border-zinc-500 focus:outline-none transition-colors"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-mono uppercase tracking-wider text-zinc-500 mb-2"
                  >
                    Your Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="jane@example.com"
                    className="w-full rounded-xl border border-zinc-300 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 px-4 py-3 text-sm text-zinc-950 dark:text-white placeholder:text-zinc-400 dark:placeholder:text-zinc-600 focus:border-zinc-500 focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-service"
                  className="block text-xs font-mono uppercase tracking-wider text-zinc-500 mb-2"
                >
                  What are we building?
                </label>
                <select
                  id="contact-service"
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  className="w-full rounded-xl border border-zinc-300 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 px-4 py-3 text-sm text-zinc-950 dark:text-white focus:border-zinc-500 focus:outline-none transition-colors"
                >
                  <option>Full Stack Web Development</option>
                  <option>UI/UX or Graphic Design</option>
                  <option>Mobile App Development</option>
                  <option>IT Repair &amp; Networking</option>
                  <option>Freelance / Collaboration</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-mono uppercase tracking-wider text-zinc-500 mb-2"
                >
                  Project Details
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about your timeline, goals, and what you'd like to create..."
                  className="w-full rounded-xl border border-zinc-300 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 px-4 py-3 text-sm text-zinc-950 dark:text-white placeholder:text-zinc-400 dark:placeholder:text-zinc-600 focus:border-zinc-500 focus:outline-none transition-colors resize-none"
                />
              </div>

              {statusMessage && (
                <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-700 dark:text-emerald-300">
                  {statusMessage}
                </div>
              )}

              {errorMessage && (
                <div className="rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-sm text-rose-700 dark:text-rose-300">
                  {errorMessage}
                </div>
              )}

              <button
                type="submit"
                disabled={sending}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-full bg-zinc-950 dark:bg-white px-7 py-3.5 text-sm font-semibold text-white dark:text-zinc-950 hover:bg-zinc-800 dark:hover:bg-zinc-200 disabled:opacity-60 active:scale-[0.98] transition-all cursor-pointer"
              >
                {sending ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    Send Message
                  </>
                )}
              </button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
