"use client";
import ContactDialog from "@/components/layout/contact-dialog";
import { Rss } from "lucide-react";
import dynamic from "next/dynamic";
import { Zen_Dots } from "next/font/google";
import Link from "next/link";
import { FaDiscord, FaGithub, FaInstagram, FaLinkedin } from "react-icons/fa6";
import { IoIosMail } from "react-icons/io";
const GitHubStreak = dynamic(() => import("../Streaks"), { ssr: false });
const zenDots = Zen_Dots({ subsets: ["latin"], weight: "400" });
const Hero = ({ aboutMe, socials }) => {
  // Mapping of social platform keys to their respective icons
  const socialIcons = {
    github: <FaGithub size="24px" className="opacity-60 hover:opacity-100" />,
    instagram: <FaInstagram size="24px" className="opacity-60 hover:opacity-100" />,
    linkedin: <FaLinkedin size="24px" className="opacity-60 hover:opacity-100" />,
    mail: <IoIosMail size="24px" className="opacity-60 hover:opacity-100" />,
    discord: <FaDiscord size="24px" className="opacity-60 hover:opacity-100" />,
  };

  return (
    <div className="mx-auto flex flex-col gap-10 md:max-w-5xl">
      <div className="flex flex-col justify-center gap-10 md:flex-row md:justify-between">
        <div className="order-last md:order-1 md:w-[500px]">
          <div
            className={`mb-6 flex flex-col gap-y-2 text-center md:text-start ${zenDots.className}`}
          >
            <h1 className={`text-3xl font-bold md:text-4xl`}>
              {aboutMe?.title || "Taher Dodia"}
            </h1>
            <h2 className={`text-sm font-medium md:text-xl`}>
              {aboutMe?.subtitle || "Flutter Dev | Backend in Progress"}
            </h2>
            <p className={`${zenDots.className} text-sm md:text-base`}>
              {aboutMe?.shortDescription ||
                "I build production-ready mobile applications..."}
            </p>
          </div>
          <div
            className={`flex flex-col space-y-4 md:flex-row md:space-x-4 md:space-y-0 ${zenDots.className}`}
          >
            <ContactDialog />
          </div>
          <div className="mt-10 flex flex-wrap justify-center gap-5 md:justify-start">
            {socials ? (
              Object.entries(socials).map(([platform, url]) => (
                <a key={platform} href={url} target="_blank" rel="noopener noreferrer">
                  {socialIcons[platform.toLowerCase()] || <FaGithub size="24px" className="opacity-60 hover:opacity-100" />}
                </a>
              ))
            ) : (
              <>
                <a href="https://github.com/kakerublaze" target="_blank">
                  <FaGithub size="24px" className="opacity-60 hover:opacity-100" />
                </a>
                <a
                  href="https://www.linkedin.com/in/taher-dodia-382b30257/"
                  target="_blank"
                >
                  <FaLinkedin
                    size="24px"
                    className="opacity-60 hover:opacity-100"
                  />
                </a>
                <a href="https://www.instagram.com/taher.dodia_/" target="_blank">
                  <FaInstagram
                    size="24px"
                    className="opacity-60 hover:opacity-100"
                  />
                </a>
                <a href="mailto:taherdodiya87@gmail.com" target="_blank">
                  <IoIosMail size="24px" className="opacity-60 hover:opacity-100" />
                </a>
                <a
                  href="https://discord.com/users/719846663715553291"
                  target="_blank"
                >
                  <FaDiscord size="24px" className="opacity-60 hover:opacity-100" />
                </a>
              </>
            )}
            <Link
              href="/rss.xml"
              target="_blank"
              className="flex items-center justify-center space-x-2 transition-colors hover:text-accent-foreground"
              title="RSS Feed"
            >
              <Rss size="24px" className="opacity-60 hover:opacity-100" />
            </Link>
          </div>
        </div>
      </div>
      <div className="space-y-6">
        <div>
          <h5
            className={`mb-4 font-cera text-3xl font-medium md:text-2xl ${zenDots.className}`}
          >
            About Me
          </h5>
          <p className="mb-4 whitespace-pre-wrap text-sm md:text-lg">
            {aboutMe?.longDescription ||
              "I'm a mobile application developer..."}
          </p>
        </div>
      </div>
      <GitHubStreak />
    </div>
  );
};

export default Hero;
