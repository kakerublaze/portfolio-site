"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { Rss } from "lucide-react";
import { FaArrowRight, FaDiscord, FaGithub, FaInstagram, FaLinkedin } from "react-icons/fa6";
import { IoIosMail } from "react-icons/io";

import { Clock, CountUp, Reveal, ScrollWords, SectionTitle, Star } from "@/components/fx";
import ContactDialog from "@/components/layout/contact-dialog";
import { Button } from "@/components/ui/button";
import { safeUrl } from "@/lib/utils";

const GitHubStreak = dynamic(() => import("../Streaks"), { ssr: false });

const ICONS = { github: FaGithub, linkedin: FaLinkedin, instagram: FaInstagram, mail: IoIosMail, discord: FaDiscord };
const SHIPPED = ["Real-time chat", "Payments", "Live maps", "Offline mode", "NFC", "AI features", "In-app purchases", "SEO websites"];

const iconBtn =
  "flex h-11 w-11 items-center justify-center rounded-full text-foreground/50 transition hover:-translate-y-1 hover:text-signal";

const Hero = ({ aboutMe = {}, socials = {}, intros = [], stats = [] }) => {
  const [firstPara, ...rest] = (aboutMe.longDescription || "").split(/\n\s*\n/);
  const [first, last] = (aboutMe.title || "Taher Dodia").split(" ");

  return (
    <section className="flex flex-col">
      <div data-fade className="flex flex-wrap items-center justify-between gap-3 pt-4 md:pt-16">
        <span className="chip border-signal/40 text-signal">
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute h-full w-full animate-ping rounded-full bg-grad" />
            <span className="h-1.5 w-1.5 rounded-full bg-grad" />
          </span>
          Available for work
        </span>
        <span className="label hidden sm:inline">Portfolio — ©{new Date().getFullYear()}</span>
      </div>

      {/* giant name: drifts + fades as you scroll */}
      <div data-hero className="relative mt-5 md:mt-10">
        <Reveal
          lines={[
            first,
            <span key="l" className="flex items-center gap-[0.15em]">
              <span className="grad-text pr-[0.05em]">{last}</span>
              <Star className="spin-slow h-[0.6em] w-[0.6em] text-signal" />
            </span>,
          ]}
          className="text-[clamp(3.25rem,17vw,17rem)] font-semibold leading-[0.82] tracking-[-0.06em]"
        />
      </div>

      <div className="relative z-10 mt-8 grid gap-6 border-t pt-6 md:mt-14 md:pt-8 md:grid-cols-12 md:gap-10">
        <div data-fade data-delay="0.3" className="md:col-span-7">
          <p className="text-2xl leading-[1.15] tracking-tight sm:text-3xl lg:text-[2.75rem]">
            I turn ideas into apps people <span className="serif grad-text">actually keep</span>, from a
            1M-download consumer app to tools on steel-plant floors.
          </p>
        </div>

        <div data-fade data-delay="0.45" className="flex flex-col justify-between gap-7 md:col-span-5 lg:col-span-4 lg:col-start-9">
          <p className="text-base leading-relaxed text-muted-foreground">{aboutMe.shortDescription}</p>
          <div className="flex flex-wrap items-center gap-3">
            <span data-magnetic className="inline-block">
              <ContactDialog />
            </span>
            <span data-magnetic className="inline-block">
              <Link href="/projects">
                <Button size="lg" variant="outline">
                  See my work <FaArrowRight size={12} className="transition-transform group-hover/btn:translate-x-1" />
                </Button>
              </Link>
            </span>
          </div>
          <div className="-ml-2 flex flex-wrap items-center">
            {Object.entries(socials)
              .filter(([, url]) => safeUrl(url))
              .map(([platform, url]) => {
                const Icon = ICONS[platform.toLowerCase()] || FaGithub;
                return (
                  <a key={platform} href={safeUrl(url)} target="_blank" rel="noopener noreferrer" aria-label={platform} className={iconBtn}>
                    <Icon size={19} />
                  </a>
                );
              })}
            <Link href="/rss.xml" target="_blank" aria-label="RSS feed" className={iconBtn}>
              <Rss size={17} />
            </Link>
          </div>
        </div>
      </div>

      {/* bento */}
      <div data-stagger className="relative z-10 mt-12 grid auto-rows-[minmax(130px,auto)] grid-cols-2 gap-3 sm:auto-rows-[minmax(150px,auto)] sm:gap-4 md:mt-28 md:grid-cols-4">
        <div className="panel group col-span-2 row-span-2 min-h-[260px] !p-0 sm:min-h-[300px]">
          <div data-parallax="30" className="absolute inset-[-40px]">
            <img
              src="https://github.com/kakerublaze.png?size=600"
              alt="Taher Dodia"
              className="h-full w-full object-cover grayscale transition duration-700 group-hover:scale-105 group-hover:grayscale-0"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-5 md:p-6">
            <div>
              <p className="text-2xl font-semibold tracking-tight md:text-3xl">Taher Dodia</p>
              <p className="label mt-1">Surat, IN · <Clock /></p>
            </div>
            <Star className="spin-slow h-8 w-8 text-signal" />
          </div>
        </div>

        {stats.map((s, i) => (
          <div key={s.label} className={`panel flex flex-col justify-between p-4 sm:p-5 md:p-6 ${i === 2 ? "beam" : ""}`}>
            <span className="label">0{i + 1}</span>
            <div>
              <p className={`text-[2.1rem] font-semibold tracking-tighter sm:text-5xl lg:text-6xl ${i === 2 ? "grad-text" : ""}`}>
                <CountUp value={s.value} />
              </p>
              <p className="label mt-2 !text-[10px] sm:!text-[11px]">{s.label}</p>
            </div>
          </div>
        ))}

        <div className="panel col-span-2 flex flex-col justify-between gap-4 p-4 sm:gap-6 sm:p-5 md:p-6">
          <span className="label">Currently</span>
          <p className="text-lg leading-snug tracking-tight sm:text-2xl lg:text-3xl">
            Client apps at Nouvelle Dynamics by day, my own products by night. Also known as:{" "}
            <span data-rotate className="rotate serif">
              {intros.map((w) => (
                <span key={w} className="grad-text whitespace-nowrap">{w}</span>
              ))}
            </span>
          </p>
        </div>

        <div className="panel col-span-2 flex flex-col justify-between gap-4 p-4 sm:gap-6 sm:p-5 md:p-6">
          <span className="label">Things I&apos;ve shipped</span>
          <div className="flex flex-wrap gap-2">
            {SHIPPED.map((c) => (
              <span
                key={c}
                className="rounded-full border border-foreground/15 px-3 py-1.5 font-mono text-xs transition-colors hover:border-transparent hover:bg-grad hover:text-[#0f0e0d] sm:px-4 sm:py-2 sm:text-sm"
              >
                {c}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* about */}
      <div className="mt-20 grid gap-6 md:mt-44 md:grid-cols-12 md:gap-10">
        <SectionTitle n="01" className="md:col-span-4">
          The <span className="serif grad-text">lore</span>
        </SectionTitle>
        <div className="md:col-span-8">
          <ScrollWords text={firstPara} className="text-xl leading-[1.3] tracking-tight sm:text-3xl lg:text-[2.6rem]" />
          <div data-stagger className="mt-8 grid gap-5 sm:grid-cols-2 md:mt-10">
            {rest.map((p, i) => (
              <p key={i} className="leading-relaxed text-muted-foreground">{p}</p>
            ))}
          </div>
        </div>
      </div>

      <div data-fade className="mt-14 md:mt-20">
        <GitHubStreak />
      </div>
    </section>
  );
};

export default Hero;
