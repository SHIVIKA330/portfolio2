"use client";

import { motion } from "framer-motion";
import { Download, ArrowUpRight } from "lucide-react";

export default function Resume() {
  return (
    <section
      id="resume"
      className="bg-bg-secondary py-24 px-6 md:px-12 border-t border-border"
    >
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.5 }}
        className="max-w-3xl mx-auto flex flex-col items-center text-center gap-6"
      >
        <h2 className="text-3xl md:text-4xl font-semibold tracking-tight">
          Resume
        </h2>

        <p className="text-text-muted text-base max-w-md leading-relaxed">
          My complete academic background, hackathon shipping logs, and
          technical competencies compiled in a single-page document.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 mt-2">
          <a
            href="/resume.pdf"
            download
            className="inline-flex items-center justify-center gap-2 bg-accent text-white text-sm font-medium px-6 py-2.5 rounded-lg hover:bg-accent-hover transition-colors"
          >
            <Download size={16} />
            Download PDF
          </a>
          <a
            href="https://www.linkedin.com/in/shivikajain330/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 border border-border text-text-secondary text-sm font-medium px-6 py-2.5 rounded-lg hover:border-border-hover hover:text-text-primary transition-colors"
          >
            View LinkedIn
            <ArrowUpRight size={16} />
          </a>
        </div>

        <span className="text-xs text-text-muted mt-2">
          Last updated: June 2026
        </span>
      </motion.div>
    </section>
  );
}
