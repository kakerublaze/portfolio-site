"use client";
import React from "react";
import { 
  SiFlutter, SiDart, SiFirebase, SiNextdotjs, SiNodedotjs, SiReact, 
  SiMongodb, SiPostgresql, SiTailwindcss, SiTypescript, SiJavascript,
  SiGooglecloud, SiDocker, SiGithub, SiAndroid, SiApple, SiOpencv,
  SiPython, SiDjango, SiFlask, SiFastapi, SiSpring, SiGo,
  SiRust, SiRuby, SiRubyonrails, SiPhp, SiLaravel, SiCplusplus,
  SiSwift, SiKotlin, SiHtml5, SiCss3, SiSass, SiBootstrap, SiMui, SiChakraui,
  SiAmazonwebservices, SiKubernetes, SiTerraform, SiVercel, SiNetlify,
  SiHeroku, SiSupabase, SiPrisma, SiGraphql, SiMysql, SiSqlite, SiRedis, SiGit,
  SiGitlab, SiFigma, SiWordpress, SiShopify, SiVite, SiRedux,
  SiPostman, SiJira, SiSocketdotio, SiGooglemaps, SiRazorpay, SiAstro
} from "react-icons/si";
import { FaCode, FaJava } from "react-icons/fa6";
import { TbBrandCSharp, TbBrandAzure } from "react-icons/tb";

export const techIconMap = {
  "flutter": <SiFlutter className="text-[#02569B]" />,
  "dart": <SiDart className="text-[#0175C2]" />,
  "firebase": <SiFirebase className="text-[#FFCA28]" />,
  "next.js": <SiNextdotjs className="text-black dark:text-white" />,
  "nextjs": <SiNextdotjs className="text-black dark:text-white" />,
  "node.js": <SiNodedotjs className="text-[#339933]" />,
  "nodejs": <SiNodedotjs className="text-[#339933]" />,
  "react": <SiReact className="text-[#61DAFB]" />,
  "reactjs": <SiReact className="text-[#61DAFB]" />,
  "react native": <SiReact className="text-[#61DAFB]" />,
  "typescript": <SiTypescript className="text-[#3178C6]" />,
  "javascript": <SiJavascript className="text-[#F7DF1E]" />,
  "mongodb": <SiMongodb className="text-[#47A248]" />,
  "postgresql": <SiPostgresql className="text-[#4169E1]" />,
  "postgres": <SiPostgresql className="text-[#4169E1]" />,
  "tailwind": <SiTailwindcss className="text-[#06B6D4]" />,
  "tailwindcss": <SiTailwindcss className="text-[#06B6D4]" />,
  "gcp": <SiGooglecloud className="text-[#4285F4]" />,
  "google cloud": <SiGooglecloud className="text-[#4285F4]" />,
  "docker": <SiDocker className="text-[#2496ED]" />,
  "android": <SiAndroid className="text-[#3DDC84]" />,
  "ios": <SiApple className="text-black dark:text-white" />,
  "apple": <SiApple className="text-black dark:text-white" />,
  "opencv": <SiOpencv className="text-[#5C3EE8]" />,
  "python": <SiPython className="text-[#3776AB]" />,
  "django": <SiDjango className="text-[#092E20]" />,
  "flask": <SiFlask className="text-black dark:text-white" />,
  "fastapi": <SiFastapi className="text-[#009688]" />,
  "java": <FaJava className="text-[#007396]" />,
  "spring": <SiSpring className="text-[#6DB33F]" />,
  "spring boot": <SiSpring className="text-[#6DB33F]" />,
  "go": <SiGo className="text-[#00ADD8]" />,
  "golang": <SiGo className="text-[#00ADD8]" />,
  "rust": <SiRust className="text-[#000000] dark:text-white" />,
  "ruby": <SiRuby className="text-[#CC342D]" />,
  "rails": <SiRubyonrails className="text-[#CC0000]" />,
  "ruby on rails": <SiRubyonrails className="text-[#CC0000]" />,
  "php": <SiPhp className="text-[#777BB4]" />,
  "laravel": <SiLaravel className="text-[#FF2D20]" />,
  "c++": <SiCplusplus className="text-[#00599C]" />,
  "cpp": <SiCplusplus className="text-[#00599C]" />,
  "c#": <TbBrandCSharp className="text-[#239120]" />,
  "csharp": <TbBrandCSharp className="text-[#239120]" />,
  "swift": <SiSwift className="text-[#F05138]" />,
  "kotlin": <SiKotlin className="text-[#7F52FF]" />,
  "html": <SiHtml5 className="text-[#E34F26]" />,
  "html5": <SiHtml5 className="text-[#E34F26]" />,
  "css": <SiCss3 className="text-[#1572B6]" />,
  "css3": <SiCss3 className="text-[#1572B6]" />,
  "sass": <SiSass className="text-[#CC6699]" />,
  "bootstrap": <SiBootstrap className="text-[#7952B3]" />,
  "mui": <SiMui className="text-[#007FFF]" />,
  "material ui": <SiMui className="text-[#007FFF]" />,
  "chakra ui": <SiChakraui className="text-[#319795]" />,
  "aws": <SiAmazonwebservices className="text-[#FF9900]" />,
  "amazon web services": <SiAmazonwebservices className="text-[#FF9900]" />,
  "azure": <TbBrandAzure className="text-[#0089D6]" />,
  "kubernetes": <SiKubernetes className="text-[#326CE5]" />,
  "terraform": <SiTerraform className="text-[#7B42BC]" />,
  "vercel": <SiVercel className="text-black dark:text-white" />,
  "netlify": <SiNetlify className="text-[#00C8C8]" />,
  "heroku": <SiHeroku className="text-[#430098]" />,
  "supabase": <SiSupabase className="text-[#3ECF8E]" />,
  "prisma": <SiPrisma className="text-[#2D3748] dark:text-white" />,
  "graphql": <SiGraphql className="text-[#E10098]" />,
  "mysql": <SiMysql className="text-[#4479A1]" />,
  "sqlite": <SiSqlite className="text-[#003B57]" />,
  "redis": <SiRedis className="text-[#DC382D]" />,
  "git": <SiGit className="text-[#F05032]" />,
  "github": <SiGithub className="text-black dark:text-white" />,
  "gitlab": <SiGitlab className="text-[#FC6D26]" />,
  "figma": <SiFigma className="text-[#F24E1E]" />,
  "wordpress": <SiWordpress className="text-[#21759B]" />,
  "shopify": <SiShopify className="text-[#7AB55C]" />,
  "vite": <SiVite className="text-[#646CFF]" />,
  "redux": <SiRedux className="text-[#764ABC]" />,
  "postman": <SiPostman className="text-[#FF6C37]" />,
  "jira": <SiJira className="text-[#0052CC]" />,
  "socket.io": <SiSocketdotio className="text-black dark:text-white" />,
  "google maps": <SiGooglemaps className="text-[#4285F4]" />,
  "razorpay": <SiRazorpay className="text-[#0C2451] dark:text-[#3395FF]" />,
  "astro": <SiAstro className="text-[#FF5D01]" />,
  "sql": <SiMysql className="text-[#4479A1]" />,
};

import { SectionTitle, Star } from "@/components/fx";

const nameOf = (t) => (typeof t === "string" ? t : t.name);

const Chip = ({ tech }) => (
  <span className="mx-1 inline-flex shrink-0 items-center gap-2 rounded-full border bg-card px-3 py-1.5 text-xs sm:mx-1.5 sm:px-4 sm:py-2 sm:text-sm transition-colors hover:border-signal/50">
    <span className="text-lg">{techIconMap[nameOf(tech).toLowerCase()] || <FaCode className="text-signal" />}</span>
    {nameOf(tech)}
  </span>
);

const TechStack = ({ techs = [] }) => (
  <section>
    <SectionTitle n="02" className="mb-8 md:mb-12">
      The <span className="serif grad-text">toolbox</span>
    </SectionTitle>
    <div className="-mx-5 flex flex-col gap-4 md:-mx-8 md:gap-6">
      {/* Content doubled so translateX(-50%) loops seamlessly */}
      <div className="marquee-wrap overflow-hidden border-y py-4 md:py-5">
        <div className="marquee" style={{ "--speed": "60s" }}>
          {[...techs, ...techs].map((t, i) => (
            <span key={i} className="flex shrink-0 items-center gap-5 pr-5 text-4xl leading-none tracking-tighter sm:gap-8 sm:pr-8 sm:text-6xl md:text-8xl">
              <span className={i % 2 ? "serif text-foreground/80" : "font-semibold"}>{nameOf(t)}</span>
              <Star className="h-5 w-5 text-signal sm:h-7 sm:w-7 md:h-9 md:w-9" />
            </span>
          ))}
        </div>
      </div>
      <div className="marquee-wrap overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_10%,black_90%,transparent)]">
        <div className="marquee marquee-reverse" style={{ "--speed": "45s" }}>
          {[...techs, ...techs].map((t, i) => (
            <Chip key={i} tech={t} />
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default TechStack;
