import React from "react";
import { Link, usePage } from "@inertiajs/react";
import { cn } from "@/lib/utils";

interface NavItem {
  label: string;
  href: string;
  active?: boolean;
}

interface MinimalNavbarProps {
  className?: string;
}

export function MinimalNavbar({ className }: MinimalNavbarProps) {
  const { url } = usePage();

  const navItems: NavItem[] = [
    { label: "Overview", href: "/", active: url === "/" },
    { label: "Projects", href: "/projects", active: url.startsWith("/projects") },
    { label: "About", href: "/about", active: url.startsWith("/about") },
    { label: "Contact", href: "/contact", active: url.startsWith("/contact") },
  ];

  return (
    <header className={cn("relative z-40 w-full bg-transparent py-6 px-6", className)}>
      <div className="mx-auto flex max-w-5xl items-center justify-between">
        
        {/* Left: Monogram with Pinyon Script touch */}
        <Link href="/" className="group flex items-baseline gap-2 outline-none">
          <span className="font-sans text-sm font-bold tracking-tight text-white group-hover:text-white/80 transition-colors">
            AS
          </span>
          <span className="font-script text-2xl text-white/85 tracking-normal lowercase group-hover:text-white transition-colors">
            anderas
          </span>
          <span className="hidden sm:inline-block font-mono text-[10px] text-white/35 tracking-widest uppercase ml-1">
            [ 2026 ]
          </span>
        </Link>

        {/* Center / Right: Pure text navigation links (tanpa background) */}
        <nav className="flex items-center gap-6 sm:gap-8 font-sans text-xs uppercase tracking-wider">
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

        {/* Right Quick Status Indicator */}
        <div className="hidden md:flex items-center gap-2 font-mono text-[11px] text-white/45">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
          <span>AVAILABLE</span>
        </div>

      </div>
    </header>
  );
}
