import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/PageHero";
import { Container } from "@/components/ui/Container";
import { BlogCard } from "@/components/BlogCard";
import { CategoryChips } from "@/components/blog/CategoryChips";
import { blogPosts, getCategoriesInUse } from "@/lib/data/blog";

export function generateStaticParams() {
  return getCategoriesInUse().map((c) => ({ category: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ category: string }> }): Promise<Metadata> {
  const { category } = await params;
  const cat = getCategoriesInUse().find((c) => c.slug === category);
  if (!cat) return {};
  return {
    title: `${cat.name} Guides & Tutorials`,
    description: `Step-by-step ${cat.name} guides for small businesses: practical advice you can apply today.`,
    alternates: { canonical: `/blog/category/${cat.slug}` },
  };
}

export default async function CategoryPage({ params }: { params: Promise<{ category: string }> }) {
  const { category } = await params;
  const cat = getCategoriesInUse().find((c) => c.slug === category);
  if (!cat) notFound();
  const posts = blogPosts.filter((p) => p.category === cat.name);
  return (
    <>
      <PageHero
        eyebrow="Category"
        title={`${cat.name} Guides`}
        description={`All our ${cat.name} articles in one place.`}
        breadcrumbs={[{ label: "Blog", href: "/blog" }, { label: cat.name }]}
      />
      <section className="py-12 sm:py-16">
        <Container>
          <CategoryChips active={cat.slug} />
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((post, index) => (
              <BlogCard key={post.slug} post={post} index={index} />
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
