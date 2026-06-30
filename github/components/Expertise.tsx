"use client";

import { motion } from "framer-motion";

const skillsData = [
  {
    category: "Languages",
    skills: ["Java", "Python", "TypeScript", "C++", "JavaScript", "SQL"],
  },
  {
    category: "Frontend",
    skills: ["Next.js", "React", "Tailwind CSS", "Framer Motion", "HTML/CSS"],
  },
  {
    category: "Backend",
    skills: ["Node.js", "Express", "REST APIs", "Java Spring"],
  },
  {
    category: "AI / ML",
    skills: ["TensorFlow", "OpenCV", "Claude API", "NVIDIA API", "Llama 3.1"],
  },
  {
    category: "Databases",
    skills: ["Supabase", "PostgreSQL", "MongoDB", "Upstash Redis"],
  },
  {
    category: "DevOps & Tools",
    skills: ["Git", "GitHub", "Vercel", "Render", "Playwright", "Linux"],
  },
  {
    category: "Integrations",
    skills: ["Razorpay", "UPI", "WhatsApp API", "Open-Meteo", "Workday EIB"],
  },
];

export default function Expertise() {
  return (
    <section
      id="expertise"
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
            Skills
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {skillsData.map((group, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.4, delay: idx * 0.04 }}
              className="bg-bg-card border border-border rounded-xl p-5 hover:border-border-hover transition-colors"
            >
              <h3 className="text-sm font-medium text-accent mb-3">
                {group.category}
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="text-sm text-text-secondary bg-bg-secondary border border-border rounded-md px-2.5 py-1 hover:text-text-primary hover:border-accent/40 transition-colors cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
