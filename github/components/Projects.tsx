"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Star, GitFork, ExternalLink } from "lucide-react";
import { GithubIcon } from "@/components/ui/Icons";

const FILTERS = ["All", "Hackathon", "Full-Stack", "AI"] as const;
type FilterType = (typeof FILTERS)[number];

interface Project {
  title: string;
  tagline: string;
  description: string;
  tech: string[];
  stars?: string;
  forks?: string;
  github: string;
  live?: string;
  badge?: string;
  badgeContext?: string;
  featured?: boolean;
  category: FilterType[];
}

const projects: Project[] = [
  {
    title: "OffShift",
    tagline: "Parametric income insurance for gig delivery workers",
    description:
      "Auto-payouts triggered by food delivery app outages and extreme weather disruptions. Zero claims processing overhead: payouts are fired instantly using Razorpay UPI endpoints.",
    tech: ["Next.js", "TypeScript", "Supabase", "Razorpay API", "Upstash"],
    stars: "3",
    forks: "2",
    github: "https://github.com/SHIVIKA330/OffShift",
    live: "https://offshift-9iok.onrender.com/",
    badge: "Featured",
    badgeContext: "DEVTrails × Guidewire '26",
    featured: true,
    category: ["All", "Hackathon", "Full-Stack"],
  },
  {
    title: "ET-Concierge",
    tagline: "Emotion-aware financial twin concierge",
    description:
      "Built on NVIDIA Llama 3.1 70B. Features custom silence intelligence and emotion detection to dynamically adapt interaction timings to user vocal distress scores.",
    tech: ["Python", "NVIDIA API", "Llama 3.1"],
    github: "https://github.com/SHIVIKA330/ET-Concierge",
    live: "https://et-concierge.onrender.com/",
    badge: "ET Hack '26",
    featured: false,
    category: ["All", "Hackathon", "AI"],
  },
  {
    title: "Phishing Detector",
    tagline: "Chrome Extension for real-time security",
    description:
      "ML-powered URL and content classification engine running inside a Chrome extension popup context. Flags phishing threat payloads instantly as you browse.",
    tech: ["JavaScript", "ML Engine", "Chrome API"],
    stars: "1",
    github: "https://github.com/SHIVIKA330/Phishing-Detector",
    live: "https://demo-fishing.onrender.com/",
    featured: false,
    category: ["All", "AI"],
  },
  {
    title: "Quint Beauty",
    tagline: "Serverless E-Commerce Platform",
    description:
      "Scripted a modular client-side shopping cart with localStorage persistence and built a contact form pathway backed by a custom PHP mailer. Backed by serverless Firestore data structures.",
    tech: ["Firebase", "Firestore", "JavaScript", "HTML/CSS", "PHP Mailer", "Git"],
    stars: "2",
    forks: "1",
    github: "https://github.com/SHIVIKA330/quintbeauty",
    live: "https://quintbeauty.com/",
    badge: "Featured",
    badgeContext: "Serverless E-Commerce '26",
    featured: true,
    category: ["All", "Full-Stack"],
  },
  {
    title: "CareerSeed",
    tagline: "Resume builder & matching finder",
    description:
      "One-stop platform designed for freshers and laid-off professionals. Facilitates layout formatting, schema checks, and exports optimized resume PDFs instantly.",
    tech: ["Python", "Streamlit", "PDF Kit"],
    github: "https://github.com/SHIVIKA330/CareerSeed",
    live: "https://careerseed.onrender.com/",
    featured: false,
    category: ["All", "Full-Stack", "AI"],
  },
];

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState<FilterType>("All");

  const filtered = activeFilter === "All"
    ? projects
    : projects.filter((p) => p.category.includes(activeFilter));

  return (
    <section
      id="projects"
      className="bg-bg-primary py-24 px-6 md:px-12 border-t border-border"
    >
      <div className="max-w-5xl mx-auto">
        {/* Header + Filters */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-12">
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight">
            Projects
          </h2>

          <div className="flex gap-2">
            {FILTERS.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`text-sm px-3.5 py-1.5 rounded-lg transition-colors ${
                  activeFilter === filter
                    ? "bg-accent text-white"
                    : "text-text-muted hover:text-text-primary bg-bg-secondary hover:bg-bg-card border border-border"
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        {/* Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {filtered.map((project, idx) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className={`group bg-bg-card border border-border rounded-xl p-6 flex flex-col justify-between transition-all duration-200 hover:border-accent/40 hover:shadow-md ${
                project.featured ? "md:col-span-2" : ""
              }`}
            >
              <div className="space-y-3">
                {/* Badges */}
                {(project.badge || project.badgeContext) && (
                  <div className="flex flex-wrap items-center gap-2">
                    {project.badge && (
                      <span className="text-xs font-medium text-accent bg-accent/10 px-2.5 py-0.5 rounded-md">
                        {project.badge}
                      </span>
                    )}
                    {project.badgeContext && (
                      <span className="text-xs text-text-muted">
                        {project.badgeContext}
                      </span>
                    )}
                  </div>
                )}

                <h3 className="text-xl font-semibold text-text-primary group-hover:text-accent transition-colors">
                  {project.title}
                </h3>
                <p className="text-sm font-medium text-accent">
                  {project.tagline}
                </p>
                <p className="text-sm text-text-muted leading-relaxed">
                  {project.description}
                </p>
              </div>

              {/* Tech tags */}
              <div className="flex flex-wrap gap-1.5 mt-4">
                {project.tech.map((tech) => (
                  <span
                    key={tech}
                    className="text-xs text-text-muted bg-bg-secondary border border-border px-2.5 py-0.5 rounded-md"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Footer: stats + links */}
              <div className="flex justify-between items-center mt-5 pt-4 border-t border-border">
                <div className="flex items-center gap-3 text-sm text-text-muted">
                  {project.stars && (
                    <span className="flex items-center gap-1">
                      <Star size={14} className="text-amber-500" />
                      {project.stars}
                    </span>
                  )}
                  {project.forks && (
                    <span className="flex items-center gap-1">
                      <GitFork size={14} />
                      {project.forks}
                    </span>
                  )}
                </div>
                <div className="flex gap-2">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-lg border border-border text-text-muted hover:text-text-primary hover:border-border-hover transition-colors"
                    aria-label="GitHub Repository"
                  >
                    <GithubIcon size={16} />
                  </a>
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-lg border border-border text-text-muted hover:text-text-primary hover:border-border-hover transition-colors"
                      aria-label="Live Demo"
                    >
                      <ExternalLink size={16} />
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
