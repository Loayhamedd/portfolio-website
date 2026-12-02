import { personal } from "../data/portfolio";
import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaArrowDown,
  FaInstagram,
  FaTelegramPlane,
  FaReact,
  FaJs,
} from "react-icons/fa";
import { SiTailwindcss, SiStrapi } from "react-icons/si";
import { HiOutlineLocationMarker, HiOutlinePhone } from "react-icons/hi";
import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.6, ease: "easeOut" },
  }),
};

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden bg-slate-950"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 -left-20 w-96 h-96 bg-primary-600/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-accent-500/20 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary-500/5 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-32 relative z-10 w-full">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Left content */}
          <div>
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent-500/10 border border-accent-500/30 text-accent-400 text-sm font-medium mb-6"
            >
              <span className="w-2 h-2 rounded-full bg-accent-400 animate-pulse"></span>
              {personal.availability}
            </motion.div>

            <motion.h1
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={1}
              className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-4"
            >
              Hi, I'm{" "}
              <span className="bg-gradient-to-r from-accent-400 to-primary-400 bg-clip-text text-transparent">
                {personal.name.split(" ")[0]}
              </span>
            </motion.h1>

            {/* Typewriter Effect */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={2}
              className="text-xl sm:text-2xl font-semibold text-slate-300 mb-2 h-16 flex items-center"
            >
              <TypeAnimation
                sequence={[
                  "Frontend Developer",
                  4000,
                  "React Developer",
                  4000,
                  "UI/UX Enthusiast",
                  4000,
                  "Problem Solving",
                  4000,
                ]}
                wrapper="span"
                speed={35}
                repeat={Infinity}
                className="text-accent-400"
                cursor={true}
              />
            </motion.div>

            <motion.p
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={3}
              className="text-slate-400 leading-relaxed mb-12 max-w-xl"
            >
              {personal.tagline}
            </motion.p>

            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={4}
              className="flex flex-wrap items-center gap-4 mb-10"
            >
              <a
                href="#projects"
                className="px-6 py-3 rounded-lg bg-gradient-to-r from-primary-600 to-accent-500 text-white font-semibold hover:shadow-lg hover:shadow-accent-500/30 transition-all hover:-translate-y-0.5"
              >
                View Projects
              </a>
              <a
                href="#contact"
                className="px-6 py-3 rounded-lg border border-slate-700 text-slate-200 font-semibold hover:border-accent-400 hover:text-accent-400 transition-all"
              >
                Get in Touch
              </a>
              <a
                href={personal.resumeUrl}
                download
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-accent-400/40 text-accent-400 font-semibold hover:bg-accent-400/10 transition-all"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-4 h-4"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z"
                    clipRule="evenodd"
                  />
                </svg>
                Download CV
              </a>
            </motion.div>

            {/* Meta info */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={5}
              className="flex flex-wrap gap-8 text-sm text-slate-400 mb-12"
            >
              <span className="inline-flex items-center gap-2">
                <HiOutlineLocationMarker className="text-accent-400 text-lg" />
                {personal.location}
              </span>
              <span className="inline-flex items-center gap-2">
                <HiOutlinePhone className="text-accent-400 text-lg" />
                {personal.phone}
              </span>
            </motion.div>

            {/* Social Icons - Bigger */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={6}
              className="flex items-center gap-7.5"
            >
              <a
                href={personal.socials.github}
                target="_blank"
                rel="noreferrer"
                className="w-12 h-12 flex items-center justify-center rounded-full bg-slate-800/60 border border-slate-700 text-slate-300 hover:text-white hover:border-accent-400 hover:bg-slate-800 hover:-translate-y-1 transition-all duration-300 text-lg"
                aria-label="GitHub"
              >
                <FaGithub />
              </a>
              <a
                href={personal.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                className="w-12 h-12 flex items-center justify-center rounded-full bg-slate-800/60 border border-slate-700 text-slate-300 hover:text-white hover:border-accent-400 hover:bg-slate-800 hover:-translate-y-1 transition-all duration-300 text-lg"
                aria-label="LinkedIn"
              >
                <FaLinkedin />
              </a>

              {personal.socials.instagram && (
                <a
                  href={personal.socials.instagram}
                  target="_blank"
                  rel="noreferrer"
                  className="w-12 h-12 flex items-center justify-center rounded-full bg-slate-800/60 border border-slate-700 text-slate-300 hover:text-pink-400 hover:border-pink-400/50 hover:bg-slate-800 hover:-translate-y-1 transition-all duration-300 text-lg"
                  aria-label="Instagram"
                >
                  <FaInstagram />
                </a>
              )}

              {personal.socials.telegram && (
                <a
                  href={personal.socials.telegram}
                  target="_blank"
                  rel="noreferrer"
                  className="w-12 h-12 flex items-center justify-center rounded-full bg-slate-800/60 border border-slate-700 text-slate-300 hover:text-sky-400 hover:border-sky-400/50 hover:bg-slate-800 hover:-translate-y-1 transition-all duration-300 text-lg"
                  aria-label="Telegram"
                >
                  <FaTelegramPlane />
                </a>
              )}

              <a
                href={`mailto:${personal.email}`}
                className="w-12 h-12 flex items-center justify-center rounded-full bg-slate-800/60 border border-slate-700 text-slate-300 hover:text-white hover:border-accent-400 hover:bg-slate-800 hover:-translate-y-1 transition-all duration-300 text-lg"
                aria-label="Email"
              >
                <FaEnvelope />
              </a>
            </motion.div>
          </div>

          {/* Right: Profile Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative hidden md:flex items-center justify-center"
          >
            <div className="relative animate-float">
              {/* Stronger Glow */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-primary-500/40 to-accent-400/40 blur-3xl scale-125"></div>

              {/* Floating tech icons around the card */}
              <motion.div
                animate={{ y: [0, -12, 0] }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute -top-4 -left-6 w-12 h-12 flex items-center justify-center rounded-xl bg-slate-800/80 border border-slate-700 backdrop-blur text-sky-400 text-2xl shadow-lg z-20"
                title="React"
              >
                <FaReact />
              </motion.div>
              <motion.div
                animate={{ y: [0, 12, 0] }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 0.5,
                }}
                className="absolute -top-8 right-1 w-10 h-10 flex items-center justify-center rounded-xl bg-slate-800/80 border border-slate-700 backdrop-blur text-cyan-400 text-2xl shadow-lg z-20"
                title="Tailwind"
              >
                <SiTailwindcss />
              </motion.div>
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{
                  duration: 4.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 1,
                }}
                className="absolute -bottom-6 -left-6 w-11 h-11 flex items-center justify-center rounded-xl bg-slate-800/80 border border-slate-700 backdrop-blur text-yellow-400 text-2xl shadow-lg z-20"
                title="JavaScript"
              >
                <FaJs />
              </motion.div>
              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{
                  duration: 5.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 1.5,
                }}
                className="absolute -bottom-4 right-0 w-12 h-12 flex items-center justify-center rounded-xl bg-slate-800/80 border border-slate-700 backdrop-blur text-purple-400 text-2xl shadow-lg z-20"
                title="Strapi"
              >
                <SiStrapi />
              </motion.div>

              {/* Profile card - Larger */}
              <div className="relative bg-slate-900/80 backdrop-blur-xl border border-slate-700/50 rounded-3xl p-10 shadow-2xl shadow-primary-500/10 w-98 z-10">
                {/* Profile Image - Larger */}
                <div className="relative mx-auto w-58 h-58 mb-8">
                  <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-primary-900 to-accent-400 p-1">
                    <div className="w-full h-full rounded-full overflow-hidden bg-slate-900">
                      <img
                        src="/images/profile.jpg"
                        alt={personal.name}
                        className="w-full h-full object-cover object-top"
                        onError={(e) => {
                          e.target.style.display = "none";
                          e.target.parentElement.classList.add(
                            "flex",
                            "items-center",
                            "justify-center",
                          );
                          e.target.parentElement.innerHTML =
                            '<span class="text-6xl font-extrabold text-accent-400">L</span>';
                        }}
                      />
                    </div>
                  </div>
                  {/* Status dot - Enhanced */}
                  <div className="absolute bottom-4 right-3 w-7 h-7 rounded-full bg-green-500 border-4 border-slate-900">
                    <span className="absolute inset-0 rounded-full bg-green-500 animate-ping opacity-75"></span>
                  </div>
                </div>

                {/* Info */}
                <div className="text-center">
                  <h3 className="text-2xl font-bold text-white mb-1">
                    Louay Hamed
                  </h3>
                  <p className="text-base text-accent-400 font-medium mb-4">
                    Frontend Developer
                  </p>

                  <div className="flex items-center justify-center gap-2 mb-6">
                    <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                    <span className="text-sm text-slate-400">
                      Available for freelance work
                    </span>
                  </div>

                  {/* Quick stats - Hover Effect */}
                  <div className="grid grid-cols-3 gap-4 pt-6 border-t border-slate-800">
                    <div className="text-center p-2 rounded-lg hover:bg-slate-800/50 transition-colors cursor-default group">
                      <p className="text-xl font-bold text-white group-hover:text-accent-400 transition-colors">
                        10+
                      </p>
                      <p className="text-[11px] text-slate-500 uppercase">
                        Projects
                      </p>
                    </div>
                    <div className="text-center p-2 rounded-lg hover:bg-slate-800/50 transition-colors cursor-default group">
                      <p className="text-xl font-bold text-white group-hover:text-accent-400 transition-colors">
                        2
                      </p>
                      <p className="text-[11px] text-slate-500 uppercase">
                        Live
                      </p>
                    </div>
                    <div className="text-center p-2 rounded-lg hover:bg-slate-800/50 transition-colors cursor-default group">
                      <p className="text-xl font-bold text-white group-hover:text-accent-400 transition-colors">
                        6
                      </p>
                      <p className="text-[11px] text-slate-500 uppercase">
                        Certs
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating badges - Enhanced */}
            </div>
          </motion.div>
        </div>

        {/* ❌ تم حذف شريط الإحصائيات (Stats row) من هنا بناءً على طلبك */}
      </div>

      {/* Scroll indicator */}
      <a
        href="#about"
        className="absolute bottom-6 left-1/2 -translate-x-1/2 text-slate-500 hover:text-accent-400 transition-colors animate-bounce"
        aria-label="Scroll down"
      >
        <FaArrowDown className="text-xl" />
      </a>
    </section>
  );
}