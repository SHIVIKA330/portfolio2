"use client";

import { motion } from "framer-motion";

const certData = [
  {
    icon: "🍃",
    name: "MongoDB Associate Developer",
    issuer: "MongoDB University",
    year: "2024",
    isGhost: false,
  },
  {
    icon: "☕",
    name: "Full-Stack Java Development",
    issuer: "Industrial Training · KVCH / GLA University",
    year: "2024",
    isGhost: false,
  },
  {
    icon: "✦",
    name: "Upcoming",
    issuer: "Next validation in progress",
    year: "—",
    isGhost: true,
  },
];

export default function Certifications() {
  return (
    <section
      id="certifications"
      className="bg-bg-primary py-24 px-6 md:px-12 border-t border-border"
    >
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight mb-12">
            Certifications
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {certData.map((cert, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className={`rounded-xl p-6 flex flex-col justify-between transition-colors ${
                cert.isGhost
                  ? "border border-dashed border-border bg-bg-secondary/50 text-text-muted/50"
                  : "bg-bg-card border border-border hover:border-border-hover"
              }`}
            >
              <div>
                <div
                  className={`w-10 h-10 rounded-lg flex items-center justify-center text-lg mb-5 ${
                    cert.isGhost
                      ? "bg-bg-secondary border border-border"
                      : "bg-bg-secondary border border-border"
                  }`}
                >
                  {cert.icon}
                </div>

                <h3
                  className={`text-base font-medium leading-snug ${
                    cert.isGhost ? "text-text-muted/50" : "text-text-primary"
                  }`}
                >
                  {cert.name}
                </h3>
                <p className="text-sm text-text-muted mt-2">{cert.issuer}</p>
              </div>

              <div className="mt-6 pt-4 border-t border-border flex justify-between items-center text-xs text-text-muted">
                <span>Issued</span>
                <span className="font-mono">{cert.year}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
