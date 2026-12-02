// src/components/Certifications.jsx
import { motion } from "framer-motion";
import { FaAward, FaCheckCircle, FaHourglassHalf } from "react-icons/fa";
import { certifications } from "../data/portfolio";
import SectionHeading from "./SectionHeading";

const fade = (i = 0) => ({
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { delay: i * 0.06, duration: 0.5, ease: [0.22, 1, 0.36, 1] },
});

export default function Certifications() {
  const completed = certifications.filter((c) => c.status === "Completed")
    .length;
  const inProgress = certifications.length - completed;

  return (
    <section
      id="certifications"
      className="relative overflow-hidden bg-slate-950 py-28"
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-0 h-80 w-80 -translate-x-1/2 rounded-full bg-accent-500/10 blur-[120px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          index="05"
          label="Certifications"
          title="Continuous learning, documented."
          subtitle={`${completed} completed certifications + ${inProgress} in progress.`}
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {certifications.map((cert, idx) => (
            <motion.div
              key={cert.id}
              {...fade(idx)}
              className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-5 backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-accent-400/40"
            >
              <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-gradient-to-br from-primary-500 to-accent-400 opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-20" />

              <div className="relative flex items-start gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-primary-500 to-accent-400 text-white shadow-lg shadow-accent-500/20 transition-transform duration-300 group-hover:scale-110">
                  <FaAward />
                </span>

                <div className="min-w-0 flex-1">
                  <h3 className="mb-1 text-sm font-bold leading-snug text-white">
                    {cert.title}
                  </h3>
                  <p className="mb-3 text-xs text-slate-400">{cert.issuer}</p>

                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="font-mono text-slate-500">
                      {cert.year}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 font-medium ${
                        cert.status === "Completed"
                          ? "bg-green-500/10 text-green-400 ring-1 ring-inset ring-green-500/30"
                          : "bg-yellow-500/10 text-yellow-400 ring-1 ring-inset ring-yellow-500/30"
                      }`}
                    >
                      {cert.status === "Completed" ? (
                        <FaCheckCircle className="text-[10px]" />
                      ) : (
                        <FaHourglassHalf className="text-[10px]" />
                      )}
                      {cert.status}
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}