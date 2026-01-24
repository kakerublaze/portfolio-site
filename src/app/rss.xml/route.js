import { blogs, experiences, projects } from "@/constants";
import { NextResponse } from "next/server";

function escapeXml(unsafe) {
  return unsafe.replace(/[<>&'"]/g, function (c) {
    switch (c) {
      case "<":
        return "&lt;";
      case ">":
        return "&gt;";
      case "&":
        return "&amp;";
      case "'":
        return "&apos;";
      case '"':
        return "&quot;";
    }
  });
}

export async function GET() {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://taher.web.app";

  // ---------------- Projects ----------------
  const projectItems = projects
    .map((project) => {
      const title = escapeXml(project.title);
      const category = escapeXml(project.category);
      const description = project.description;
      const techStack = project.techstacks.join(", ");
      const status = project.status;
      const link = project.link || `${siteUrl}/projects`;
      const guid =
        project.link ||
        `${siteUrl}/projects#${project.title
          .toLowerCase()
          .replace(/\s+/g, "-")}`;

      return `
      <item>
        <title>${title} - ${category}</title>
        <description><![CDATA[
          <p>${description}</p>
          <br/>
          <p><strong>Tech Stack:</strong> ${techStack}</p>
          <p><strong>Status:</strong> ${status}</p>
        ]]></description>
        <link>${escapeXml(link)}</link>
        <guid>${escapeXml(guid)}</guid>
        <pubDate>${new Date().toUTCString()}</pubDate>
        <category>Projects</category>
      </item>`;
    })
    .join("");

  // ---------------- Experience ----------------
  const experienceItems = experiences
    .map((exp) => {
      const role = escapeXml(exp.role);
      const company = escapeXml(exp.company);
      const year = exp.year;
      const responsibility = exp.responsibility;
      const techStacks = exp.techstacks.join(", ");
      const companySlug = exp.company
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "");

      return `
      <item>
        <title>${role} at ${company}</title>
        <description><![CDATA[
          <p><strong>Duration:</strong> ${year}</p>
          <br/>
          <p><strong>Responsibilities:</strong></p>
          <p>${responsibility}</p>
          <br/>
          <p><strong>Technologies:</strong> ${techStacks}</p>
        ]]></description>
        <link>${siteUrl}/experience</link>
        <guid>${siteUrl}/experience#${companySlug}</guid>
        <pubDate>${new Date().toUTCString()}</pubDate>
        <category>Experience</category>
      </item>`;
    })
    .join("");

  // ---------------- Blogs ----------------
  const blogItems = blogs
    .map((blog) => {
      const title = escapeXml(blog.title);
      const category = escapeXml(blog.category);
      const description = blog.description;
      const techStack = blog.techstacks.join(", ");
      const status = blog.status;
      const blogSlug = blog.title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "");

      return `
      <item>
        <title>${title}</title>
        <description><![CDATA[
          <p><strong>Category:</strong> ${category}</p>
          <br/>
          <p>${description}</p>
          <br/>
          <p><strong>Topics / Tech:</strong> ${techStack}</p>
          <p><strong>Status:</strong> ${status}</p>
        ]]></description>
        <link>${siteUrl}/blogs</link>
        <guid>${siteUrl}/blogs#${blogSlug}</guid>
        <pubDate>${new Date().toUTCString()}</pubDate>
        <category>Blogs</category>
      </item>`;
    })
    .join("");

  // ---------------- RSS XML ----------------
  const rssXml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Taher Dodia – Flutter Developer</title>
    <description>
      Taher Dodia is a Flutter developer building production-grade mobile applications.
      Explore projects, professional experience, and engineering blogs.
    </description>
    <link>${siteUrl}</link>
    <language>en-us</language>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
    <atom:link href="${siteUrl}/rss.xml" rel="self" type="application/rss+xml"/>

    <category>Technology</category>
    <category>Flutter</category>
    <category>Mobile Development</category>
    <category>Software Engineering</category>
    <category>Blogs</category>

    <generator>Next.js Portfolio RSS Generator</generator>

    <item>
      <title>Welcome to My Portfolio</title>
      <description><![CDATA[
        <p>Hi, I’m Taher Dodia — a Flutter developer focused on building scalable, real-world mobile applications.</p>
        <br/>
        <p>This feed includes:</p>
        <ul>
          <li>Production projects</li>
          <li>Professional experience</li>
          <li>Engineering blogs & learnings</li>
        </ul>
        <br/>
        <p>If you enjoy building products or learning how real apps are made, you’re in the right place.</p>
      ]]></description>
      <link>${siteUrl}</link>
      <guid>${siteUrl}#about</guid>
      <pubDate>${new Date().toUTCString()}</pubDate>
      <category>About</category>
    </item>

    ${projectItems}
    ${experienceItems}
    ${blogItems}

    <item>
      <title>Contact & Collaboration</title>
      <description><![CDATA[
        <p>Interested in collaborating or discussing opportunities?</p>
        <br/>
        <p>Feel free to reach out through my portfolio website.</p>
        <br/>
        <p>Let’s build something meaningful 🚀</p>
      ]]></description>
      <link>${siteUrl}#contact</link>
      <guid>${siteUrl}#contact</guid>
      <pubDate>${new Date().toUTCString()}</pubDate>
      <category>Contact</category>
    </item>
  </channel>
</rss>`;

  return new NextResponse(rssXml, {
    headers: {
      "Content-Type": "application/xml",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}
