import React from "react";
import { ArrowUpRight } from "lucide-react";

export function Footer() {
  const socialLinks = [
    { label: "GitHub", href: "https://github.com/anderasinggih" },
    { label: "Behance", href: "https://behance.net/anderasinggih" },
    { label: "Instagram", href: "https://instagram.com/anderasinggih" },
    { label: "Email", href: "mailto:anderasinggih@gmail.com" },
  ];

  return (
    <footer className="mt-20 pt-10 border-t border-white/[0.06] flex flex-col gap-6 font-sans">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-6 text-xs text-white/45">
          {socialLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 transition-colors hover:text-white"
            >
              <span>{link.label}</span>
              <ArrowUpRight className="h-3 w-3 text-white/30" />
            </a>
          ))}
        </div>

        <div className="tracking-widest uppercase text-[10px] text-white/35">
          UNDER VERACIOUS COMMUNITY
        </div>
      </div>

      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-white/40 pt-4 border-t border-white/[0.03]">
        <div>
          © 2026 ANDERAS SINGGIH. ALL RIGHTS RESERVED.
        </div>
        <div className="text-[11px] text-white/30">
          Independent Software Engineering & Systems Architecture
        </div>
      </div>
    </footer>
  );
}
