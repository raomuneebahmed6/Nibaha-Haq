import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Editorial Policy",
  description: "How Nibaha Haq researches, writes, reviews and updates its digital marketing articles.",
  alternates: { canonical: "/editorial-policy" },
};

export default function EditorialPolicyPage() {
  return (
    <>
      <PageHero
        eyebrow="Transparency"
        title="Editorial Policy"
        description="How we research, write and update the guides on this site."
        breadcrumbs={[{ label: "Editorial Policy" }]}
      />
      <section className="py-14 sm:py-20">
        <Container>
          <div className="prose-article mx-auto max-w-3xl">
            <h2>Our standards</h2>
            <p>
              Every article on the Nibaha Haq blog is written to help a real person finish a real task: rank a local
              business, launch a first ad campaign, speed up a slow website. We write from hands-on experience in SEO,
              paid advertising and web development.
            </p>
            <h2>How we research</h2>
            <ul>
              <li>We rely on official documentation first (Google Search Central, Google Business Profile Help, Meta Business Help).</li>
              <li>We test the steps we recommend before publishing them.</li>
              <li>We do not invent statistics, case studies or testimonials.</li>
            </ul>
            <h2>Updates and corrections</h2>
            <p>
              Search and advertising platforms change often. We review articles regularly and show an "Updated" date
              when a guide changes. If you spot an error, email us and we will correct it promptly.
            </p>
            <h2>Use of AI tools</h2>
            <p>
              We may use AI tools to help with research and drafting. Every article is reviewed, edited and fact-checked
              by a human editor before it is published.
            </p>
            <h2>Advertising and independence</h2>
            <p>
              This site displays ads served by Google AdSense. Advertisers have no influence over our editorial
              decisions. Where an article links to a product we may earn a commission, we will say so clearly.
            </p>
          </div>
        </Container>
      </section>
    </>
  );
}
