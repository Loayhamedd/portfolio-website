// src/components/Experience.jsx
import { motion } from "framer-motion";
import {
  FaBriefcase,
  FaGraduationCap,
  FaCalendarAlt,
  FaMapMarkerAlt,
} from "react-icons/fa";
import { experience, education } from "../data/portfolio";
import SectionHeading from "./SectionHeading";

const fade = (i = 0) => ({
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { delay: i * 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] },
});

function TimelineItem({ item, isLast, accent, index = 0 }) {
  const Icon = accent ? FaBriefcase : FaGraduationCap;
  return (
    <motion.div
      {...fade(index)}
      className="group relative pl-10"
    >
      {/* Dot */}
      <span
        className={`absolute left-0 top-2 flex h-6 w-6 items-center justify-center rounded-full border-2 ${
          accent
            ? "border-primary-400 bg-primary-500/20"
            : "border-accent-400 bg-accent-500/20"
        }`}
      >
        <span
          className={`h-2 w-2 rounded-full ${
            accent ? "bg-primary-400" : "bg-accent-400"
          }`}
        />
      </span>

      {/* Line */}
      {!isLast && (
        <span className="absolute left-[11px] top-8 h-full w-px bg-gradient-to-b from-white/20 to-transparent" />
      )}

      {/* Content */}
      <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-accent-400/40">
        <div className="absolute -right-10 -top-10 h-24 w-24 rounded-full bg-gradient-to-br from-primary-500 to-accent-400 opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-20" />

        <div className="relative mb-2 flex flex-wrap items-center gap-2">
          <h4 className="font-display text-lg font-bold text-white">
            {item.role || item.degree}
          </h4>
          {item.type && (
            <span className="rounded-full border border-accent-500/30 bg-accent-500/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-accent-400">
              {item.type}
            </span>
          )}
        </div>

        <p className="relative mb-3 text-sm font-semibold text-accent-400">
          {item.company || item.school}
        </p>

        <div className="relative mb-4 flex flex-wrap gap-4 text-xs text-slate-500">
          <span className="inline-flex items-center gap-1.5">
            <FaCalendarAlt className="text-[10px]" /> {item.period}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <FaMapMarkerAlt className="text-[10px]" /> {item.location}
          </span>
        </div>

        <p className="relative mb-4 text-sm leading-relaxed text-slate-400">
          {item.description}
        </p>

        {item.achievements && (
          <ul className="relative mb-4 space-y-1.5">
            {item.achievements.map((a, i) => (
              <li key={i} className="flex gap-2 text-xs text-slate-400">
                <span className="mt-0.5 shrink-0 text-accent-400">▹</span>
                <span>{a}</span>
              </li>
            ))}
          </ul>
        )}

        {item.tech && (
          <div className="relative flex flex-wrap gap-1.5">
            {item.tech.map((t) => (
              <span
                key={t}
                className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-[11px] text-slate-300"
              >
                {t}
              </span>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
}

export default function Experience() {
  return (
    <section
      id="experience"
      className="relative overflow-hidden bg-slate-950 py-28"
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-32 top-1/3 h-80 w-80 rounded-full bg-primary-600/10 blur-[120px]" />
        <div className="absolute -right-32 bottom-1/3 h-80 w-80 rounded-full bg-accent-500/10 blur-[120px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          index="04"
          label="Experience"
          title="My professional journey, so far."
          subtitle="A timeline of roles, training, and academic background."
        />

        <div className="grid gap-10 lg:grid-cols-2">
          {/* Experience column */}
          <div>
            <motion.div
              {...fade(0)}
              className="mb-8 flex items-center gap-3"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-primary-500 to-primary-600 text-lg text-white shadow-lg shadow-primary-500/20">
                <FaBriefcase />
              </span>
              <h3 className="font-display text-xl font-bold text-white">
                Work Experience
              </h3>
            </motion.div>

            <div className="space-y-6">
              {experience.map((job, idx) => (
                <TimelineItem
                  key={job.id}
                  item={job}
                  index={idx}
                  isLast={idx === experience.length - 1}
                  accent
                />
              ))}
            </div>
          </div>

          {/* Education column */}
          <div>
            <motion.div
              {...fade(0)}
              className="mb-8 flex items-center gap-3"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-accent-500 to-accent-600 text-lg text-white shadow-lg shadow-accent-500/20">
                <FaGraduationCap />
              </span>
              <h3 className="font-display text-xl font-bold text-white">
                Education
              </h3>
            </motion.div>

            <div className="space-y-6">
              {education.map((edu, idx) => (
                <TimelineItem
                  key={edu.id}
                  item={edu}
                  index={idx}
                  isLast={idx === education.length - 1}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}