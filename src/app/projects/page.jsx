import ProjectCard from "@/components/sections/projects";
import Layout from "@/components/layout/layout";
import { db } from "@/lib/firebase";
import { collection, getDocs } from "firebase/firestore";

export const metadata = {
  title: "Projects",
};

export const revalidate = 60; // Optional: revalidate every 60 seconds

async function getProjects() {
  try {
    const querySnapshot = await getDocs(collection(db, "projects"));
    const projects = [];
    querySnapshot.forEach((doc) => {
      projects.push({ id: doc.id, ...doc.data() });
    });
    return projects;
  } catch (error) {
    console.error("Error fetching projects: ", error);
    return [];
  }
}

const Projects = async () => {
  const projects = await getProjects();

  return (
    <Layout
      showHeader
      title="Projects"
      subtitle="A collection of things I've built."
    >
      <div className="flex flex-col">
        <div className="flex flex-wrap w-full justify-center">
          {projects.length > 0 ? (
            projects.map((project, index) => (
              <div
                key={project.id || index}
                className="flex w-full justify-stretch py-2 md:w-[370px] md:px-6 md:py-6"
              >
                <ProjectCard {...project} />
              </div>
            ))
          ) : (
            <p className="mt-8 text-neutral-400">No projects found. Please add them to your Firebase database.</p>
          )}
        </div>
      </div>
    </Layout>
  );
};

export default Projects;
