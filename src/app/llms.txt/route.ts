import { config } from "@/data/config";
import { experiences } from "@/data/experiences";
import projects from "@/data/projects";
import { getBlogPosts } from "@/lib/mdx";

export function GET() {
  const projectLines = projects.map((p) => {
    const source = p.to && p.to !== "#" ? ` (link: ${p.to})` : "";
    return `- [${p.title}](${p.to}): ${p.category}${source}`;
  });

  const experienceLines = experiences.flatMap((e) => [
    `### ${e.title}`,
    e.year,
    "",
    `- ${e.description}`,
    "",
  ]);

  const posts = getBlogPosts().map(
    (post) => `- [${post.metadata.title}](${config.site}/blogs/${post.slug})`
  );

  const body = [
    `# ${config.author}`,
    "",
    `> ${config.tagline}`,
    "",
    `Site: ${config.site}`,
    "",
    "## Projects",
    "",
    ...projectLines,
    "",
    "## Experience",
    "",
    ...experienceLines,
    "## Writing",
    "",
    `- [Blog](${config.site}/blogs)`,
    ...posts,
    `- [Resume](${config.site}/resume)`,
    "",
    "## Contact",
    "",
    `- Email: ${config.email.replace("@", "(at)")}`,
    `- Contact form: ${config.site}/#contact`,
    `- GitHub: ${config.social.github}`,
    `- LinkedIn: ${config.social.linkedin}`,
    `- WhatsApp: ${config.social.whatsapp}`,
    `- Instagram: ${config.social.instagram}`,
    "",
  ].join("\n");

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
