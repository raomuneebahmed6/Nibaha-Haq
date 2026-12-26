import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site-config";
import { services } from "@/lib/data/services";
import { courses } from "@/lib/data/courses";
import { blogPosts, getCategoriesInUse } from "@/lib/data/blog";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.url;

  const staticRoutes = [
    "",
    "/about",
    "/services",
    "/portfolio",
    "/courses",
    "/blog",
    "/contact",
    "/get-a-quote",
    "/privacy-policy",
    "/terms-and-conditions",
    "/editorial-policy",
    "/disclaimer",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date("2026-12-26"),
    changeFrequency: "monthly" as const,
    priority: route === "" ? 1 : 0.8,
  }));

  const serviceRoutes = services.map((service) => ({
    url: `${baseUrl}/services/${service.slug}`,
    lastModified: new Date("2026-12-26"),
    changeFrequency: "monthly" as const,
    priority: 0.9,
  }));

  const courseRoutes = courses.map((course) => ({
    url: `${baseUrl}/courses/${course.slug}`,
    lastModified: new Date("2026-12-26"),
    changeFrequency: "monthly" as const,
    priority: 0.9,
  }));

  const blogRoutes = blogPosts.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: new Date(post.updated ?? post.date),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const categoryRoutes = getCategoriesInUse().map((c) => ({
    url: `${baseUrl}/blog/category/${c.slug}`,
    lastModified: new Date("2026-12-26"),
    changeFrequency: "weekly" as const,
    priority: 0.5,
  }));

  return [...staticRoutes, ...serviceRoutes, ...courseRoutes, ...blogRoutes, ...categoryRoutes];
}
