// src/components/SectionHeading.jsx
import { motion } from "framer-motion";

export default function SectionHeading({ index, label, title, subtitle }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="mb-16 max-w-4xl"
    >
      {/* Badge شكل احترافي: رقم في دائرة + خط + label */}
      <div className="mb-5 flex items-center gap-3">
        <span className="relative flex h-9 w-9 items-center justify-center rounded-full border border-accent-400/30 bg-accent-500/10 font-mono text-sm font-semibold text-accent-400">
          {index}
          <span className="absolute inset-0 rounded-full border border-accent-400/20 animate-ping opacity-20" />
        </span>
        <span className="h-px w-12 bg-gradient-to-r from-accent-400/60 to-transparent" />
        <span className="font-mono text-xs uppercase tracking-[0.25em] text-accent-400">
          {label}
        </span>
      </div>

      {/* العنوان على سطر واحد */}
      <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
        {title}
      </h2>

      {/* Subtitle اختياري */}
      {subtitle && (
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-400 sm:text-lg">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}