"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ctaLink, type NavLink } from "@/data/navigation";
import { cn } from "@/lib/utils";
import Logo from "@/components/ui/Logo";
import Button from "@/components/ui/button";
import Magnetic from "@/components/animations/magnetic";
import { getLenis } from "@/lib/lenis";

export default function Navbar({ links }: { links: NavLink[] }) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  // Menu dianggap terbuka hanya selama path-nya sama; pindah halaman = otomatis tertutup
  const [menuPath, setMenuPath] = useState<string | null>(null);
  const open = menuPath === pathname;

  const toggle = () => setMenuPath(open ? null : pathname);
  const close = () => setMenuPath(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    const raf = requestAnimationFrame(onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuPath(null);
    };
    window.addEventListener("keydown", onKey);
    document.documentElement.style.overflow = "hidden";
    getLenis()?.stop();
    return () => {
      window.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
      getLenis()?.start();
    };
  }, [open]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50">
        <div
          aria-hidden="true"
          className={cn(
            "absolute inset-0 -z-10 border-b transition-opacity duration-300",
            scrolled && !open
              ? "border-line bg-charcoal/70 opacity-100 backdrop-blur-md"
              : "border-transparent opacity-0",
          )}
        />
        <div className="container-acm flex h-20 items-center justify-between">
          <Logo />

          <nav aria-label="Navigasi utama" className="hidden items-center gap-8 lg:flex">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive(link.href) ? "page" : undefined}
                className={cn(
                  "font-heading text-sm uppercase tracking-wide transition-colors hover:text-lime",
                  isActive(link.href) ? "text-lime" : "text-offwhite",
                )}
              >
                {link.label}
              </Link>
            ))}
            <Magnetic>
              <Button href={ctaLink.href} size="sm">
                {ctaLink.label}
              </Button>
            </Magnetic>
          </nav>

          <button
            type="button"
            onClick={toggle}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="flex items-center gap-3 font-heading text-sm uppercase tracking-wide lg:hidden"
          >
            <span>{open ? "Close" : "Menu"}</span>
            <span aria-hidden="true" className="relative block h-3 w-6">
              <span
                className={cn(
                  "absolute left-0 h-0.5 w-full bg-offwhite transition-all duration-300",
                  open ? "top-1/2 -translate-y-1/2 rotate-45" : "top-0",
                )}
              />
              <span
                className={cn(
                  "absolute left-0 h-0.5 w-full bg-offwhite transition-all duration-300",
                  open ? "top-1/2 -translate-y-1/2 -rotate-45" : "bottom-0",
                )}
              />
            </span>
          </button>
        </div>
      </header>

      <div
        id="mobile-menu"
        inert={!open}
        className={cn(
          "fixed inset-0 z-40 flex flex-col justify-between bg-charcoal px-[var(--gutter)] pb-10 pt-28 transition-all duration-500 lg:hidden",
          open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-4 opacity-0",
        )}
      >
        <nav aria-label="Navigasi mobile">
          <ul className="space-y-2">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={close}
                  aria-current={isActive(link.href) ? "page" : undefined}
                  className={cn(
                    "block font-heading text-5xl font-bold uppercase tracking-tight transition-colors hover:text-lime",
                    isActive(link.href) ? "text-lime" : "text-offwhite",
                  )}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <Button href={ctaLink.href} onClick={close} className="self-start">
          {ctaLink.label}
        </Button>
      </div>
    </>
  );
}