"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { FaApple, FaArrowRight, FaArrowUpRightFromSquare, FaGooglePlay } from "react-icons/fa6";

import { safeUrl } from "@/lib/utils";
import { SectionTitle } from "@/components/fx";

const STATUS = {
  active: { label: "Live", dot: "bg-emerald-400" },
  unreleased: { label: "In the works", dot: "bg-lilac" },
  discontinued: { label: "Retired", dot: "bg-muted-foreground" },
};
const GRADS = {
  Healthcare: "hsl(var(--pink)), hsl(var(--lilac))",
  Enterprise: "hsl(var(--signal)), #ffb547",
  Consumer: "hsl(var(--lilac)), #5b8cff",
  Freelance: "hsl(var(--signal)), hsl(var(--pink))",
  Web: "#3ddc97, hsl(var(--lilac))",
};
const pad = (n) => String(n + 1).padStart(2, "0");
const hrefOf = (p) => safeUrl(p.link) || safeUrl(p.playstore) || safeUrl(p.appstore) || "/projects";

const Phone = ({ src, className = "" }) => (
  <div className={`aspect-[9/19] overflow-hidden rounded-[1.1rem] border-[4px] border-[#0f0e0d] bg-[#0f0e0d] shadow-[0_30px_60px_-15px_rgba(0,0,0,0.6)] ${className}`}>
    <img src={src} alt="" loading="lazy" className="h-full w-full rounded-[0.8rem] object-cover object-top" />
  </div>
);

/* Website screenshot in a browser frame, real store screenshots in phones, or a generated mockup */
export function Cover({ title, image, icon, screens = [], group, stat, className = "" }) {
  const grad = GRADS[group] || GRADS.Freelance;
  const bg = { background: `radial-gradient(120% 120% at 0% 0%, ${grad.split(", ")[0]} 0%, transparent 55%), linear-gradient(135deg, ${grad})` };

  if (image) {
    return (
      <div className={`relative overflow-hidden rounded-xl border bg-card ${className}`}>
        <div className="flex h-6 items-center gap-1.5 border-b bg-background/80 px-3">
          {[0, 1, 2].map((i) => (
            <span key={i} className="h-2 w-2 rounded-full bg-foreground/20" />
          ))}
        </div>
        <img src={image} alt={`${title} website`} loading="lazy" className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105" />
      </div>
    );
  }

  if (screens.length) {
    const [a, b = a, c = a] = screens;
    return (
      <div className={`relative overflow-hidden rounded-xl ${className}`} style={bg}>
        <div className="absolute inset-x-0 top-[10%] flex justify-center">
          <Phone src={b} className="w-[24%] translate-x-[18%] translate-y-[14%] -rotate-12 transition-transform duration-700 group-hover:translate-x-[8%] group-hover:-rotate-[16deg]" />
          <Phone src={a} className="relative z-10 w-[28%] transition-transform duration-700 group-hover:-translate-y-3" />
          <Phone src={c} className="w-[24%] -translate-x-[18%] translate-y-[14%] rotate-12 transition-transform duration-700 group-hover:-translate-x-[8%] group-hover:rotate-[16deg]" />
        </div>
        {icon && <img src={icon} alt={`${title} icon`} loading="lazy" className="absolute bottom-3 left-3 z-20 h-10 w-10 rounded-xl border border-white/20 shadow-lg md:h-11 md:w-11" />}
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden rounded-xl ${className}`} style={bg}>
      <span className="absolute -bottom-6 -left-2 select-none text-[9rem] font-semibold leading-none tracking-tighter text-black/15 md:text-[11rem]">{title[0]}</span>
      <div className="absolute left-1/2 top-[14%] w-[34%] -translate-x-1/2 -rotate-[8deg] transition-transform duration-700 group-hover:-translate-y-3 group-hover:-rotate-[3deg]">
        <div className="aspect-[9/19] rounded-[1.4rem] border-[5px] border-[#0f0e0d] bg-[#0f0e0d] p-2 shadow-[0_30px_60px_-15px_rgba(0,0,0,0.6)]">
          <div className="mx-auto mb-3 h-1.5 w-8 rounded-full bg-white/15" />
          <div className="mb-2 flex h-8 w-8 items-center justify-center rounded-lg text-sm font-bold text-black" style={{ background: `linear-gradient(135deg, ${grad})` }}>
            {title[0]}
          </div>
          <p className="truncate text-[9px] font-semibold text-white/90">{title}</p>
          <div className="mt-2 space-y-1.5">
            <div className="h-1.5 w-full rounded bg-white/10" />
            <div className="h-1.5 w-3/4 rounded bg-white/10" />
            <div className="h-10 w-full rounded-md bg-white/5" />
            <div className="h-1.5 w-2/3 rounded bg-white/10" />
          </div>
          {stat && <p className="mt-2 truncate rounded-full bg-white/10 px-1.5 py-0.5 text-center font-mono text-[7px] text-white/80">{stat}</p>}
        </div>
      </div>
    </div>
  );
}

const LinkBtn = ({ href, label, children }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    aria-label={label}
    title={label}
    className="flex h-10 w-10 items-center justify-center rounded-full border transition hover:-translate-y-0.5 hover:border-transparent hover:bg-grad hover:text-[#0f0e0d]"
  >
    {children}
  </a>
);

const ProjectCard = (p) => {
  const { category, title, description, techstacks = [], status, stat, index = 0 } = p;
  const s = STATUS[status] || STATUS.active;
  const play = safeUrl(p.playstore);
  const ios = safeUrl(p.appstore);
  const web = safeUrl(p.link);
  return (
    <article className="panel group flex flex-col p-3 hover:[translate:0_-4px]">
      <div className="relative">
        <Cover {...p} className="aspect-[16/10]" />
        <span className="absolute left-3 top-3 font-mono text-[11px] text-black/60 mix-blend-multiply">{pad(index)}</span>
        <span className="chip absolute right-3 top-3 border-foreground/15 bg-background/70 text-foreground/80">
          <span className={`h-1.5 w-1.5 rounded-full ${s.dot}`} />
          {s.label}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-3 pt-5 sm:p-4 sm:pt-5">
        <p className="label">{category}</p>
        <h3 className="mt-2 text-2xl leading-none sm:text-3xl">{title}</h3>
        {stat && <p className="serif mt-2 text-xl"><span className="grad-text">{stat}</span></p>}
        <p className="mt-4 flex-1 text-sm leading-relaxed text-foreground/70">{description}</p>
        <div className="mt-5 flex flex-wrap gap-1.5">
          {techstacks.map((t) => (
            <span key={t} className="tag">{t}</span>
          ))}
        </div>
        {(play || ios || web) && (
          <div className="mt-5 flex items-center justify-end gap-2 border-t pt-4">
            {play && <LinkBtn href={play} label={`${title} on Google Play`}><FaGooglePlay size={14} /></LinkBtn>}
            {ios && <LinkBtn href={ios} label={`${title} on the App Store`}><FaApple size={16} /></LinkBtn>}
            {web && <LinkBtn href={web} label={`Visit ${title}`}><FaArrowUpRightFromSquare size={12} /></LinkBtn>}
          </div>
        )}
      </div>
    </article>
  );
};

export function ProjectGrid({ projects, groups }) {
  const [active, setActive] = useState("All");
  const grid = useRef(null);
  const shown = active === "All" ? projects : projects.filter((p) => p.group === active);
  const count = (g) => (g === "All" ? projects.length : projects.filter((p) => p.group === g).length);

  // Re-stagger cards whenever the filter changes
  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      gsap.from(grid.current.children, { y: 40, autoAlpha: 0, duration: 0.7, ease: "expo.out", stagger: 0.05, clearProps: "transform,opacity,visibility" });
    },
    { dependencies: [active], scope: grid },
  );

  return (
    <>
      <div className="sticky top-[4.5rem] z-30 -mx-4 mb-8 flex gap-2 overflow-x-auto px-4 py-2 [scrollbar-width:none] md:mb-10">
        {groups.filter((g) => count(g) > 0).map((g) => (
          <button
            key={g}
            onClick={() => setActive(g)}
            aria-pressed={active === g}
            className={`shrink-0 rounded-full border px-4 py-2 text-sm transition-colors ${
              active === g ? "border-transparent bg-grad text-[#0f0e0d]" : "bg-background/80 text-foreground/70 hover:border-foreground/40 hover:text-foreground"
            }`}
          >
            {g} <sup className="font-mono text-[10px] opacity-60">{count(g)}</sup>
          </button>
        ))}
      </div>
      <div ref={grid} className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
        {shown.map((p, i) => (
          <ProjectCard key={p.id || p.title} {...p} index={i} />
        ))}
      </div>
    </>
  );
}

/* Home: heading on top, cards slide sideways as you scroll (pinned in motion.jsx).
   Reduced motion: no pin, plain horizontal swipe. */
export function FeaturedScroll({ projects, total }) {
  return (
    <section data-hscroll className="relative ml-[calc(50%-50vw)] h-[calc(100svh+var(--hdist,0px))] w-screen motion-reduce:h-auto">
      <div className="sticky top-0 flex h-[100svh] flex-col justify-center overflow-hidden py-10 motion-reduce:static motion-reduce:h-auto motion-reduce:overflow-x-auto">
      <div className="container mb-6 flex flex-wrap items-end justify-between gap-3 md:mb-10">
        <SectionTitle n="03">
          Worked <span className="serif grad-text">on</span>
        </SectionTitle>
        <Link href="/projects" className="ulink group inline-flex items-center gap-2 text-sm">
          All {total} projects <FaArrowRight size={11} className="transition-transform group-hover:translate-x-1" />
        </Link>
      </div>

      <div data-track className="flex w-max gap-3 px-5 sm:gap-4 md:gap-5 md:px-[max(2rem,calc((100vw-1200px)/2+2rem))]">
        {projects.map((p, i) => {
          const href = hrefOf(p);
          const ext = href.startsWith("http");
          return (
            <a
              key={p.id}
              href={href}
              target={ext ? "_blank" : undefined}
              rel={ext ? "noopener noreferrer" : undefined}
              className={`panel group flex w-[78vw] shrink-0 flex-col p-2.5 sm:w-[56vw] sm:p-3 md:w-[440px] lg:w-[500px] ${i === 0 ? "beam" : ""}`}
            >
              <Cover {...p} className="aspect-[16/10]" />
              <div className="flex items-end justify-between gap-3 p-2.5 pt-4 sm:p-4 sm:pt-5">
                <div className="min-w-0">
                  <p className="label truncate">{pad(i)} — {p.category}</p>
                  <h3 className="mt-1.5 text-xl leading-none sm:text-3xl lg:text-4xl">{p.title}</h3>
                  {p.stat && <p className="serif mt-1.5 text-base sm:text-xl"><span className="grad-text">{p.stat}</span></p>}
                </div>
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-all duration-500 group-hover:-rotate-45 group-hover:border-transparent group-hover:bg-grad group-hover:text-[#0f0e0d] sm:h-12 sm:w-12">
                  <FaArrowRight size={14} />
                </span>
              </div>
            </a>
          );
        })}
      </div>

      <div className="container mt-6 motion-reduce:hidden md:mt-10">
        <div className="h-px bg-foreground/10">
          <div data-bar className="h-full origin-left bg-grad" />
        </div>
      </div>
      </div>
    </section>
  );
}

export default ProjectCard;
