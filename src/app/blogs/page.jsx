import Layout from "@/components/layout/layout";
import BlogsList from "@/components/sections/blogs-list";
import { blogs } from "@/constants";

export const metadata = {
  title: "Blogs",
};

const Blogs = () => {
  return (
    <Layout
      showHeader
      title="Blogs"
      subtitle="Writing about software, systems, and things I learn along the way"
    >
      <BlogsList blogs={blogs} />
    </Layout>
  );
};

export default Blogs;
