// src/components/Contact.jsx
import { useState } from "react";
import { motion } from "framer-motion";
import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaPaperPlane,
  FaWhatsapp,
} from "react-icons/fa";
import { personal, getWhatsAppUrl } from "../data/portfolio";
import SectionHeading from "./SectionHeading";

const fade = (i = 0) => ({
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { delay: i * 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] },
});

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("");
  const [statusType, setStatusType] = useState("info"); // "info" | "success" | "error"
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  // التعديل هنا: استخدام FormSubmit للإرسال المباشر للإيميل
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatusType("info");
    setStatus("Sending message...");

    try {
      const response = await fetch(
        "https://formsubmit.co/ajax/loay.hamed909@gmail.com",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            name: form.name,
            email: form.email,
            message: form.message,
            _subject: `New message from Portfolio - ${form.name}`,
          }),
        },
      );

      if (response.ok) {
        setStatusType("success");
        setStatus("Message sent successfully! I'll get back to you soon.");
        setForm({ name: "", email: "", message: "" }); // تفريغ الحقول
      } else {
        setStatusType("error");
        setStatus(
          "Something went wrong. Please try again or email me directly.",
        );
      }
    } catch (error) {
      setStatusType("error");
      setStatus("Network error. Please email me directly at " + personal.email);
    } finally {
      setIsSubmitting(false);
      setTimeout(() => setStatus(""), 5000); // مسح الرسالة بعد 5 ثواني
    }
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-slate-950 py-28"
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-32 top-1/3 h-80 w-80 rounded-full bg-primary-600/10 blur-[120px]" />
        <div className="absolute -right-32 bottom-1/3 h-80 w-80 rounded-full bg-accent-500/10 blur-[120px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          index="06"
          label="Contact"
          title="Let's build something together."
          subtitle="Have a project in mind or just want to say hi? I'd love to hear from you."
        />

        <div className="grid gap-8 lg:grid-cols-2">
          {/* Contact info (لم يتغير) */}
          <motion.div {...fade(0)} className="space-y-4">
            <a
              href={`mailto:${personal.email}`}
              className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-5 backdrop-blur transition-all duration-300 hover:border-accent-400/40"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-primary-500 to-accent-400 text-lg text-white shadow-lg shadow-accent-500/20 transition-transform duration-300 group-hover:scale-110">
                <FaEnvelope />
              </span>
              <div className="min-w-0">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-500">
                  Email
                </p>
                <p className="truncate font-medium text-white">
                  {personal.email}
                </p>
              </div>
            </a>

            <a
              href={`tel:${personal.phone.replace(/\s/g, "")}`}
              className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-5 backdrop-blur transition-all duration-300 hover:border-accent-400/40"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-primary-500 to-accent-400 text-lg text-white shadow-lg shadow-accent-500/20 transition-transform duration-300 group-hover:scale-110">
                <FaPhoneAlt />
              </span>
              <div className="min-w-0">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-500">
                  Phone
                </p>
                <p className="font-medium text-white">{personal.phone}</p>
              </div>
            </a>

            <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-5 backdrop-blur">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-primary-500 to-accent-400 text-lg text-white shadow-lg shadow-accent-500/20">
                <FaMapMarkerAlt />
              </span>
              <div className="min-w-0">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-500">
                  Location
                </p>
                <p className="font-medium text-white">{personal.location}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-2">
              <a
                href={personal.socials.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] py-3 text-sm font-medium text-slate-300 backdrop-blur transition-colors hover:border-accent-400 hover:text-white"
              >
                <FaGithub /> GitHub
              </a>
              <a
                href={personal.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] py-3 text-sm font-medium text-slate-300 backdrop-blur transition-colors hover:border-accent-400 hover:text-white"
              >
                <FaLinkedin /> LinkedIn
              </a>
            </div>

            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noreferrer"
              className="group relative flex items-center justify-center gap-2 overflow-hidden rounded-xl border border-green-400/30 bg-green-500/10 py-3 text-sm font-semibold text-green-300 transition-all duration-300 hover:border-green-400 hover:bg-green-500 hover:text-slate-950"
            >
              <FaWhatsapp className="text-lg" />
              Chat on WhatsApp
            </a>
          </motion.div>

          {/* Form */}
          <motion.form
            {...fade(1)}
            onSubmit={handleSubmit}
            className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur sm:p-8"
          >
            <div className="mb-4">
              <label
                htmlFor="name"
                className="mb-1.5 block font-mono text-xs uppercase tracking-wider text-slate-400"
              >
                Your Name
              </label>
              <input
                id="name"
                type="text"
                name="name"
                required
                value={form.name}
                onChange={handleChange}
                disabled={isSubmitting}
                className="w-full rounded-lg border border-white/10 bg-slate-950/50 px-4 py-3 text-white placeholder-slate-600 transition-colors focus:border-accent-400 focus:outline-none disabled:opacity-50"
                placeholder="John Doe"
              />
            </div>

            <div className="mb-4">
              <label
                htmlFor="email"
                className="mb-1.5 block font-mono text-xs uppercase tracking-wider text-slate-400"
              >
                Your Email
              </label>
              <input
                id="email"
                type="email"
                name="email"
                required
                value={form.email}
                onChange={handleChange}
                disabled={isSubmitting}
                className="w-full rounded-lg border border-white/10 bg-slate-950/50 px-4 py-3 text-white placeholder-slate-600 transition-colors focus:border-accent-400 focus:outline-none disabled:opacity-50"
                placeholder="john@example.com"
              />
            </div>

            <div className="mb-4">
              <label
                htmlFor="message"
                className="mb-1.5 block font-mono text-xs uppercase tracking-wider text-slate-400"
              >
                Message
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows="5"
                value={form.message}
                onChange={handleChange}
                disabled={isSubmitting}
                className="w-full resize-none rounded-lg border border-white/10 bg-slate-950/50 px-4 py-3 text-white placeholder-slate-600 transition-colors focus:border-accent-400 focus:outline-none disabled:opacity-50"
                placeholder="Tell me about your project..."
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="group flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-primary-600 to-accent-500 px-6 py-3 font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-accent-500/30 disabled:opacity-70 disabled:hover:translate-y-0"
            >
              <FaPaperPlane
                className={`text-sm transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${isSubmitting ? "animate-pulse" : ""}`}
              />
              {isSubmitting ? "Sending..." : "Send Message"}
            </button>

            {status && (
              <p
                className={`mt-3 text-center text-sm ${
                  statusType === "success"
                    ? "text-green-400"
                    : statusType === "error"
                      ? "text-red-400"
                      : "text-accent-400"
                }`}
              >
                {status}
              </p>
            )}
          </motion.form>
        </div>
      </div>
    </section>
  );
}