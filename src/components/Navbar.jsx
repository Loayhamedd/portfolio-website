// src/components/Navbar.jsx
import { useState, useEffect } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { FaWhatsapp } from "react-icons/fa";
import { LuMenu, LuX, LuArrowUpRight } from "react-icons/lu";
import { navLinks, getWhatsAppUrl } from "../data/portfolio";

const sectionIds = navLinks.map((l) => l.href.replace("#", ""));

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");

  // شريط تقدّم التمرير
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // تحديد القسم النشط عبر IntersectionObserver (أخف وأدق من حساب offsetTop)
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  // قفل التمرير عند فتح قائمة الموبايل + إغلاق بـ Escape
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    const onKey = (e) => e.key === "Escape" && setIsOpen(false);
    const onResize = () => window.innerWidth >= 768 && setIsOpen(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [isOpen]);

  const handleClick = (href) => {
    setIsOpen(false);
    const el = document.querySelector(href);
    if (el) setTimeout(() => el.scrollIntoView({ behavior: "smooth" }), 50);
  };

  return (
    <>
      {/* Scroll progress */}
      <motion.div
        style={{ scaleX: progress }}
        className="fixed top-0 left-0 right-0 z-[60] h-[2px] origin-left bg-gradient-to-r from-primary-500 via-accent-400 to-primary-400"
      />

      <header className="fixed inset-x-0 top-0 z-50 flex justify-center px-3 pt-3 sm:px-4 sm:pt-4">
        <motion.nav
          initial={{ y: -80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className={`flex w-full items-center justify-between rounded-full border px-4 py-2.5 transition-all duration-500 sm:px-6 ${
            scrolled
              ? "max-w-5xl border-white/10 bg-slate-900/60 shadow-2xl shadow-black/40 backdrop-blur-2xl"
              : "max-w-7xl border-transparent bg-transparent"
          }`}
        >
          {/* Logo */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleClick("#home");
            }}
            className="group flex items-center gap-3"
          >
            <span className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary-500 to-accent-400 font-display text-lg font-extrabold text-slate-950 shadow-lg shadow-accent-500/30 transition-transform duration-300 group-hover:rotate-6 group-hover:scale-105">
              L
              <span className="absolute inset-0 rounded-xl ring-1 ring-white/30" />
            </span>
            <span className="font-display text-xl font-bold tracking-tight">
              <span className="text-white">Eng.Louay</span>
              <span className="text-accent-400">.</span>
            </span>
          </a>

          {/* Desktop Links */}
          <ul className="hidden items-center gap-1 rounded-full border border-white/5 bg-white/[0.03] p-1 md:flex">
            {navLinks.map((link) => {
              const isActive = active === link.href.replace("#", "");
              return (
                <li key={link.name} className="relative">
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleClick(link.href);
                    }}
                    className={`relative block rounded-full px-4 py-2 text-sm font-medium transition-colors duration-300 ${
                      isActive ? "text-white" : "text-slate-400 hover:text-white"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-pill"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                        className="absolute inset-0 rounded-full border border-white/10 bg-gradient-to-b from-white/15 to-white/5 shadow-inner shadow-white/5"
                      />
                    )}
                    <span className="relative z-10">{link.name}</span>
                  </a>
                </li>
              );
            })}
          </ul>

          {/* CTA (Desktop) */}
          <div className="hidden items-center md:flex">
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noreferrer"
              className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full border border-green-400/30 bg-green-500/10 px-5 py-2.5 text-sm font-semibold text-green-300 transition-all duration-300 hover:border-green-400 hover:bg-green-500 hover:text-slate-950 hover:shadow-lg hover:shadow-green-500/30"
            >
              <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
              <FaWhatsapp className="relative text-lg" />
              <span className="relative">Let's Talk</span>
              <LuArrowUpRight className="relative text-base transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </div>

          {/* Mobile button */}
          <button
            className="relative flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-xl text-white backdrop-blur md:hidden"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
            aria-expanded={isOpen}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={isOpen ? "x" : "m"}
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="absolute"
              >
                {isOpen ? <LuX /> : <LuMenu />}
              </motion.span>
            </AnimatePresence>
          </button>
        </motion.nav>
      </header>

      {/* Mobile fullscreen menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ clipPath: "circle(0% at 90% 5%)" }}
            animate={{ clipPath: "circle(150% at 90% 5%)" }}
            exit={{ clipPath: "circle(0% at 90% 5%)" }}
            transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-40 flex flex-col justify-center bg-slate-950/95 px-8 backdrop-blur-2xl md:hidden"
          >
            <div className="pointer-events-none absolute -top-20 -right-20 h-72 w-72 rounded-full bg-accent-500/20 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-primary-600/20 blur-3xl" />

            <ul className="relative flex flex-col gap-2">
              {navLinks.map((link, i) => {
                const isActive = active === link.href.replace("#", "");
                return (
                  <motion.li
                    key={link.name}
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.25 + i * 0.07, duration: 0.5 }}
                  >
                    <a
                      href={link.href}
                      onClick={(e) => {
                        e.preventDefault();
                        handleClick(link.href);
                      }}
                      className="group flex items-baseline gap-4 border-b border-white/5 py-3"
                    >
                      <span className="font-mono text-xs text-accent-400/70">
                        0{i + 1}
                      </span>
                      <span
                        className={`font-display text-4xl font-bold transition-colors ${
                          isActive
                            ? "text-accent-400"
                            : "text-slate-200 group-hover:text-white"
                        }`}
                      >
                        {link.name}
                      </span>
                    </a>
                  </motion.li>
                );
              })}
            </ul>

            <motion.a
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noreferrer"
              className="relative mt-10 flex items-center justify-center gap-2 rounded-2xl bg-green-500 py-4 font-bold text-slate-950 shadow-lg shadow-green-500/20"
            >
              <FaWhatsapp className="text-xl" />
              Let's Talk on WhatsApp
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
