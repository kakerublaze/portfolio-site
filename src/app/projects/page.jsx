import Layout from "@/components/layout/layout";
import { ProjectGrid } from "@/components/sections/projects";
import { PROJECT_GROUPS } from "@/data/portfolio.mjs";
import { getProjects } from "@/lib/data";

export const metadata = {
  title: "Projects",
};

export default async function Projects() {
  const projects = await getProjects();

  return (
    <Layout
      showHeader
      label={`(Index) — ${projects.length} projects, newest first`}
      title="Worked"
      accent="on"
      subtitle="Consumer apps, enterprise tools, Web3, AI and on-demand services, plus the websites in between."
    >
      <ProjectGrid projects={projects} groups={PROJECT_GROUPS} />
    </Layout>
  );
}
