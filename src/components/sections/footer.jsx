"use client";

import axios from "axios";
import { useEffect, useState } from "react";

import { FaCodeBranch, FaRegStar } from "react-icons/fa6";
import { Clock } from "@/components/fx";

const Footer = () => {
  const [year, setYear] = useState(new Date().getFullYear());
  const [repoDetails, setRepoDetails] = useState({ stars: 0, forks: 0 });

  useEffect(() => {
    setYear(new Date().getFullYear());

    const fetchRepoDetails = async () => {
      try {
        const { data } = await axios.get(
          "https://api.github.com/repos/kakerublaze/portfolio-site",
        );
        setRepoDetails({
          stars: data.stargazers_count,
          forks: data.forks_count,
        });
      } catch (error) {
        console.error("Error fetching repository details:", error);
        setRepoDetails({ stars: 0, forks: 0 });
      }
    };
    fetchRepoDetails();
  }, []);

  return (
    <footer className="mt-20 overflow-hidden border-t pt-8 md:mt-32 md:pt-10">
      <div className="container flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <p className="label">
          Surat, IN · <Clock />
        </p>
        <div className="flex flex-wrap gap-6 text-sm">
          <a className="ulink" href="mailto:taherdodiya87@gmail.com">Email</a>
          <a className="ulink" href="https://www.linkedin.com/in/taher-dodia" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a className="ulink" href="https://github.com/kakerublaze" target="_blank" rel="noopener noreferrer">GitHub</a>
          <a className="ulink flex items-center gap-3 text-muted-foreground" href="https://github.com/kakerublaze/portfolio-site" target="_blank" rel="noopener noreferrer">
            <span className="flex items-center gap-1"><FaRegStar size={12} /> {repoDetails.stars}</span>
            <span className="flex items-center gap-1"><FaCodeBranch size={11} /> {repoDetails.forks}</span>
          </a>
        </div>
      </div>
      <p
        aria-hidden
        className="outline-text mt-10 select-none whitespace-nowrap text-center text-[18.5vw] font-semibold leading-[0.78] tracking-[-0.06em]"
      >
        Taher Dodia
      </p>
      <p className="container py-5 text-center font-mono text-[10px] text-muted-foreground md:py-6 md:text-[11px]">
        &copy; {year} Taher Dodia · Designed and built in Surat, India
      </p>
    </footer>
  );
};

export default Footer;
