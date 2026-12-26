import { blogPosts } from "@/lib/data/blog";
import { siteConfig } from "@/lib/site-config";

export const dynamic = "force-static";

const x = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export function GET() {
  const items = blogPosts
    .map(
      (p) => `<item>
<title>${x(p.title)}</title>
<link>${siteConfig.url}/blog/${p.slug}/</link>
<guid>${siteConfig.url}/blog/${p.slug}/</guid>
<pubDate>${new Date(p.date).toUTCString()}</pubDate>
<category>${x(p.category)}</category>
<description>${x(p.metaDescription)}</description>
</item>`,
    )
    .join("\n");
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0"><channel>
<title>${x(siteConfig.name)} Blog</title>
<link>${siteConfig.url}/blog/</link>
<description>${x(siteConfig.description)}</description>
<language>en</language>
${items}
</channel></rss>`;
  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
