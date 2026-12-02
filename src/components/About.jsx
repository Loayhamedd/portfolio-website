// src/components/About.jsx
import { motion } from "framer-motion";
import {
  LuBriefcase,
  LuGraduationCap,
  LuLanguages,
  LuMapPin,
  LuRadio,
  LuLayers,
  LuServer,
  LuLayoutDashboard,
} from "react-icons/lu";
import { personal, languages, education, experience } from "../data/portfolio";
import SectionHeading from "./SectionHeading";

const fade = (i = 0) => ({
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { delay: i * 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] },
});

const services = [
  {
    icon: LuLayers,
    title: "Figma to Production",
    description:
      "From design to a live website: React and Tailwind interfaces, then deployment on a production server.",
    tags: ["Figma", "React", "Tailwind CSS", "Nginx"],
  },
  {
    icon: LuServer,
    title: "CMS & API Integration",
    description:
      "Connecting the frontend to Strapi CMS and REST APIs for dynamic, easy-to-manage content.",
    tags: ["Strapi", "REST APIs", "Postman"],
  },
  {
    icon: LuLayoutDashboard,
    title: "Data Systems & Dashboards",
    description:
      "Structured Excel systems with operational dashboards and analysis for business and farm operations.",
    tags: ["Advanced Excel", "Dashboards", "Analysis"],
  },
];

const current = experience[0] ?? {};
const degree = education[0] ?? {};

const snapshot = [
  {
    icon: LuBriefcase,
    label: "Current role",
    value: current.roleShort,
    sub: current.companyShort ? `${current.companyShort} · Remote` : undefined,
  },
  {
    icon: LuGraduationCap,
    label: "Education",
    value: degree.degreeShort,
    sub: degree.schoolShort ? `${degree.schoolShort} · ${degree.period}` : undefined,
  },
  {
    icon: LuLanguages,
    label: "Languages",
    value: languages
      .map((l) => `${l.name} (${l.level.split(" ")[0]})`)
      .join(" · "),
  },
  {
    icon: LuMapPin,
    label: "Based in",
    value: personal.location,
  },
  {
    icon: LuRadio,
    label: "Status",
    value: personal.availability,
    highlight: true,
  },
];

export default function About() {
  return (
    <section id="about" className="relative overflow-hidden bg-slate-950 py-28">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-32 top-1/3 h-80 w-80 rounded-full bg-primary-600/10 blur-[120px]" />
        <div className="absolute -right-32 bottom-1/4 h-80 w-80 rounded-full bg-accent-500/10 blur-[120px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          index="01"
          label="About"
          title="Building complete web products, from design to deployment."
          subtitle="A frontend developer who ships production-ready interfaces — from first Figma pixel to final server configuration."
        />

        {/* Bio + Snapshot */}
        <div className="mb-6 grid gap-6 lg:grid-cols-5">
          <motion.div
            {...fade(0)}
            className="relative rounded-2xl border border-white/10 bg-white/[0.03] p-8 backdrop-blur transition-colors duration-300 hover:border-accent-400/30 sm:p-10 lg:col-span-3"
          >
            <div className="absolute left-8 top-0 h-1 w-14 rounded-b-full bg-gradient-to-r from-primary-500 to-accent-400" />
            <p className="mb-6 font-display text-xl font-semibold text-white sm:text-2xl">
              Frontend Developer based in {personal.location.split(",")[0]}.
            </p>
            <p className="text-lg leading-relaxed text-slate-400">
              {personal.bio}
            </p>
          </motion.div>

          <motion.div
            {...fade(1)}
            className="rounded-2xl border border-white/10 bg-white/[0.03] p-8 backdrop-blur transition-colors duration-300 hover:border-accent-400/30 lg:col-span-2"
          >
            <h3 className="mb-6 font-mono text-xs uppercase tracking-[0.2em] text-slate-500">
              Snapshot
            </h3>
            <ul className="space-y-5">
              {snapshot.map(({ icon: Icon, label, value, sub, highlight }) => (
                <li key={label} className="flex items-start gap-4">
                  <span
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border text-lg ${
                      highlight
                        ? "border-green-400/30 bg-green-500/10 text-green-400"
                        : "border-white/10 bg-white/5 text-accent-400"
                    }`}
                  >
                    <Icon />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs text-slate-500">{label}</p>
                    <p className="font-medium text-slate-200">{value}</p>
                    {sub && <p className="text-sm text-slate-500">{sub}</p>}
                  </div>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* What I do */}
        <div className="grid gap-6 md:grid-cols-3">
          {services.map(({ icon: Icon, title, description, tags }, i) => (
            <motion.div
              key={title}
              {...fade(i)}
              className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-7 backdrop-blur transition-all duration-300 hover:-translate-y-1.5 hover:border-accent-400/40"
            >
              <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-gradient-to-br from-primary-500 to-accent-400 opacity-10 blur-2xl transition-opacity duration-300 group-hover:opacity-25" />
              <span className="relative mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-primary-500 to-accent-400 text-2xl text-white shadow-lg shadow-accent-500/20 transition-transform duration-300 group-hover:scale-110">
                <Icon />
              </span>
              <h4 className="relative mb-2 font-display text-lg font-bold text-white">
                {title}
              </h4>
              <p className="relative mb-5 text-sm leading-relaxed text-slate-400">
                {description}
              </p>
              <div className="relative flex flex-wrap gap-2">
                {tags.map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-300"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}