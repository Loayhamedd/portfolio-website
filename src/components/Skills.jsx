// src/components/Skills.jsx
import { motion } from "framer-motion";
import { FaCode, FaServer, FaWrench } from "react-icons/fa";
import {
  SiReact,
  SiJavascript,
  SiTailwindcss,
  SiHtml5,
  SiCss,
  SiStrapi,
  SiMysql,
  SiFirebase,
  SiGit,
  SiFigma,
  SiPostman,
  SiNginx,
} from "react-icons/si";
import { VscJson } from "react-icons/vsc";
import { skills } from "../data/portfolio";
import SectionHeading from "./SectionHeading";

const fade = (i = 0) => ({
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { delay: i * 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] },
});

const iconMap = {
  code: FaCode,
  server: FaServer,
  wrench: FaWrench,
};

const techIcons = {
  React: SiReact,
  "JavaScript (ES6+)": SiJavascript,
  "Tailwind CSS": SiTailwindcss,
  HTML5: SiHtml5,
  CSS3: SiCss,
  "Strapi CMS": SiStrapi,
  "REST APIs": VscJson,
  MySQL: SiMysql,
  Firebase: SiFirebase,
  "Git & GitHub": SiGit,
  Figma: SiFigma,
  Postman: SiPostman,
  "Advanced Excel": FaCode,
  "Nginx / Apache": SiNginx,
};

export default function Skills() {
  return (
    <section
      id="skills"
      className="relative overflow-hidden bg-slate-950 py-28"
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-0 h-80 w-80 -translate-x-1/2 rounded-full bg-primary-600/10 blur-[120px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          index="03"
          label="Skills"
          title="The tools and technologies I work with."
          subtitle="A focused stack for building modern, production-ready web applications."
        />

        <div className="grid gap-6 md:grid-cols-3">
          {skills.map((group, idx) => {
            const GroupIcon = iconMap[group.icon] || FaCode;
            return (
              <motion.div
                key={group.category}
                {...fade(idx)}
                className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-7 backdrop-blur transition-all duration-300 hover:-translate-y-1.5 hover:border-accent-400/40"
              >
                <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-gradient-to-br from-primary-500 to-accent-400 opacity-10 blur-2xl transition-opacity duration-300 group-hover:opacity-25" />

                <div className="relative mb-8 flex items-center gap-3 border-b border-white/10 pb-5">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary-500 to-accent-400 text-lg text-white shadow-lg shadow-accent-500/20">
                    <GroupIcon />
                  </span>
                  <h3 className="font-display text-xl font-bold text-white">
                    {group.category}
                  </h3>
                </div>

                <ul className="relative grid grid-cols-1 gap-3">
                  {group.items.map((skill) => {
                    const TechIcon = techIcons[skill.name] || FaCode;
                    return (
                      <li
                        key={skill.name}
                        className="flex items-center gap-4 rounded-xl border border-white/5 bg-white/[0.02] px-4 py-3 transition-all duration-300 hover:border-white/10 hover:bg-white/[0.05]"
                      >
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-800 text-lg text-slate-300 transition-colors group-hover:text-white">
                          <TechIcon />
                        </span>
                        <span className="text-sm font-medium text-slate-200">
                          {skill.name}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
