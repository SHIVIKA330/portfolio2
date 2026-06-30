"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Send } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/Icons";

export default function Contact() {
  const [focusFields, setFocusFields] = useState({
    name: false,
    email: false,
    message: false,
  });
  const [fieldValues, setFieldValues] = useState({
    name: "",
    email: "",
    message: "",
  });

  const isFieldActive = (name: "name" | "email" | "message") => {
    return focusFields[name] || fieldValues[name].length > 0;
  };

  return (
    <section
      id="contact"
      className="bg-bg-primary py-24 px-6 md:px-12 border-t border-border"
    >
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.5 }}
        className="flex flex-col items-center text-center gap-10 max-w-4xl mx-auto"
      >
        {/* Header */}
        <div className="space-y-3">
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight">
            Let&apos;s connect
          </h2>
          <p className="text-text-muted text-base max-w-md mx-auto leading-relaxed">
            Open to hackathons, collaborations, developer roles, and interesting
            problems.
          </p>
        </div>

        {/* Social links */}
        <div className="flex justify-center gap-3">
          <a
            href="mailto:shivikaj47@gmail.com"
            className="p-3 rounded-xl border border-border bg-bg-card text-text-muted hover:text-text-primary hover:border-border-hover transition-colors"
            aria-label="Email"
          >
            <Mail size={20} />
          </a>
          <a
            href="https://www.linkedin.com/in/shivikajain330/"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-xl border border-border bg-bg-card text-text-muted hover:text-text-primary hover:border-border-hover transition-colors"
            aria-label="LinkedIn"
          >
            <LinkedinIcon size={20} />
          </a>
          <a
            href="https://github.com/SHIVIKA330"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-xl border border-border bg-bg-card text-text-muted hover:text-text-primary hover:border-border-hover transition-colors"
            aria-label="GitHub"
          >
            <GithubIcon size={20} />
          </a>
        </div>

        {/* Contact Form */}
        <form
          action="https://formspree.io/f/mqkrbjge"
          method="POST"
          className="w-full max-w-lg text-left space-y-5 bg-bg-card border border-border rounded-xl p-8"
        >
          {/* Name */}
          <div className="relative flex flex-col pt-4">
            <label
              htmlFor="contact-name"
              className={`absolute left-0 transition-all duration-200 text-xs pointer-events-none ${
                isFieldActive("name")
                  ? "-top-0.5 text-accent font-medium"
                  : "top-5 text-text-muted"
              }`}
            >
              Name
            </label>
            <input
              type="text"
              id="contact-name"
              name="name"
              required
              value={fieldValues.name}
              onFocus={() =>
                setFocusFields((prev) => ({ ...prev, name: true }))
              }
              onBlur={() =>
                setFocusFields((prev) => ({ ...prev, name: false }))
              }
              onChange={(e) =>
                setFieldValues((prev) => ({ ...prev, name: e.target.value }))
              }
              className="w-full bg-transparent border-b border-border focus:border-accent text-text-primary text-sm py-2 px-0 outline-none transition-colors"
            />
          </div>

          {/* Email */}
          <div className="relative flex flex-col pt-4">
            <label
              htmlFor="contact-email"
              className={`absolute left-0 transition-all duration-200 text-xs pointer-events-none ${
                isFieldActive("email")
                  ? "-top-0.5 text-accent font-medium"
                  : "top-5 text-text-muted"
              }`}
            >
              Email
            </label>
            <input
              type="email"
              id="contact-email"
              name="email"
              required
              value={fieldValues.email}
              onFocus={() =>
                setFocusFields((prev) => ({ ...prev, email: true }))
              }
              onBlur={() =>
                setFocusFields((prev) => ({ ...prev, email: false }))
              }
              onChange={(e) =>
                setFieldValues((prev) => ({ ...prev, email: e.target.value }))
              }
              className="w-full bg-transparent border-b border-border focus:border-accent text-text-primary text-sm py-2 px-0 outline-none transition-colors"
            />
          </div>

          {/* Message */}
          <div className="relative flex flex-col pt-4">
            <label
              htmlFor="contact-message"
              className={`absolute left-0 transition-all duration-200 text-xs pointer-events-none ${
                isFieldActive("message")
                  ? "-top-0.5 text-accent font-medium"
                  : "top-5 text-text-muted"
              }`}
            >
              Message
            </label>
            <textarea
              id="contact-message"
              name="message"
              required
              rows={4}
              value={fieldValues.message}
              onFocus={() =>
                setFocusFields((prev) => ({ ...prev, message: true }))
              }
              onBlur={() =>
                setFocusFields((prev) => ({ ...prev, message: false }))
              }
              onChange={(e) =>
                setFieldValues((prev) => ({
                  ...prev,
                  message: e.target.value,
                }))
              }
              className="w-full bg-transparent border-b border-border focus:border-accent text-text-primary text-sm py-2 px-0 outline-none transition-colors resize-none leading-relaxed"
            />
          </div>

          {/* Submit */}
          <div className="pt-3 flex justify-end">
            <button
              type="submit"
              className="group inline-flex items-center gap-2 bg-accent text-white text-sm font-medium px-5 py-2.5 rounded-lg hover:bg-accent-hover transition-colors"
            >
              Send Message
              <Send
                size={14}
                className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
              />
            </button>
          </div>
        </form>
      </motion.div>
    </section>
  );
}
