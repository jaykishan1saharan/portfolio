"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Moon, Sun, X } from "lucide-react";
import emailjs from "@emailjs/browser";

const navItems = ["About", "Skills", "Projects", "Services", "Contact"];

export default function Navbar() {
  const [openModal, setOpenModal] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [lightMode, setLightMode] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem("portfolio-theme");
    const isLight = savedTheme === "light";

    setLightMode(isLight);
    document.documentElement.dataset.theme = isLight ? "light" : "dark";
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen || openModal ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen, openModal]);

  function toggleTheme() {
    const nextTheme = lightMode ? "dark" : "light";

    setLightMode(nextTheme === "light");
    document.documentElement.dataset.theme = nextTheme;
    localStorage.setItem("portfolio-theme", nextTheme);
  }

  async function sendEmail(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!name.trim() || !email.trim() || !message.trim()) {
      alert("Please fill in all fields.");
      return;
    }

    try {
      setLoading(true);

      await emailjs.send(
        "service_z0p0y2t",
        "template_376mb64",
        {
          user_name: name,
          user_email: email,
          message,
        },
        "4zoWtejhtyA4NX2h2"
      );

      alert("Message sent successfully!");
      setName("");
      setEmail("");
      setMessage("");
      setOpenModal(false);
    } catch (error) {
      console.error("EmailJS submission failed:", error);
      alert("The message could not be sent. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  function openContactForm() {
    setMenuOpen(false);
    setOpenModal(true);
  }

  const themeButton = (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={lightMode ? "Switch to dark mode" : "Switch to light mode"}
      title={lightMode ? "Switch to dark mode" : "Switch to light mode"}
      className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-cyan-600 hover:border-cyan-500 hover:bg-cyan-500/10 dark:text-cyan-400"
    >
      {lightMode ? <Moon size={20} /> : <Sun size={20} />}
    </button>
  );

  return (
    <>
      <nav className="fixed inset-x-0 top-0 z-50 border-b border-[var(--border)] bg-[var(--page-bg)]/90 text-[var(--text)] shadow-sm backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
          <a href="#home" aria-label="Go to home">
            <span className="rgb-text text-3xl font-extrabold tracking-tight sm:text-4xl">
              Portfolio
            </span>
          </a>

          <ul className="hidden items-center gap-7 text-sm font-medium md:flex lg:gap-9 lg:text-base">
            {navItems.map((item) => (
              <li key={item}>
                <a
                  href={`#${item.toLowerCase()}`}
                  className="text-[var(--muted)] transition hover:text-cyan-600 dark:hover:text-cyan-400"
                >
                  {item}
                </a>
              </li>
            ))}
          </ul>

          <div className="hidden items-center gap-4 md:flex">
            {themeButton}
            <button
              type="button"
              onClick={() => setOpenModal(true)}
              className="rounded-xl bg-cyan-500 px-5 py-3 font-semibold text-slate-950 hover:bg-cyan-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-500"
            >
              Let&apos;s talk
            </button>
          </div>

          <div className="flex items-center gap-3 md:hidden">
            {themeButton}
            <button
              type="button"
              onClick={() => setMenuOpen((current) => !current)}
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--text)]"
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden border-t border-[var(--border)] bg-[var(--surface)] md:hidden"
            >
              <div className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-4 sm:px-6">
                {navItems.map((item) => (
                  <a
                    key={item}
                    href={`#${item.toLowerCase()}`}
                    onClick={() => setMenuOpen(false)}
                    className="rounded-lg px-3 py-3 font-medium text-[var(--text)] hover:bg-[var(--surface-raised)]"
                  >
                    {item}
                  </a>
                ))}

                <button
                  type="button"
                  onClick={openContactForm}
                  className="mt-2 rounded-xl bg-cyan-500 px-5 py-3 text-left font-semibold text-slate-950 hover:bg-cyan-400"
                >
                  Let&apos;s talk
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      <AnimatePresence>
        {openModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) setOpenModal(false);
            }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="contact-form-title"
              initial={{ opacity: 0, y: 18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              className="w-full max-w-lg rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-6 text-[var(--text)] shadow-2xl sm:p-8"
            >
              <div className="mb-6 flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-widest text-cyan-600 dark:text-cyan-400">
                    Get in touch
                  </p>
                  <h2 id="contact-form-title" className="mt-2 text-3xl font-bold">
                    Let&apos;s talk
                  </h2>
                </div>

                <button
                  type="button"
                  onClick={() => setOpenModal(false)}
                  aria-label="Close contact form"
                  className="rounded-lg px-3 py-2 text-[var(--muted)] hover:bg-[var(--surface-raised)] hover:text-[var(--text)]"
                >
                  ✕
                </button>
              </div>

              <p className="mb-6 leading-7 text-[var(--muted)]">
                Share a little about your project or message.
              </p>

              <form onSubmit={sendEmail} className="space-y-4">
                <label className="block">
                  <span className="mb-2 block text-sm font-medium">Your name</span>
                  <input
                    type="text"
                    autoComplete="name"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    className="w-full rounded-xl border border-[var(--border)] bg-[var(--page-bg)] px-4 py-3 text-[var(--text)] outline-none placeholder:text-[var(--muted)] focus:border-cyan-500"
                    placeholder="Name"
                    required
                  />
                </label>

                <label className="block">
                  <span className="mb-2 block text-sm font-medium">Email</span>
                  <input
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    className="w-full rounded-xl border border-[var(--border)] bg-[var(--page-bg)] px-4 py-3 text-[var(--text)] outline-none placeholder:text-[var(--muted)] focus:border-cyan-500"
                    placeholder="you@example.com"
                    required
                  />
                </label>

                <label className="block">
                  <span className="mb-2 block text-sm font-medium">Message</span>
                  <textarea
                    rows={5}
                    value={message}
                    onChange={(event) => setMessage(event.target.value)}
                    className="w-full resize-y rounded-xl border border-[var(--border)] bg-[var(--page-bg)] px-4 py-3 text-[var(--text)] outline-none placeholder:text-[var(--muted)] focus:border-cyan-500"
                    placeholder="Tell me what you have in mind..."
                    required
                  />
                </label>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full rounded-xl bg-cyan-500 px-5 py-3 font-bold text-slate-950 hover:bg-cyan-400 disabled:cursor-wait disabled:opacity-60"
                >
                  {loading ? "Sending..." : "Send message"}
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}