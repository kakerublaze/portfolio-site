import Link from "next/link";
import { FaArrowRight } from "react-icons/fa6";

import { Reveal, SectionTitle } from "@/components/fx";
import ContactDialog from "@/components/layout/contact-dialog";
import Layout from "@/components/layout/layout";
import Timeline from "@/components/layout/timeline";
import Hero from "@/components/sections/hero";
import { FeaturedScroll } from "@/components/sections/projects";
import TechStack from "@/components/sections/tech-stack";
import { getConfig, getExperiences, getProjects } from "@/lib/data";

export const metadata = {
  title: "Taher Dodia | Portfolio",
};

const More = ({ href, children }) => (
  <Link href={href} className="ulink group inline-flex shrink-0 items-center gap-2 text-sm">
    {children} <FaArrowRight size={11} className="transition-transform group-hover:translate-x-1" />
  </Link>
);

export default async function Home() {
  const [config, projects, experiences] = await Promise.all([getConfig(), getProjects(), getExperiences()]);
  const featured = projects.filter((p) => p.showOnHome || p.isVisible);

  return (
    <Layout>
      <div className="flex flex-col gap-20 md:gap-44">
        <Hero aboutMe={config.aboutMe} socials={config.socials} intros={config.intros} stats={config.stats} />

        <TechStack techs={config.techStack} />

        <FeaturedScroll projects={featured} total={projects.length} />

        <section>
          <div className="mb-8 flex flex-wrap items-end justify-between gap-3 md:mb-14">
            <SectionTitle n="04">
              Where I&apos;ve <span className="serif grad-text">been</span>
            </SectionTitle>
            <More href="/experience">Full story</More>
          </div>
          <Timeline items={experiences} />
        </section>

        <section className="flex flex-col items-center text-center">
          <p className="label mb-6 md:mb-8">(05) — Next up</p>
          <Reveal
            as="h2"
            lines={[
              "Got an idea?",
              <>
                Let&apos;s <span className="serif grad-text">ship it</span>.
              </>,
            ]}
            className="text-[clamp(2.25rem,8vw,7rem)] leading-[0.95] tracking-[-0.05em]"
          />
          <p data-fade className="mx-auto mt-6 max-w-md text-muted-foreground">
            Open to remote roles and freelance builds. Flutter, React Native or Kotlin, from first sketch to store listing.
          </p>
          <div data-fade data-delay="0.15" className="mt-10 md:mt-12">
            <span data-magnetic className="inline-block">
              <ContactDialog>
                <button className="beam group relative flex h-36 w-36 items-center justify-center overflow-hidden rounded-full bg-grad text-lg font-medium text-[#0f0e0d] transition-transform duration-500 hover:scale-105 sm:h-40 sm:w-40 md:h-48 md:w-48">
                  <span className="absolute inset-0 translate-y-full rounded-full bg-foreground transition-transform duration-500 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0" />
                  <span className="relative transition-colors duration-500 group-hover:text-background">Say hi ↗</span>
                </button>
              </ContactDialog>
            </span>
          </div>
        </section>
      </div>
    </Layout>
  );
}
