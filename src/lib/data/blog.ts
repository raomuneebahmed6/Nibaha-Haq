import fs from "node:fs";
import path from "node:path";
import type { BlogPost } from "@/lib/types";
import { siteConfig } from "@/lib/site-config";

export const blogCategories = [
  "SEO",
  "Local SEO",
  "Paid Advertising",
  "Web Development",
  "Social Media Marketing",
  "Content Marketing",
  "Email Marketing",
  "Analytics",
] as const;

export function slugifyCategory(category: string): string {
  return category.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

const CONTENT_DIR = path.join(process.cwd(), "content", "blog");

function parseFile(file: string): BlogPost {
  const raw = fs.readFileSync(path.join(CONTENT_DIR, file), "utf8").replace(/\r\n/g, "\n");
  const match = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!match) throw new Error(`Missing frontmatter in ${file}`);
  const meta: Record<string, string> = {};
  for (const line of match[1].split("\n")) {
    const i = line.indexOf(":");
    if (i > 0) meta[line.slice(0, i).trim()] = line.slice(i + 1).trim();
  }
  const content = match[2].trim();
  const wordCount = content.split(/\s+/).length;
  const minutes = Math.max(1, Math.round(wordCount / 220));
  return {
    slug: file.replace(/\.md$/, ""),
    title: meta.title,
    metaDescription: meta.description,
    excerpt: meta.excerpt ?? meta.description,
    author: meta.author ?? siteConfig.authorName,
    date: meta.date,
    updated: meta.updated || undefined,
    category: meta.category,
    readTime: `${minutes} min read`,
    wordCount,
    content,
    relatedPosts: (meta.related ?? "").split(",").map((s) => s.trim()).filter(Boolean),
  };
}

export const blogPosts: BlogPost[] = fs
  .readdirSync(CONTENT_DIR)
  .filter((f) => f.endsWith(".md"))
  .map(parseFile)
  .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : a.title.localeCompare(b.title)));

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug);
}

export function getRelatedPosts(post: BlogPost, limit = 3): BlogPost[] {
  const chosen = post.relatedPosts
    .map((slug) => getBlogPostBySlug(slug))
    .filter((item): item is BlogPost => Boolean(item));
  if (chosen.length >= limit) return chosen.slice(0, limit);
  const fill = blogPosts.filter((p) => p.slug !== post.slug && !chosen.includes(p));
  fill.sort((a, b) => Number(b.category === post.category) - Number(a.category === post.category));
  return [...chosen, ...fill].slice(0, limit);
}

export function getCategoriesInUse(): { name: string; slug: string; count: number }[] {
  const map = new Map<string, number>();
  for (const p of blogPosts) map.set(p.category, (map.get(p.category) ?? 0) + 1);
  return [...map.entries()].map(([name, count]) => ({ name, slug: slugifyCategory(name), count }));
}
