import Layout from "@/components/layout/layout";
import BlogsList from "@/components/sections/blogs-list";
import { getBlogs } from "@/lib/data";

export const metadata = {
  title: "Blogs",
};

const Blogs = async () => {
  const blogs = await getBlogs();

  return (
    <Layout
      showHeader
      label="(Writing)"
      title="Field"
      accent="notes"
      subtitle="Writing about software, systems, and things I learn along the way."
    >
      {blogs.length > 0 ? (
        <BlogsList blogs={blogs} />
      ) : (
        <p className="panel p-10 text-2xl tracking-tight text-muted-foreground">First posts are <span className="serif text-signal">cooking</span>. Check back soon.</p>
      )}
    </Layout>
  );
};

export default Blogs;
