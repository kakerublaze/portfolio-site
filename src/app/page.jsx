import Layout from "@/components/layout/layout";
import Hero from "@/components/sections/hero";
import ProjectCard from "@/components/sections/projects";
import TechStack from "@/components/sections/tech-stack";
import { db } from "@/lib/firebase";
import { doc, getDoc, collection, getDocs, limit, query } from "firebase/firestore";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { FaArrowRight } from "react-icons/fa6";
import { Zen_Dots } from "next/font/google";

const zenDots = Zen_Dots({ subsets: ["latin"], weight: "400" });

export const metadata = {
  title: "Taher Dodia | Portfolio",
};

export const revalidate = 60;

async function getConfig() {
  try {
    const docRef = doc(db, "config", "main");
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
      return docSnap.data();
    }
  } catch (error) {
    console.error("Error fetching config:", error);
  }
  return { aboutMe: {}, techStack: [], socials: {} };
}

async function getFeaturedProjects() {
  try {
    const projectsRef = collection(db, "projects");
    // Only fetch projects that are explicitly marked for display on home
    // If no projects have this flag, fallback to any 3 (optional, but user asked for 'visible')
    const querySnapshot = await getDocs(projectsRef);
    const projects = [];
    querySnapshot.forEach((doc) => {
      const data = doc.data();
      if (data.showOnHome === true || data.isVisible === true) {
        projects.push({ id: doc.id, ...data });
      }
    });
    
    // Sort if needed, or just return the filtered ones
    return projects;
  } catch (error) {
    console.error("Error fetching featured projects:", error);
    return [];
  }
}

export default async function About() {
  const [config, projects] = await Promise.all([
    getConfig(),
    getFeaturedProjects()
  ]);

  return (
    <div className="overflow-x-hidden">
      <Layout>
        <div className="flex flex-col gap-16">
          <Hero aboutMe={config.aboutMe} socials={config.socials} />
          
          <TechStack techs={config.techStack} />

          <section>
            <div className="mb-8 flex items-center justify-between">
              <h2 className={`${zenDots.className} text-2xl font-bold md:text-3xl`}>
                Featured Projects
              </h2>
              <Link href="/projects">
                <Button variant="outline" className="hidden md:flex">
                  View All <FaArrowRight className="ml-2" size="14px" />
                </Button>
              </Link>
            </div>
            
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {projects.map((project) => (
                <ProjectCard key={project.id} {...project} />
              ))}
            </div>

            <div className="mt-8 flex justify-center md:hidden">
              <Link href="/projects" className="w-full">
                <Button variant="outline" className="w-full">
                  View All Projects <FaArrowRight className="ml-2" size="14px" />
                </Button>
              </Link>
            </div>
          </section>
        </div>
      </Layout>
    </div>
  );
}

