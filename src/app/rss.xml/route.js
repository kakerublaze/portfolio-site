import { getBlogs, getExperiences, getProjects } from "@/lib/data";
import { NextResponse } from "next/server";

/* ----------------------------------
   XML helpers
---------------------------------- */
function escapeXml(unsafe = "") {
  return unsafe.replace(/[<>&'"]/g, (c) => {
    switch (c) {
      case "<":
        return "&lt;"; // Fixed
      case ">":
        return "&gt;"; // Fixed
      case "&":
        return "&amp;"; // Fixed
      case "'":
        return "&apos;"; // Fixed
      case '"':
        return "&quot;"; // Fixed
      default:
        return c;
    }
  });
}

// Prevent CDATA breaking if "]]>" appears
function safeCdata(text = "") {
  return text.replaceAll("]]>", "]]]]><![CDATA[>");
}

export async function GET() {
  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL || "https://taher-dodia.web.app";
  const now = new Date().toUTCString();
  const [projects, experiences, blogs] = await Promise.all([getProjects(), getExperiences(), getBlogs()]);

  /* ---------------- Projects ---------------- */
  const projectItems = projects
    .map((project) => {
      const title = escapeXml(project.title);
      const category = escapeXml(project.category);
      const description = safeCdata(project.description || "");
      const techStack = escapeXml((project.techstacks || []).join(", "));
      const status = escapeXml(project.status);

      const link = escapeXml(project.link || `${siteUrl}/projects`);

      const guid = escapeXml(
        project.link ||
        `${siteUrl}/projects#${project.title
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")}`,
      );

      return `
      <item>
        <title>${title} - ${category}</title>
        <description><![CDATA[
          <p>${description}</p>
          <p><strong>Tech Stack:</strong> ${techStack}</p>
          <p><strong>Status:</strong> ${status}</p>
        ]]></description>
        <link>${link}</link>
        <guid>${guid}</guid>
        <pubDate>${now}</pubDate>
        <category>Projects</category>
      </item>`;
    })
    .join("");

  /* ---------------- Experience ---------------- */
  const experienceItems = experiences
    .map((exp) => {
      const role = escapeXml(exp.role);
      const company = escapeXml(exp.company);
      const year = escapeXml(exp.year);
      const responsibility = safeCdata(exp.responsibility || "");
      const techStacks = escapeXml((exp.techstacks || []).join(", "));
      const slug = exp.company.toLowerCase().replace(/[^a-z0-9]+/g, "-");

      return `
      <item>
        <title>${role} at ${company}</title>
        <description><![CDATA[
          <p><strong>Duration:</strong> ${year}</p>
          <p>${responsibility}</p>
          <p><strong>Technologies:</strong> ${techStacks}</p>
        ]]></description>
        <link>${escapeXml(`${siteUrl}/experience`)}</link>
        <guid>${escapeXml(`${siteUrl}/experience#${slug}`)}</guid>
        <pubDate>${now}</pubDate>
        <category>Experience</category>
      </item>`;
    })
    .join("");

  /* ---------------- Blogs ---------------- */
  const blogItems = blogs
    .map((blog) => {
      const title = escapeXml(blog.title);
      const category = escapeXml(blog.category);
      const description = safeCdata(blog.description || "");
      const techStack = escapeXml((blog.techstacks || []).join(", "));
      const status = escapeXml(blog.status);
      const slug = blog.title.toLowerCase().replace(/[^a-z0-9]+/g, "-");

      return `
      <item>
        <title>${title}</title>
        <description><![CDATA[
          <p><strong>Category:</strong> ${category}</p>
          <p>${description}</p>
          <p><strong>Topics:</strong> ${techStack}</p>
          <p><strong>Status:</strong> ${status}</p>
        ]]></description>
        <link>${escapeXml(`${siteUrl}/blogs`)}</link>
        <guid>${escapeXml(`${siteUrl}/blogs#${slug}`)}</guid>
        <pubDate>${now}</pubDate>
        <category>Blogs</category>
      </item>`;
    })
    .join("");

  /* ---------------- RSS XML ---------------- */
  const rssXml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml("Taher Dodia - Flutter & Mobile App Developer")}</title>

    <description><![CDATA[
      Taher Dodia is a Flutter developer building production-grade mobile applications.
      This feed includes projects, professional experience, and engineering blogs.
    ]]></description>

    <link>${escapeXml(siteUrl)}</link>
    <language>en-us</language>
    <lastBuildDate>${now}</lastBuildDate>

    <atom:link
      href="${escapeXml(`${siteUrl}/rss.xml`)}"
      rel="self"
      type="application/rss+xml"
    />

    <category>Technology</category>
    <category>Flutter</category>
    <category>Mobile Development</category>
    <category>Software Engineering</category>

    <generator>Next.js Portfolio RSS Generator</generator>

    <item>
      <title>Welcome to My Portfolio</title>
      <description><![CDATA[
        <p>Hi, I’m Taher Dodia — a Flutter developer focused on building real-world mobile applications.</p>
        <p>This RSS feed automatically updates with my latest work and writing.</p>
      ]]></description>
      <link>${escapeXml(siteUrl)}</link>
      <guid>${escapeXml(`${siteUrl}#about`)}</guid>
      <pubDate>${now}</pubDate>
      <category>About</category>
    </item>

    ${projectItems}
    ${experienceItems}
    ${blogItems}

    <item>
      <title>Contact and Connect</title>
      <description><![CDATA[
        <p>If you are interested in collaborating or discussing opportunities, feel free to reach out.</p>
      ]]></description>
      <link>${escapeXml(`${siteUrl}#contact`)}</link>
      <guid>${escapeXml(`${siteUrl}#contact`)}</guid>
      <pubDate>${now}</pubDate>
      <category>Contact</category>
    </item>

  </channel>
</rss>`;

  return new NextResponse(rssXml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}
