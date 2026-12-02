// src/components/Footer.jsx
import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaArrowUp,
  FaWhatsapp,
  FaInstagram,
  FaTelegramPlane,
} from "react-icons/fa";
import { personal, getWhatsAppUrl, navLinks } from "../data/portfolio";

export default function Footer() {
  const socials = [
    { href: personal.socials.github, icon: FaGithub, label: "GitHub" },
    { href: personal.socials.linkedin, icon: FaLinkedin, label: "LinkedIn" },
    personal.socials.instagram && {
      href: personal.socials.instagram,
      icon: FaInstagram,
      label: "Instagram",
    },
    personal.socials.telegram && {
      href: personal.socials.telegram,
      icon: FaTelegramPlane,
      label: "Telegram",
    },
    { href: `mailto:${personal.email}`, icon: FaEnvelope, label: "Email" },
  ].filter(Boolean);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative overflow-hidden border-t border-white/5 bg-slate-950">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute bottom-0 left-1/2 h-64 w-96 -translate-x-1/2 rounded-full bg-accent-500/5 blur-[120px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-5 py-12 sm:px-8">
        <div className="grid gap-10 md:grid-cols-3">
          {/* Brand */}
          <div>
            <a href="#home" className="inline-flex items-center gap-3">
              <span className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary-500 to-accent-400 font-display text-lg font-extrabold text-slate-950 shadow-lg shadow-accent-500/30">
                L
                <span className="absolute inset-0 rounded-xl ring-1 ring-white/30" />
              </span>
              <span className="font-display text-xl font-bold">
                <span className="text-white">Eng.Louay</span>
                <span className="text-accent-400">.</span>
              </span>
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-400">
              Frontend Developer building fast, beautiful, and production-ready
              web interfaces.
            </p>
            <div className="mt-5 flex items-center gap-2">
              {socials.map(({ href, icon: Icon, label }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("mailto") ? undefined : "_blank"}
                  rel="noreferrer"
                  aria-label={label}
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-sm text-slate-400 transition-all hover:-translate-y-0.5 hover:border-accent-400 hover:text-accent-400"
                >
                  <Icon />
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div className="md:mx-auto">
            <h3 className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-slate-500">
              Navigation
            </h3>
            <ul className="grid grid-cols-2 gap-x-8 gap-y-2">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-sm text-slate-400 transition-colors hover:text-accent-400"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* CTA */}
          <div className="md:text-right">
            <h3 className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-slate-500">
              Get in touch
            </h3>
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-green-400/30 bg-green-500/10 px-4 py-2.5 text-sm font-semibold text-green-300 transition-all hover:border-green-400 hover:bg-green-500 hover:text-slate-950"
            >
              <FaWhatsapp className="text-base" />
              Chat on WhatsApp
            </a>
            <p className="mt-4 text-sm text-slate-400">
              <a
                href={`mailto:${personal.email}`}
                className="transition-colors hover:text-accent-400"
              >
                {personal.email}
              </a>
            </p>
          </div>
        </div>

        {/* Bottom bar - جملة الحقوق تتوسط الصفحة */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/5 pt-6 md:flex-row">
          <div className="hidden md:block md:w-24" /> {/* مساحة فارغة للتوازن */}
          
          <p className="text-center text-xs text-slate-500">
            © {new Date().getFullYear()} {personal.name}. All rights reserved.
          </p>
          
          <div className="flex justify-end md:w-24">
            <button
              onClick={scrollToTop}
              aria-label="Back to top"
              className="group flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-slate-400 transition-all hover:-translate-y-0.5 hover:border-accent-400 hover:text-accent-400"
            >
              <FaArrowUp className="text-xs transition-transform group-hover:-translate-y-0.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}