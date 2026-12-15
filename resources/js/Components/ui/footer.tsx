import React from "react";
import { useSiteConfig } from "@/data/siteConfig";

export function Footer({ className = "" }: { className?: string }) {
  const { config } = useSiteConfig();

  const socialLinks: { label: string; href: string }[] = [];
  if (config.identity.socials?.github) socialLinks.push({ label: "GitHub", href: config.identity.socials.github });
  if (config.identity.socials?.behance) socialLinks.push({ label: "Behance", href: config.identity.socials.behance });
  if (config.identity.socials?.instagram) socialLinks.push({ label: "Instagram", href: config.identity.socials.instagram });
  if (config.identity.socials?.linkedin) socialLinks.push({ label: "LinkedIn", href: config.identity.socials.linkedin });
  if (config.identity.email) socialLinks.push({ label: "Email", href: `mailto:${config.identity.email}` });
  if (config.identity.phone) socialLinks.push({ label: "WhatsApp", href: `https://wa.me/${config.identity.phone.replace(/[^0-9]/g, '')}` });

  return (
    <footer data-nosnippet className={`mt-20 pt-10 border-t border-white/[0.06] flex flex-col gap-6 font-sans ${className}`}>
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-6 text-xs text-white/45">
          {socialLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center transition-colors hover:text-white"
            >
              <span>{link.label}</span>
            </a>
          ))}
        </div>

        {config.footer?.communityText && (
          <div className="text-xs text-white/35">
            {config.footer.communityText}
          </div>
        )}
      </div>

      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-white/40 pt-4 border-t border-white/[0.03]">
        <div>
          © {new Date().getFullYear()} {config.identity.fullName}{config.footer?.copyrightText ? `. ${config.footer.copyrightText}` : ''}
        </div>
        {config.identity.roleTitle && (
          <div className="text-[11px] text-white/30">
            {config.identity.roleTitle}
          </div>
        )}
      </div>
    </footer>
  );
}
