import Layout from "@/components/layout/layout";
import BlogsList from "@/components/sections/blogs-list";
import { db } from "@/lib/firebase";
import { collection, getDocs } from "firebase/firestore";

export const metadata = {
  title: "Blogs",
};

export const revalidate = 60; // Optional: revalidate every 60 seconds

async function getBlogs() {
  try {
    const querySnapshot = await getDocs(collection(db, "blogs"));
    const blogs = [];
    querySnapshot.forEach((doc) => {
      blogs.push({ id: doc.id, ...doc.data() });
    });
    // Sort by order or date if needed
    return blogs.sort((a, b) => (a.order || 0) - (b.order || 0));
  } catch (error) {
    console.error("Error fetching blogs: ", error);
    return [];
  }
}

const Blogs = async () => {
  const blogs = await getBlogs();

  return (
    <Layout
      showHeader
      title="Blogs"
      subtitle="Writing about software, systems, and things I learn along the way"
    >
      {blogs.length > 0 ? (
        <BlogsList blogs={blogs} />
      ) : (
        <p className="mt-8 text-neutral-400">No blogs found. Please add them to your Firebase database.</p>
      )}
    </Layout>
  );
};

export default Blogs;
