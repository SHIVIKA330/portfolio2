"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import { Mail, MapPin, BookOpen } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/Icons";

function AnimatedCounter({ target, suffix = "" }: { target: string; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true });
  const [count, setCount] = useState(0);
  const numericTarget = parseInt(target.replace(/\D/g, ""), 10);

  useEffect(() => {
    if (!isInView || isNaN(numericTarget)) return;
    let current = 0;
    const increment = Math.max(1, Math.floor(numericTarget / 30));
    const timer = setInterval(() => {
      current += increment;
      if (current >= numericTarget) {
        setCount(numericTarget);
        clearInterval(timer);
      } else {
        setCount(current);
      }
    }, 30);
    return () => clearInterval(timer);
  }, [isInView, numericTarget]);

  return (
    <span ref={ref} className="tabular-nums">
      {isInView ? `${count.toString().padStart(2, "0")}${suffix}` : `00${suffix}`}
    </span>
  );
}

export default function About() {
  const sectionVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" as const },
    },
  };

  const stats = [
    { label: "Repositories", value: "09", suffix: "+" },
    { label: "Hackathons", value: "05", suffix: "+" },
    { label: "OSS Contributions", value: "02", suffix: "+" },
    { label: "Projects Shipped", value: "03", suffix: "+" },
  ];

  const educationTimeline = [
    {
      degree: "B.Tech in Computer Science & Engineering",
      institution: "GLA University, Mathura",
      period: "2023 – 2027",
      details:
        "Focusing on data structures, algorithms, and full-stack systems. Active in hackathons.",
    },
    {
      degree: "FullStack Development in JAVA",
      institution: "KVCH via GLA University",
      period: "Summer 2025",
      details:
        "Hands-on implementation of enterprise Java runtimes, MVC architecture, and database schemas.",
    },
  ];

  return (
    <section
      id="about"
      className="bg-bg-secondary py-24 px-6 md:px-12 border-t border-border"
    >
      <div className="max-w-5xl mx-auto">
        <motion.div
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
        >
          {/* Section header */}
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight mb-12">
            About me
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            {/* Bio */}
            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-4 text-text-secondary text-base leading-relaxed">
                <p>
                  I am a Computer Science student at GLA University, Mathura.
                  Rather than building static sites, I focus on shipping
                  high-performance full-stack applications at hackathons and
                  contributing patches to the TensorFlow core runtime.
                </p>
                <p>
                  My design principles favor clean, structural layouts, robust
                  APIs, and meaningful micro-interactions that bridge the gap
                  between complex backend engineering and high-fidelity
                  interfaces.
                </p>
              </div>

              {/* Quick facts */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                <div className="flex items-center gap-3 text-sm">
                  <MapPin size={16} className="text-accent shrink-0" />
                  <span className="text-text-secondary">
                    GLA University · Mathura, UP
                  </span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <BookOpen size={16} className="text-accent shrink-0" />
                  <span className="text-text-secondary">
                    AI Vision · Social Impact
                  </span>
                </div>
              </div>

              {/* Contact links */}
              <div className="flex items-center gap-3 pt-4">
                <a
                  href="mailto:shivikaj47@gmail.com"
                  className="p-2.5 rounded-lg border border-border text-text-muted hover:text-text-primary hover:border-border-hover transition-colors"
                  aria-label="Email"
                >
                  <Mail size={16} />
                </a>
                <a
                  href="https://github.com/SHIVIKA330"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-lg border border-border text-text-muted hover:text-text-primary hover:border-border-hover transition-colors"
                  aria-label="GitHub"
                >
                  <GithubIcon size={16} />
                </a>
                <a
                  href="https://www.linkedin.com/in/shivikajain330/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-lg border border-border text-text-muted hover:text-text-primary hover:border-border-hover transition-colors"
                  aria-label="LinkedIn"
                >
                  <LinkedinIcon size={16} />
                </a>
                <span className="text-sm text-text-muted ml-2">
                  shivikaj47@gmail.com
                </span>
              </div>
            </div>

            {/* Stats */}
            <div className="lg:col-span-5">
              <div className="grid grid-cols-2 gap-4">
                {stats.map((stat, idx) => (
                  <div
                    key={idx}
                    className="bg-bg-card border border-border rounded-xl p-5 hover:border-border-hover transition-colors"
                  >
                    <span className="text-3xl font-semibold text-text-primary block">
                      <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                    </span>
                    <span className="text-xs text-text-muted mt-1.5 block">
                      {stat.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Education */}
        <motion.div
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="mt-20 pt-12 border-t border-border"
        >
          <h3 className="text-xl font-semibold tracking-tight mb-8">
            Education
          </h3>

          <div className="space-y-4">
            {educationTimeline.map((item, idx) => (
              <div
                key={idx}
                className="bg-bg-card border border-border rounded-xl p-6 hover:border-border-hover transition-colors group"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 mb-2">
                  <span className="text-sm text-text-muted font-mono">
                    {item.period}
                  </span>
                  <span className="text-xs text-text-muted">
                    {item.institution}
                  </span>
                </div>
                <h4 className="text-base font-medium text-text-primary group-hover:text-accent transition-colors">
                  {item.degree}
                </h4>
                <p className="text-sm text-text-muted mt-2 leading-relaxed">
                  {item.details}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
