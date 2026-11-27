"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { Clock, Star } from "@/components/fx";
import { startScroll, stopScroll } from "@/components/motion";

const isActive = (pathname, path) => (path === "/" ? pathname === "/" : pathname.startsWith(path));

const NavigationBar = ({ navLinks = [] }) => {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    open ? stopScroll() : startScroll();
    const esc = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [open]);

  return (
    <header className="sticky top-0 z-50 px-3 pt-3 md:px-5">
      <nav className="relative z-50 mx-auto flex max-w-6xl items-center justify-between gap-3 rounded-full border bg-background/70 py-2 pl-4 pr-2 backdrop-blur-xl">
        <Link href="/" className="group flex items-center gap-2" aria-label="Home">
          <Star className="h-5 w-5 text-signal transition-transform duration-700 group-hover:rotate-180" />
          <span className="text-[15px] font-semibold tracking-tight">
            taher <span className="serif text-[17px] text-muted-foreground">dodia</span>
          </span>
        </Link>

        <ul className="hidden items-center gap-6 md:flex lg:gap-8">
          {navLinks.map(({ path, name }) => {
            const active = isActive(pathname, path);
            return (
              <li key={path} className="relative">
                <Link
                  href={path}
                  aria-current={active ? "page" : undefined}
                  className={`ulink text-sm transition-colors ${active ? "text-foreground" : "text-foreground/55 hover:text-foreground"}`}
                >
                  {name}
                </Link>
                {active && <span className="absolute -bottom-2 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-grad" />}
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-1">
          <span className="label mr-2 hidden lg:inline">
            Surat · <Clock />
          </span>
          <button
            className="flex h-10 items-center rounded-full bg-foreground px-4 text-sm font-medium text-background md:hidden"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </nav>

      {/* Tap anywhere outside the menu to close it */}
      {open && <div aria-hidden className="fixed inset-0 z-30 bg-black/40 md:hidden" onClick={() => setOpen(false)} />}

      <div
        id="mobile-menu"
        className={`fixed inset-x-3 top-[4.5rem] z-40 rounded-3xl bg-grad px-5 py-4 text-[#0f0e0d] transition-[clip-path] duration-500 [transition-timing-function:cubic-bezier(0.76,0,0.24,1)] md:hidden ${
          open ? "[clip-path:inset(0_0_0%_0_round_24px)]" : "pointer-events-none [clip-path:inset(0_0_100%_0_round_24px)]"
        }`}
        // inert (not aria-hidden): hides AND unfocuses the closed menu, so a
        // still-focused link never ends up inside an aria-hidden region.
        inert={open ? undefined : ""}
      >
        <ul className="flex flex-col">
          {navLinks.map(({ path, name }, i) => (
            <li key={path} className="overflow-hidden border-b border-black/15 last:border-0">
              <Link
                href={path}
                className={`flex items-baseline justify-between py-2.5 transition-transform duration-500 ${open ? "translate-y-0" : "translate-y-full"}`}
                style={{ transitionDelay: open ? `${150 + i * 50}ms` : "0ms" }}
              >
                <span className={`text-3xl font-semibold tracking-tight ${isActive(pathname, path) ? "serif" : ""}`}>{name}</span>
                <span className="font-mono text-xs">0{i + 1}</span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-4 font-mono text-[10px] uppercase tracking-widest opacity-70">
          Surat · <Clock />
        </p>
      </div>
    </header>
  );
};

export default NavigationBar;
