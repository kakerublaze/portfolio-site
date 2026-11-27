"use client";

import { useEffect, useState } from "react";
import { FaCodeBranch, FaGithub, FaLinkedin, FaRegStar } from "react-icons/fa6";
import { IoIosMail } from "react-icons/io";

import { Clock } from "@/components/fx";
import { safeUrl } from "@/lib/utils";

const REPO = "https://github.com/kakerublaze/portfolio-site";

const pill =
  "inline-flex min-h-11 items-center gap-2 rounded-full border border-foreground/15 px-4 text-sm transition-colors hover:border-transparent hover:bg-grad hover:text-[#0f0e0d] active:scale-95";

const Footer = ({ socials = {} }) => {
  const [repo, setRepo] = useState({ stars: 0, forks: 0 });

  useEffect(() => {
    fetch("https://api.github.com/repos/kakerublaze/portfolio-site")
      .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
      .then((d) => setRepo({ stars: d.stargazers_count, forks: d.forks_count }))
      .catch(() => {});
  }, []);

  const links = [
    { label: "Email", href: safeUrl(socials.mail) || "mailto:taherdodiya87@gmail.com", Icon: IoIosMail },
    { label: "LinkedIn", href: safeUrl(socials.linkedin) || "https://www.linkedin.com/in/taher-dodia", Icon: FaLinkedin },
    { label: "GitHub", href: safeUrl(socials.github) || "https://github.com/kakerublaze", Icon: FaGithub },
  ];

  return (
    <footer className="mt-20 overflow-hidden border-t pt-8 md:mt-32 md:pt-10">
      <div className="container flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
        <p className="label">
          Surat, IN · <Clock />
        </p>
        <nav aria-label="Contact and social" className="flex flex-wrap gap-2">
          {links.map(({ label, href, Icon }) => {
            const ext = href.startsWith("http");
            return (
              <a key={label} href={href} className={pill} target={ext ? "_blank" : undefined} rel={ext ? "noopener noreferrer" : undefined}>
                <Icon size={15} /> {label}
              </a>
            );
          })}
          <a href={`${REPO}/stargazers`} target="_blank" rel="noopener noreferrer" className={`${pill} text-muted-foreground`} aria-label={`${repo.stars} stars on GitHub`}>
            <FaRegStar size={13} /> {repo.stars}
          </a>
          <a href={`${REPO}/forks`} target="_blank" rel="noopener noreferrer" className={`${pill} text-muted-foreground`} aria-label={`${repo.forks} forks on GitHub`}>
            <FaCodeBranch size={12} /> {repo.forks}
          </a>
        </nav>
      </div>
      <p
        aria-hidden
        className="outline-text mt-10 select-none whitespace-nowrap text-center text-[18.5vw] font-semibold leading-[0.78] tracking-[-0.06em]"
      >
        Taher Dodia
      </p>
      <p className="container py-5 text-center font-mono text-[10px] text-muted-foreground md:py-6 md:text-[11px]">
        &copy; {new Date().getFullYear()} Taher Dodia · Designed and built in Surat, India
      </p>
    </footer>
  );
};

export default Footer;
