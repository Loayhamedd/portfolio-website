// src/components/Projects.jsx
import { useState } from "react";
import { motion } from "framer-motion";
import { FaGithub } from "react-icons/fa";
import {
  LuExternalLink,
  LuArrowUpRight,
  LuCheck,
  LuShoppingBag,
  LuMonitor,
  LuLayoutDashboard,
} from "react-icons/lu";
import { projects, personal } from "../data/portfolio";
import SectionHeading from "./SectionHeading";

const fade = (i = 0) => ({
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { delay: i * 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] },
});

const categoryIcons = {
  fullstack: LuShoppingBag,
  frontend: LuMonitor,
  data: LuLayoutDashboard,
};

const host = (url) => {
  try {
    return new URL(url).hostname;
  } catch {
    return url;
  }
};

function ProjectImage({ project }) {
  const [failed, setFailed] = useState(false);
  const Icon = categoryIcons[project.categoryKey] || LuMonitor;

  if (!project.image || failed) {
    return (
      <div className="absolute inset-0 flex items-center justify-center overflow-hidden bg-gradient-to-br from-primary-900/70 via-slate-900 to-accent-900/60">
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(148,163,184,0.15) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.15) 1px, transparent 1px)",
            backgroundSize: "32px 32px",
          }}
        />
        <Icon className="relative text-6xl text-accent-400/60" />
      </div>
    );
  }

  return (
    <img
      src={project.image}
      alt={project.title}
      loading="lazy"
      onError={() => setFailed(true)}
      className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
    />
  );
}

function TechTags({ tech }) {
  return (
    <div className="flex flex-wrap gap-2">
      {tech.map((t) => (
        <span
          key={t}
          className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-300"
        >
          {t}
        </span>
      ))}
    </div>
  );
}

function Highlights({ items }) {
  return (
    <ul className="space-y-2">
      {items.map((h, i) => (
        <li key={i} className="flex items-start gap-2.5 text-sm text-slate-400">
          <LuCheck className="mt-0.5 shrink-0 text-accent-400" />
          <span>{h}</span>
        </li>
      ))}
    </ul>
  );
}

function ProjectLinks({ project }) {
  if (!project.liveUrl && !project.githubUrl) {
    return (
      <p className="text-sm text-slate-500">
        Private project — details available on request.
      </p>
    );
  }
  return (
    <div className="flex flex-wrap items-center gap-3">
      {project.liveUrl && (
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noreferrer"
          className="group/btn inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-primary-600 to-accent-500 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-accent-500/20 transition-shadow hover:shadow-xl hover:shadow-accent-500/40"
        >
          <LuExternalLink />
          Visit {host(project.liveUrl)}
        </a>
      )}
      {project.githubUrl && (
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 rounded-xl border border-white/10 px-5 py-2.5 text-sm font-semibold text-slate-300 transition-colors hover:border-accent-400 hover:text-accent-400"
        >
          <FaGithub />
          Source code
        </a>
      )}
    </div>
  );
}

export default function Projects() {
  const [lead, ...rest] = projects;

  return (
    <section
      id="projects"
      className="relative overflow-hidden bg-slate-950 py-28"
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-32 top-1/4 h-80 w-80 rounded-full bg-primary-600/10 blur-[120px]" />
        <div className="absolute -right-32 bottom-1/4 h-80 w-80 rounded-full bg-accent-500/10 blur-[120px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          index="02"
          label="Projects"
          title="Selected work, shipped to production."
          subtitle="Real projects I've designed, built, and deployed — from e-commerce platforms to data systems."
        />

        {/* Lead project */}
        {lead && (
          <motion.article
            {...fade(0)}
            className="group mb-8 grid overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur transition-colors duration-300 hover:border-accent-400/40 lg:grid-cols-2"
          >
            <div className="relative aspect-[16/10] overflow-hidden bg-slate-900 lg:aspect-auto lg:min-h-[440px]">
              <ProjectImage project={lead} />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-slate-950/40" />
            </div>

            <div className="flex flex-col p-8 sm:p-10">
              <div className="mb-5 flex flex-wrap items-center gap-3">
                <span className="rounded-full border border-accent-400/30 bg-accent-500/10 px-3 py-1 text-xs font-semibold text-accent-400">
                  {lead.category}
                </span>
                {lead.liveUrl && (
                  <span className="inline-flex items-center gap-2 text-xs text-green-400">
                    <span className="relative flex h-2 w-2">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-green-400" />
                    </span>
                    Live in production
                  </span>
                )}
              </div>

              <h3 className="mb-3 font-display text-2xl font-bold text-white sm:text-3xl">
                {lead.title}
              </h3>
              <p className="mb-6 leading-relaxed text-slate-400">
                {lead.description}
              </p>

              <div className="mb-6">
                <Highlights items={lead.highlights} />
              </div>

              <div className="mb-8">
                <TechTags tech={lead.tech} />
              </div>

              <div className="mt-auto">
                <ProjectLinks project={lead} />
              </div>
            </div>
          </motion.article>
        )}

        {/* Other projects */}
        {rest.length > 0 && (
          <div className="grid gap-6 md:grid-cols-2">
            {rest.map((project, idx) => (
              <motion.article
                key={project.id}
                {...fade(idx)}
                className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur transition-all duration-300 hover:-translate-y-1.5 hover:border-accent-400/40"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-slate-900">
                  <ProjectImage project={project} />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                  <span className="absolute left-4 top-4 rounded-full border border-accent-400/30 bg-slate-950/80 px-3 py-1 text-xs font-semibold text-accent-400 backdrop-blur">
                    {project.category}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <h3 className="mb-2 font-display text-xl font-bold text-white transition-colors group-hover:text-accent-400">
                    {project.title}
                  </h3>
                  <p className="mb-5 text-sm leading-relaxed text-slate-400">
                    {project.description}
                  </p>
                  <div className="mb-5">
                    <Highlights items={project.highlights.slice(0, 3)} />
                  </div>
                  <div className="mb-6">
                    <TechTags tech={project.tech} />
                  </div>
                  <div className="mt-auto">
                    <ProjectLinks project={project} />
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        )}

        {/* More on GitHub */}
        {personal.socials?.github && (
          <motion.div {...fade(0)} className="mt-12 text-center">
            <a
              href={personal.socials.github}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-2 text-slate-400 transition-colors hover:text-accent-400"
            >
              <FaGithub className="text-lg" />
              More work on GitHub
              <LuArrowUpRight className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </motion.div>
        )}
      </div>
    </section>
  );
}