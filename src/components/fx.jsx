"use client";

// Markup helpers. Animation lives in motion.jsx and keys off these data-attributes.
import { useEffect, useState } from "react";

/* Masked line slide-up */
export function Reveal({ lines, className = "", as: Tag = "h1" }) {
  return (
    <Tag className={className} data-lines>
      {lines.map((line, i) => (
        <span key={i} className="block overflow-hidden pb-[0.08em]">
          <span className="block" data-line>
            {line}
          </span>
        </span>
      ))}
    </Tag>
  );
}

/* Words light up as the paragraph scrolls through */
export function ScrollWords({ text = "", className = "" }) {
  return (
    <p className={className} data-words>
      {text.split(" ").map((w, i) => (
        <span key={i} className="w">
          {w}{" "}
        </span>
      ))}
    </p>
  );
}

/* "880+" renders final value server-side; motion.jsx counts it up on scroll */
export function CountUp({ value }) {
  const [, num, rest = value] = String(value).match(/^(\d+)(.*)$/) || [];
  if (!num) return <span>{value}</span>;
  return (
    <span>
      <span data-count={num}>{num}</span>
      {rest}
    </span>
  );
}

/* Live Surat time */
export function Clock() {
  const [t, setT] = useState("");
  useEffect(() => {
    const fmt = () =>
      setT(new Date().toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Asia/Kolkata" }));
    fmt();
    const id = setInterval(fmt, 15000);
    return () => clearInterval(id);
  }, []);
  return <span suppressHydrationWarning>{t || "--:--"} IST</span>;
}

export const Star = ({ className = "" }) => (
  <svg viewBox="0 0 24 24" aria-hidden className={className} fill="currentColor">
    <path d="M12 0c.6 6.4 5.6 11.4 12 12-6.4.6-11.4 5.6-12 12-.6-6.4-5.6-11.4-12-12C6.4 11.4 11.4 6.4 12 0Z" />
  </svg>
);

export const SectionTitle = ({ n, children, className = "" }) => (
  <div className={`flex items-baseline gap-3 md:gap-4 ${className}`}>
    <span className="label">({n})</span>
    <h2 className="text-3xl leading-none sm:text-5xl md:text-6xl">{children}</h2>
  </div>
);
