import React, { useState } from "react";
import { Link, usePage } from "@inertiajs/react";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { ScrambleText } from "./scramble-text";

import { useSiteConfig } from "@/data/siteConfig";

interface NavItem {
  label: string;
  href: string;
  active?: boolean;
}

interface MinimalNavbarProps {
  className?: string;
}

export function MinimalNavbar({ className }: MinimalNavbarProps) {
  const { url, props } = usePage<any>();
  const { config } = useSiteConfig();
  const [mobileOpen, setMobileOpen] = useState(false);
  const isOwner = Boolean(props?.auth?.user);

  const nameParts = (config.identity.fullName || '').trim().split(/\s+/);
  const initials = nameParts.length > 0 && nameParts[0]
    ? nameParts.map((p) => p[0]).join('').slice(0, 2).toUpperCase()
    : '';
  const brandName = nameParts[0] ? nameParts[0].toLowerCase() : '';

  const navItems: NavItem[] = [
    { label: "Overview", href: "/", active: url === "/" },
    { label: "Projects", href: "/projects", active: url.startsWith("/projects") },
    { label: "Stream", href: "/stream", active: url.startsWith("/stream") },
    { label: "About", href: "/about", active: url.startsWith("/about") },
    { label: "Contact", href: "/contact", active: url.startsWith("/contact") },
    ...(isOwner ? [{ label: "Studio", href: "/owner/settings", active: url.startsWith("/owner") }] : []),
  ];

  return (
    <header className={cn("relative z-40 w-full bg-transparent pb-6 safe-top-nav", className)}>
      <div className="mx-auto flex max-w-7xl items-center justify-between px-3.5 sm:px-8 lg:px-12">
        <Link href="/" className="group flex items-baseline gap-2 outline-none">
          {initials && (
            <span className="font-sans text-sm font-bold tracking-tight text-white group-hover:text-white/80 transition-colors">
              <ScrambleText text={initials} revealDuration={700} trigger="hover" />
            </span>
          )}
          {brandName && (
            <span className="font-script text-2xl text-white/85 tracking-normal lowercase group-hover:text-white transition-colors">
              {brandName}
            </span>
          )}
          <span className="hidden sm:inline-block font-sans text-xs text-white/35 ml-1">
            {new Date().getFullYear()}
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-8 font-sans text-xs">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "transition-colors duration-200 outline-none",
                item.active
                  ? "text-white font-medium underline underline-offset-8 decoration-white/40"
                  : "text-white/55 hover:text-white"
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle navigation menu"
          className="md:hidden flex size-9 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.03] text-white/80 transition-colors hover:text-white hover:border-white/20 cursor-pointer"
        >
          {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="md:hidden fixed inset-x-0 safe-mobile-menu-top z-50 border-b border-white/[0.08] bg-black/95 backdrop-blur-xl px-4 sm:px-8 py-8 shadow-2xl animate-in fade-in slide-in-from-top-2 duration-200">
          <nav className="flex flex-col space-y-5 font-sans text-sm">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={cn(
                  "py-2 transition-colors duration-200 outline-none",
                  item.active
                    ? "text-white font-medium pl-2 border-l-2 border-white"
                    : "text-white/60 hover:text-white pl-2"
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
