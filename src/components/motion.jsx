"use client";

// One motion engine for the whole site.
// Components only carry data-attributes; this wires them to GSAP + ScrollTrigger,
// drives Lenis smooth scroll, and mounts the Vanta 3D background.
// Server HTML is fully visible: GSAP hides things only right before animating them.
import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

gsap.registerPlugin(ScrollTrigger);

const EASE = "expo.out";
let lenis = null;
export const stopScroll = () => lenis?.stop();
export const startScroll = () => lenis?.start();

const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const all = (sel) => gsap.utils.toArray(sel);
const onEnter = (trigger, start = "top 88%") => ({ trigger, start, once: true });
// Entrance tweens hand the element back to plain CSS when done (no leftover inline transforms).
const DONE = { clearProps: "transform,opacity,visibility" };

function animatePage() {
  const cleanups = [];

  // Horizontal gallery. CSS sticky does the pinning (can't overlap neighbours);
  // JS only sets the section's extra height and scrubs the track sideways.
  all("[data-hscroll]").forEach((sec) => {
    const track = sec.querySelector("[data-track]");
    const bar = sec.querySelector("[data-bar]");
    const dist = () => Math.max(0, track.scrollWidth - window.innerWidth);
    const setHeight = () => sec.style.setProperty("--hdist", `${dist()}px`);
    setHeight();
    const tl = gsap.timeline({
      scrollTrigger: { trigger: sec, start: "top top", end: "bottom bottom", scrub: 0.6, invalidateOnRefresh: true, onRefreshInit: setHeight },
    });
    tl.to(track, { x: () => -dist(), ease: "none" }, 0);
    if (bar) tl.fromTo(bar, { scaleX: 0 }, { scaleX: 1, ease: "none" }, 0);
  });

  all("[data-lines]").forEach((el) =>
    gsap.from(el.querySelectorAll("[data-line]"), { ...DONE, yPercent: 115, duration: 1.2, ease: EASE, stagger: 0.09, scrollTrigger: onEnter(el, "top 92%") }),
  );
  all("[data-fade]").forEach((el) =>
    gsap.from(el, { ...DONE, y: 28, autoAlpha: 0, duration: 1, ease: EASE, delay: Number(el.dataset.delay) || 0, scrollTrigger: onEnter(el) }),
  );
  all("[data-stagger]").forEach((el) =>
    gsap.from(el.children, { ...DONE, y: 24, autoAlpha: 0, scale: 0.98, duration: 0.9, ease: EASE, stagger: 0.08, scrollTrigger: onEnter(el) }),
  );
  all("[data-pop]").forEach((el) =>
    gsap.from(el, { ...DONE, scale: 0, duration: 0.6, ease: "back.out(2)", scrollTrigger: onEnter(el, "top 75%") }),
  );
  all("[data-parallax]").forEach((el) => {
    const o = Number(el.dataset.parallax) || 60;
    gsap.fromTo(el, { y: o }, { y: -o, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } });
  });
  all("[data-hero]").forEach((el) =>
    gsap.to(el, { y: 180, autoAlpha: 0.15, ease: "none", scrollTrigger: { start: 0, end: 700, scrub: true } }),
  );
  all("[data-words]").forEach((el) =>
    gsap.fromTo(el.querySelectorAll(".w"), { opacity: 0.15 }, { opacity: 1, stagger: 0.1, ease: "none", scrollTrigger: { trigger: el, start: "top 85%", end: "bottom 55%", scrub: true } }),
  );
  all("[data-count]").forEach((el) => {
    const n = { v: 0 };
    el.textContent = "0";
    gsap.to(n, { v: Number(el.dataset.count), duration: 2, ease: EASE, scrollTrigger: onEnter(el, "top 95%"), onUpdate: () => (el.textContent = Math.round(n.v)) });
  });
  all("[data-beam]").forEach((el) =>
    gsap.fromTo(el, { scaleY: 0 }, { scaleY: 1, ease: "none", scrollTrigger: { trigger: el.parentElement, start: "top 60%", end: "bottom 60%", scrub: 0.5 } }),
  );
  all("[data-progress]").forEach((el) =>
    gsap.fromTo(el, { scaleX: 0 }, { scaleX: 1, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: 0.3 } }),
  );

  // Cycling words: children stack in one grid cell, one visible at a time
  all("[data-rotate]").forEach((el) => {
    const items = [...el.children];
    if (items.length < 2) return;
    gsap.set(items, { yPercent: 110, autoAlpha: 1 });
    gsap.set(items[0], { yPercent: 0 });
    const tl = gsap.timeline({ repeat: -1 });
    items.forEach((it, i) => {
      tl.to(it, { yPercent: -110, duration: 0.7, ease: "expo.inOut" }, "+=1.8").fromTo(
        items[(i + 1) % items.length],
        { yPercent: 110 },
        { yPercent: 0, duration: 0.7, ease: "expo.inOut" },
        "<",
      );
    });
  });

  // Magnetic buttons
  if (window.matchMedia("(pointer: fine)").matches) {
    all("[data-magnetic]").forEach((el) => {
      const xTo = gsap.quickTo(el, "x", { duration: 0.8, ease: "elastic.out(1, 0.4)" });
      const yTo = gsap.quickTo(el, "y", { duration: 0.8, ease: "elastic.out(1, 0.4)" });
      const move = (e) => {
        const r = el.getBoundingClientRect();
        xTo((e.clientX - r.left - r.width / 2) * 0.35);
        yTo((e.clientY - r.top - r.height / 2) * 0.35);
      };
      const leave = () => (xTo(0), yTo(0));
      el.addEventListener("pointermove", move);
      el.addEventListener("pointerleave", leave);
      cleanups.push(() => (el.removeEventListener("pointermove", move), el.removeEventListener("pointerleave", leave)));
    });
  }

  ScrollTrigger.sort();
  return () => cleanups.forEach((fn) => fn());
}

export default function Motion() {
  const pathname = usePathname();
  const vantaRef = useRef(null);
  const cursorRef = useRef(null);

  // Once: smooth scroll, 3D background, cursor, card spotlight
  useEffect(() => {
    const cleanups = [];

    // Card spotlight (CSS reads --mx/--my); harmless with reduced motion
    const spot = (e) => {
      const el = e.target.closest?.(".panel");
      if (!el) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${e.clientX - r.left}px`);
      el.style.setProperty("--my", `${e.clientY - r.top}px`);
    };
    window.addEventListener("pointermove", spot, { passive: true });
    cleanups.push(() => window.removeEventListener("pointermove", spot));

    if (reducedMotion()) return () => cleanups.forEach((fn) => fn());

    lenis = new Lenis({ lerp: 0.1 });
    lenis.on("scroll", ScrollTrigger.update);
    const raf = (t) => lenis?.raf(t * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);
    cleanups.push(() => {
      gsap.ticker.remove(raf);
      lenis?.destroy();
      lenis = null;
    });

    // Vanta NET: interactive 3D mesh. Lazy-loaded so three.js never blocks first paint.
    let vanta;
    let cancelled = false;
    Promise.all([import("three"), import("vanta/dist/vanta.net.min")]).then(([THREE, mod]) => {
      if (cancelled || !vantaRef.current) return;
      const NET = typeof mod.default === "function" ? mod.default : mod.default?.default;
      vanta = NET({
        el: vantaRef.current,
        THREE,
        mouseControls: true,
        touchControls: true,
        gyroControls: false,
        scale: 1,
        scaleMobile: 1,
        color: 0xff6a2b,
        backgroundColor: 0x0e0d0c,
        points: window.innerWidth < 768 ? 6 : 10,
        maxDistance: 21,
        spacing: 18,
        showDots: true,
      });
      gsap.fromTo(vantaRef.current, { autoAlpha: 0 }, { autoAlpha: 0.6, duration: 2 });
    });
    cleanups.push(() => {
      cancelled = true;
      vanta?.destroy();
    });

    // Cursor dot that swells over links/buttons (mouse only)
    if (window.matchMedia("(pointer: fine)").matches && cursorRef.current) {
      const c = cursorRef.current;
      document.documentElement.classList.add("has-cursor");
      gsap.set(c, { xPercent: -50, yPercent: -50, autoAlpha: 1 });
      const xTo = gsap.quickTo(c, "x", { duration: 0.35, ease: "power3" });
      const yTo = gsap.quickTo(c, "y", { duration: 0.35, ease: "power3" });
      let hovering = false;
      const move = (e) => {
        xTo(e.clientX);
        yTo(e.clientY);
        const h = !!e.target.closest?.("a,button,[data-cursor]");
        if (h !== hovering) gsap.to(c, { scale: (hovering = h) ? 5 : 1, duration: 0.3, ease: "power3" });
      };
      window.addEventListener("pointermove", move, { passive: true });
      cleanups.push(() => {
        window.removeEventListener("pointermove", move);
        document.documentElement.classList.remove("has-cursor");
      });
    }

    return () => cleanups.forEach((fn) => fn());
  }, []);

  // Per page: rebuild scroll animations after each navigation
  useEffect(() => {
    if (reducedMotion()) return;
    lenis?.scrollTo(0, { immediate: true });
    const ctx = gsap.context(animatePage);
    // Re-measure whenever page height changes (fonts, images, the GitHub card
    // swapping its loader for the calendar). Stale positions make the pin
    // start early and overlap the section above it.
    let t;
    const refresh = () => {
      clearTimeout(t);
      t = setTimeout(() => ScrollTrigger.refresh(), 150);
    };
    const ro = new ResizeObserver(refresh);
    ro.observe(document.body);
    window.addEventListener("load", refresh);
    return () => {
      clearTimeout(t);
      ro.disconnect();
      window.removeEventListener("load", refresh);
      ctx.revert();
    };
  }, [pathname]);

  return (
    <>
      <div ref={vantaRef} aria-hidden className="pointer-events-none fixed inset-0 -z-20 opacity-0 [&_canvas]:!pointer-events-none" />
      <div data-progress className="fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-grad" style={{ transform: "scaleX(0)" }} />
      <div ref={cursorRef} aria-hidden className="pointer-events-none fixed left-0 top-0 z-[80] h-3 w-3 rounded-full bg-[#EDE7DC] opacity-0 mix-blend-difference" />
    </>
  );
}
