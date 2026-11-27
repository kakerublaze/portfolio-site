import Layout from "@/components/layout/layout";
import Timeline from "@/components/layout/timeline";
import { SectionTitle } from "@/components/fx";
import { getExperiences } from "@/lib/data";

export const metadata = {
  title: "Experience",
};

export default async function Experience() {
  const experiences = await getExperiences();

  return (
    <Layout
      showHeader
      label="(Career) — Dec 2022 → now"
      title="The"
      accent="journey"
      subtitle="Four years of shipping apps, and 880+ students taught along the way."
    >
      <Timeline items={experiences} />

      <section className="mt-16 grid gap-6 md:mt-24 md:grid-cols-12 md:gap-8">
        <SectionTitle n="Edu" className="md:col-span-4">
          School <span className="serif">stuff</span>
        </SectionTitle>
        <div className="panel p-7 md:col-span-8">
          <h3 className="text-xl">Bachelor of Computer Applications</h3>
          <p className="serif mt-1 text-xl text-signal">SDJ International College, Surat</p>
          <p className="mt-2 font-mono text-xs uppercase tracking-wider text-muted-foreground">
            2020 – 2023 · CGPA 8.96
          </p>
          <p className="mt-4 text-sm text-foreground/75">
            Plus a vocational course in cyber security (2022) and Python with DSA on LinkedIn Learning.
          </p>
        </div>
      </section>
    </Layout>
  );
}
