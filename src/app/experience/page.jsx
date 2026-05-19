import Layout from "@/components/layout/layout";
import Timeline from "@/components/layout/timeline";
import { db } from "@/lib/firebase";
import { collection, getDocs } from "firebase/firestore";

export const metadata = {
  title: "Experience",
};

export const revalidate = 60; // Optional: revalidate every 60 seconds

async function getExperiences() {
  try {
    const querySnapshot = await getDocs(collection(db, "experiences"));
    const experiences = [];
    querySnapshot.forEach((doc) => {
      experiences.push({ id: doc.id, ...doc.data() });
    });
    // Sort by the 'order' field so they stay chronological
    return experiences.sort((a, b) => (a.order || 0) - (b.order || 0));
  } catch (error) {
    console.error("Error fetching experiences: ", error);
    return [];
  }
}

const Experience = async () => {
  const experiences = await getExperiences();

  return (
    <Layout
      showHeader
      title="Experiences"
      subtitle="My journey as a software developer all throughout the years"
    >
      <div>
        {experiences.length > 0 ? (
          [...experiences].reverse().map((experience, index) => (
            <Timeline {...experience} key={experience.id || index} />
          ))
        ) : (
          <p className="mt-8 text-neutral-400">No experiences found. Please add them to your Firebase database.</p>
        )}
      </div>
    </Layout>
  );
};

export default Experience;
