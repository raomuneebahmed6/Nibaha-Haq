import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Disclaimer",
  description: "General information disclaimer for the Nibaha Haq website and blog.",
  alternates: { canonical: "/disclaimer" },
};

export default function DisclaimerPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Disclaimer"
        description="Please read before relying on information from this site."
        breadcrumbs={[{ label: "Disclaimer" }]}
      />
      <section className="py-14 sm:py-20">
        <Container>
          <div className="prose-article mx-auto max-w-3xl">
            <p>
              The content on this website is provided for general information and education only. It is not legal,
              financial or professional advice, and results from SEO, advertising or web development work vary by
              business, market and competition.
            </p>
            <p>
              We work to keep articles accurate and current, but platforms such as Google and Meta change their products
              and policies frequently. Always confirm important details in the platform's official documentation.
            </p>
            <h2>Advertising</h2>
            <p>
              This site uses Google AdSense to show ads. Ads are provided by third parties, and we are not responsible
              for the content of advertisers' sites.
            </p>
            <h2>External links</h2>
            <p>We link to third-party sites for reference. We do not control and are not responsible for their content.</p>
          </div>
        </Container>
      </section>
    </>
  );
}
