import React from "react";

export default function Footer() {
  return (
    <footer className="border-t border-border bg-bg-primary py-8">
      <div className="max-w-5xl mx-auto px-6 flex flex-col sm:flex-row justify-between items-center gap-4">
        <span className="text-sm text-text-muted">
          © 2026 Shivika Jain
        </span>
        <div className="flex items-center gap-6 text-sm text-text-muted">
          <a
            href="https://github.com/SHIVIKA330"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-text-primary transition-colors"
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/shivikajain330/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-text-primary transition-colors"
          >
            LinkedIn
          </a>
          <a
            href="mailto:shivikaj47@gmail.com"
            className="hover:text-text-primary transition-colors"
          >
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}
