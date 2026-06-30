"use client";

import { motion } from "framer-motion";
import { Calendar, MapPin } from "lucide-react";

const timelineData = [
  {
    date: "2026",
    title: "DEVTrails × Guidewire Hackathon · Team TechnoTribe",
    subtitle: "OffShift — Parametric insurance, shipped in 24hr",
    location: "DEVTrails Hub",
  },
  {
    date: "2026",
    title: "ET AI Hackathon 2026",
    subtitle: "ET Concierge — NVIDIA Llama 3.1 70B",
    location: "ET Online",
  },
  {
    date: "2026",
    title: "Quint Beauty",
    subtitle: "CORE ELEGANCE",
    location: "Remote",
  },
  {
    date: "2024",
    title: "Industrial Training — Full-Stack Java Development",
    subtitle: "KVCH via GLA University, Mathura",
    location: "Mathura Campus",
  },
  {
    date: "2023–Present",
    title: "B.Tech Computer Science Engineering · Ongoing",
    subtitle: "GLA University, Mathura",
    location: "Mathura, UP",
  },
];

export default function Experience() {
  return (
    <section
      id="experience"
      className="bg-bg-secondary py-24 px-6 md:px-12 border-t border-border"
    >
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight mb-12">
            Experience
          </h2>
        </motion.div>

        {/* Timeline */}
        <div className="relative ml-4 md:ml-6">
          {/* Vertical line */}
          <div className="absolute left-0 top-0 bottom-0 w-px bg-border" />

          <div className="space-y-6">
            {timelineData.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className="relative pl-8 group"
              >
                {/* Dot */}
                <div className="absolute left-0 top-6 w-2.5 h-2.5 rounded-full bg-accent -translate-x-1 group-hover:scale-125 transition-transform" />

                <div className="bg-bg-card border border-border rounded-xl p-6 hover:border-border-hover transition-colors">
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-2">
                    <span className="inline-flex items-center gap-1.5 text-sm text-text-muted font-mono">
                      <Calendar size={14} />
                      {item.date}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs text-text-muted">
                      <MapPin size={12} />
                      {item.location}
                    </span>
                  </div>

                  <h3 className="text-base font-medium text-text-primary group-hover:text-accent transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-sm text-text-muted mt-1.5 leading-relaxed">
                    {item.subtitle}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
