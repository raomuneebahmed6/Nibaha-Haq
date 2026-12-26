import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Container } from "@/components/ui/Container";
import { BlogCard } from "@/components/BlogCard";
import { CategoryChips } from "@/components/blog/CategoryChips";
import { AdSlot } from "@/components/ads/AdSlot";
import { blogPosts } from "@/lib/data/blog";

export const metadata: Metadata = {
  title: "Digital Marketing Blog: SEO, Ads & Web Guides",
  description:
    "Practical, step-by-step guides on SEO, local SEO, paid ads, web performance and online growth for small businesses in the US and UK.",
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  const [featured, ...rest] = blogPosts;
  return (
    <>
      <PageHero
        eyebrow="The Nibaha Haq Blog"
        title="Practical Digital Marketing Guides"
        description="Clear, tested, step-by-step advice on SEO, paid ads, web performance and online growth for small businesses."
        breadcrumbs={[{ label: "Blog" }]}
      />
      <section className="py-12 sm:py-16">
        <Container>
          <CategoryChips />
          {featured ? (
            <Link
              href={`/blog/${featured.slug}`}
              className="group mt-8 block rounded-3xl border border-border bg-surface p-8 transition-shadow hover:shadow-xl sm:p-12"
            >
              <span className="text-xs font-semibold uppercase tracking-widest text-accent-dark">
                Latest · {featured.category}
              </span>
              <h2 className="text-balance mt-3 max-w-3xl text-3xl font-bold text-ink group-hover:text-primary sm:text-4xl">
                {featured.title}
              </h2>
              <p className="mt-4 max-w-2xl text-lg text-ink/65">{featured.excerpt}</p>
              <span className="mt-6 inline-flex items-center gap-2 font-semibold text-primary">
                Read the guide <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </span>
            </Link>
          ) : null}
          <AdSlot variant="banner" className="mt-8" />
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {rest.map((post, index) => (
              <BlogCard key={post.slug} post={post} index={index} />
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
