"use client";

import { motion } from "framer-motion";
import { GitPullRequest, Award, Shield, Cpu } from "lucide-react";
import { GithubIcon } from "@/components/ui/Icons";

export default function Contributions() {
  const gitMetrics = [
    { label: "Pull Requests", value: "15+" },
    { label: "Commits Shipped", value: "280+" },
    { label: "OSS Repositories", value: "08" },
    { label: "Target Org", value: "TensorFlow" },
  ];

  return (
    <section
      id="contributions"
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
            Open Source
          </h2>
        </motion.div>

        <div className="space-y-5">
          {/* TensorFlow highlight */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.4 }}
            className="bg-bg-card border border-border rounded-xl p-6 md:p-8 hover:border-border-hover transition-colors"
          >
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="space-y-3 max-w-2xl">
                <div className="flex items-center gap-2 text-text-muted text-sm">
                  <GithubIcon size={16} className="text-accent" />
                  <span className="font-mono">tensorflow / tensorflow</span>
                </div>
                <h3 className="text-xl font-semibold text-text-primary">
                  Contributing to TensorFlow Lite&apos;s C API
                </h3>
                <p className="text-sm text-text-muted leading-relaxed">
                  Diagnosed and patched memory error in{" "}
                  <code className="text-accent font-mono bg-bg-secondary border border-border px-1.5 py-0.5 rounded text-xs">
                    tf.raw_ops.ResourceSparseApplyAdagradV2
                  </code>
                  . Focused on C++ API stability, logging structures, and TF
                  Lite runtime.
                </p>
                <div className="flex flex-wrap gap-2 pt-1">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border border-border bg-bg-secondary text-text-muted text-xs">
                    <Shield size={12} className="text-accent" />
                    PR Merged
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border border-border bg-bg-secondary text-text-muted text-xs">
                    <Cpu size={12} className="text-accent" />
                    TensorFlow Core
                  </span>
                </div>
              </div>

              <a
                href="https://github.com/tensorflow/tensorflow"
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 inline-flex items-center gap-2 bg-accent text-white text-sm font-medium px-5 py-2.5 rounded-lg hover:bg-accent-hover transition-colors"
              >
                View Source
                <GitPullRequest size={14} />
              </a>
            </div>
          </motion.div>

          {/* Git metrics */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.4, delay: 0.05 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-4"
          >
            {gitMetrics.map((metric, idx) => (
              <div
                key={idx}
                className="bg-bg-card border border-border rounded-xl p-5 text-center hover:border-border-hover transition-colors"
              >
                <span className="text-2xl font-semibold text-text-primary block">
                  {metric.value}
                </span>
                <span className="text-xs text-text-muted mt-1 block">
                  {metric.label}
                </span>
              </div>
            ))}
          </motion.div>

          {/* GSSoC */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="bg-bg-card border border-border rounded-xl p-6 flex items-start gap-4 hover:border-border-hover transition-colors"
          >
            <div className="p-2.5 bg-bg-secondary border border-border rounded-lg text-accent shrink-0">
              <Award size={18} />
            </div>
            <div>
              <span className="text-xs font-medium text-accent block">
                Ambassadorship
              </span>
              <h4 className="text-base font-medium text-text-primary mt-1">
                GSSoC Ambassador · GirlScript Summer of Code 2025
              </h4>
              <p className="text-sm text-text-muted mt-2 leading-relaxed">
                Driving open source culture, organizing events, and mentoring
                students at GLA University campus.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
