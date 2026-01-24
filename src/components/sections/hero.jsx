"use client";
import ContactDialog from "@/components/layout/contact-dialog";
import { Rss } from "lucide-react";
import { Zen_Dots } from "next/font/google";
import Link from "next/link";
import { FaDiscord, FaGithub, FaInstagram } from "react-icons/fa6";
import { IoIosMail } from "react-icons/io";
import GitHubStreak from "../Streaks";
const zenDots = Zen_Dots({ subsets: ["latin"], weight: "400" });
const Hero = () => {
  return (
    <div className="mx-auto flex flex-col gap-10 md:max-w-5xl">
      <div className="flex flex-col justify-center gap-10 md:flex-row md:justify-between">
        <div className="order-last md:order-1 md:w-[500px]">
          <div
            className={`mb-6 flex flex-col gap-y-2 text-center md:text-start ${zenDots.className}`}
          >
            <h1 className={`text-3xl font-bold md:text-4xl`}>Taher Dodia</h1>
            <h2 className={`text-sm font-medium md:text-xl`}>
              Flutter Dev | Backend in Progress
            </h2>
            <p className={`${zenDots.className} text-sm md:text-base`}>
              I build production-ready mobile applications with a strong focus
              on clean UI/UX, performance, and real-world usability. I primarily
              work with Flutter and enjoy exploring backend systems and applied
              computer vision in products.
            </p>
          </div>
          <div
            className={`flex flex-col space-y-4 md:flex-row md:space-x-4 md:space-y-0 ${zenDots.className}`}
          >
            <ContactDialog />
            {/* <Button
              size="lg"
              className="w-full md:w-48"
              onClick={() => {
                navigator.clipboard.writeText("npx taherdev");
                toast({
                  title: "Copied to clipboard",
                  description: "npx taherdev",
                  status: "success",
                });
              }}
            >
              npx taherdev <FaClipboard className="ml-2" size="14px" />
            </Button> */}
          </div>
          <div className="mt-10 flex justify-center space-x-5 md:justify-start">
            <a href="https://github.com/kakerublaze" target="_blank">
              <FaGithub size="24px" className="opacity-60 hover:opacity-100" />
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
          <p className="mb-4 text-sm md:text-lg">
            I’m a mobile application developer with 3+ years of experience
            building production-grade Android and iOS applications. My core
            expertise lies in Flutter, where I focus on clean architecture,
            scalable codebases, and intuitive user experiences.
            <br />
            <br />
            I’ve worked on real-world and enterprise applications across safety,
            SaaS, health, and consumer domains, shipping apps used in production
            environments. Alongside mobile development, I’m actively
            strengthening my backend fundamentals using Firebase, Node.js, and
            REST APIs to better understand end-to-end systems and product
            architecture.
          </p>
        </div>
      </div>
      <GitHubStreak />
    </div>
  );
};

export default Hero;
