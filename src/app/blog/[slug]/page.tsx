import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Calendar, Clock, Tag } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { BlogCard } from "@/components/BlogCard";
import { ButtonLink } from "@/components/ui/Button";
import { JsonLd } from "@/components/JsonLd";
import { AdSlot } from "@/components/ads/AdSlot";
import { blogPosts, getBlogPostBySlug, getRelatedPosts, slugifyCategory } from "@/lib/data/blog";
import { renderMarkdown } from "@/lib/markdown";
import { siteConfig } from "@/lib/site-config";

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.metaDescription,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.metaDescription,
      url: `${siteConfig.url}/blog/${post.slug}`,
      publishedTime: post.date,
      modifiedTime: post.updated ?? post.date,
      authors: [post.author],
      section: post.category,
    },
    twitter: { card: "summary_large_image", title: post.title, description: post.metaDescription },
  };
}

const fmt = (d: string) =>
  new Date(d).toLocaleDateString("en-GB", { year: "numeric", month: "long", day: "numeric" });

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) notFound();

  const related = getRelatedPosts(post);
  const { sections, headings, faqs } = renderMarkdown(post.content);
  const toc = headings.filter((h) => h.level === 2);
  const url = `${siteConfig.url}/blog/${post.slug}`;

  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: post.title,
      description: post.metaDescription,
      datePublished: post.date,
      dateModified: post.updated ?? post.date,
      wordCount: post.wordCount,
      articleSection: post.category,
      inLanguage: "en",
      author: { "@type": "Organization", name: post.author, url: `${siteConfig.url}/about` },
      publisher: { "@type": "Organization", name: siteConfig.legalName, url: siteConfig.url },
      mainEntityOfPage: url,
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
        { "@type": "ListItem", position: 2, name: "Blog", item: `${siteConfig.url}/blog` },
        { "@type": "ListItem", position: 3, name: post.title, item: url },
      ],
    },
    ...(faqs.length
      ? [
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqs.map((f) => ({
              "@type": "Question",
              name: f.question,
              acceptedAnswer: { "@type": "Answer", text: f.answer },
            })),
          },
        ]
      : []),
  ];

  return (
    <>
      {schema.map((s, i) => (
        <JsonLd key={i} data={s} />
      ))}

      <header className="border-b border-border bg-surface py-10 sm:py-14">
        <Container>
          <Breadcrumbs items={[{ label: "Blog", href: "/blog" }, { label: post.title }]} />
          <Link
            href={`/blog/category/${slugifyCategory(post.category)}`}
            className="mt-6 inline-flex items-center gap-1.5 rounded-full bg-accent/15 px-4 py-1 text-xs font-semibold text-accent-dark"
          >
            <Tag className="h-3 w-3" aria-hidden="true" />
            {post.category}
          </Link>
          <h1 className="text-balance mt-4 max-w-4xl text-3xl font-bold leading-tight text-ink sm:text-4xl lg:text-5xl">
            {post.title}
          </h1>
          <p className="mt-4 max-w-3xl text-lg text-ink/65">{post.excerpt}</p>
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-ink/60">
            <span>
              By <Link href="/editorial-policy" className="font-semibold text-ink hover:text-primary">{post.author}</Link>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-4 w-4" aria-hidden="true" />
              {post.updated ? "Updated " : "Published "}
              <time dateTime={post.updated ?? post.date}>{fmt(post.updated ?? post.date)}</time>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-4 w-4" aria-hidden="true" />
              {post.readTime}
            </span>
          </div>
        </Container>
      </header>

      <Container className="py-12 sm:py-16">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,1fr)_320px]">
          <article className="min-w-0">
            <div className="prose-article max-w-[44rem]">
              {sections.map((html, i) => (
                <div key={i}>
                  <div className="space-y-5 [&>*+*]:mt-5" dangerouslySetInnerHTML={{ __html: html }} />
                  {(i === 1 || i === 4) && i < sections.length - 1 ? <AdSlot variant="in-article" /> : null}
                </div>
              ))}
            </div>

            <AdSlot variant="in-article" className="max-w-[44rem]" />

            <div className="mt-10 max-w-[44rem] rounded-2xl border border-border bg-surface p-6 sm:p-8">
              <h2 className="text-xl font-bold text-ink">Need hands-on help?</h2>
              <p className="mt-2 text-ink/65">
                If you'd rather have an expert team handle this for your business, we offer SEO, paid ads and web
                development services.
              </p>
              <ButtonLink href="/contact" variant="primary" className="mt-5">
                Talk to our team
              </ButtonLink>
            </div>

            <p className="mt-8 max-w-[44rem] text-sm text-ink/55">
              Written by the {post.author}. See our <Link className="underline" href="/editorial-policy">editorial
              policy</Link> to learn how we research and update articles.
            </p>
          </article>

          <aside className="space-y-8 lg:sticky lg:top-24 lg:self-start">
            {toc.length > 2 ? (
              <nav aria-label="Table of contents" className="rounded-2xl border border-border p-5">
                <h2 className="text-sm font-bold uppercase tracking-wider text-ink/50">In this guide</h2>
                <ol className="mt-3 space-y-2 text-sm">
                  {toc.map((h) => (
                    <li key={h.id}>
                      <a href={`#${h.id}`} className="text-ink/75 hover:text-primary">
                        {h.text}
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            ) : null}
            <AdSlot variant="sidebar" className="hidden lg:flex" />
          </aside>
        </div>
      </Container>

      {related.length ? (
        <section className="bg-surface py-14 sm:py-16">
          <Container>
            <h2 className="text-2xl font-bold text-ink">Keep reading</h2>
            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item, index) => (
                <BlogCard key={item.slug} post={item} index={index} />
              ))}
            </div>
          </Container>
        </section>
      ) : null}
    </>
  );
}
