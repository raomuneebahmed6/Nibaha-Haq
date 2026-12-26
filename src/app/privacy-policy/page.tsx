import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { Container } from "@/components/ui/Container";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy policy for ${siteConfig.name}: what data we collect, how cookies and Google AdSense work, and your rights.`,
  alternates: { canonical: "/privacy-policy" },
  robots: { index: true, follow: true },
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Privacy Policy"
        description="Last updated: 26 December 2026"
        breadcrumbs={[{ label: "Privacy Policy" }]}
      />
      <section className="py-16 sm:py-20">
        <Container>
          <div className="prose-article mx-auto max-w-3xl">
            <p>
              This Privacy Policy explains how {siteConfig.legalName} (&quot;we&quot;, &quot;us&quot;) collects, uses and
              protects information when you visit {siteConfig.url.replace("https://www.", "")} (the &quot;Site&quot;).
            </p>

            <h2>1. Information we collect</h2>
            <ul>
              <li>
                <strong>Information you give us:</strong> your name, email address and message when you contact us or
                request a quote.
              </li>
              <li>
                <strong>Automatic information:</strong> IP address, browser type, device, pages viewed and referring
                page, collected through server logs, cookies and analytics tools.
              </li>
            </ul>

            <h2>2. How we use information</h2>
            <p>
              To respond to enquiries, provide requested services, operate and improve the Site, keep it secure, and
              measure how content performs. We do not sell your personal information.
            </p>

            <h2>3. Cookies</h2>
            <p>
              Cookies are small files stored on your device. We and our partners use them to keep the Site working,
              understand traffic and show advertising. You can block or delete cookies in your browser settings; some
              features may stop working if you do.
            </p>

            <h2>4. Advertising and Google AdSense</h2>
            <p>
              We use Google AdSense to display ads. Third-party vendors, including Google, use cookies to serve ads based
              on a user&apos;s prior visits to this and other websites. Google&apos;s use of advertising cookies enables it
              and its partners to serve ads to you based on your visit to this Site and/or other sites on the internet.
            </p>
            <p>
              You can opt out of personalised advertising by visiting{" "}
              <a href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer">
                Google Ads Settings
              </a>
              . You can also visit{" "}
              <a href="https://www.aboutads.info" target="_blank" rel="noopener noreferrer">
                aboutads.info
              </a>{" "}
              to opt out of third-party vendors&apos; use of cookies for personalised advertising. Learn how Google uses
              data from sites that use its services at{" "}
              <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer">
                policies.google.com/technologies/partner-sites
              </a>
              .
            </p>
            <p>
              Visitors in the European Economic Area, the United Kingdom and Switzerland are shown a consent message
              where required so they can choose how their data is used for ads.
            </p>

            <h2>5. Analytics</h2>
            <p>
              We may use privacy-respecting analytics tools such as Google Analytics and Google Search Console to
              understand aggregate traffic and search performance.
            </p>

            <h2>6. Sharing</h2>
            <p>
              We share data only with service providers that help us run the Site (hosting, analytics, advertising),
              when the law requires it, or with your consent.
            </p>

            <h2>7. Retention and security</h2>
            <p>
              We keep enquiry data only as long as needed to respond and for reasonable record-keeping. We use reasonable
              safeguards, but no online service is completely secure.
            </p>

            <h2>8. Your rights</h2>
            <p>
              Depending on where you live (for example under the UK GDPR, EU GDPR or California law) you may have the
              right to access, correct, delete or restrict use of your personal data, and to object to certain
              processing. To make a request, email us at{" "}
              <a href={`mailto:${siteConfig.contact.email}`}>{siteConfig.contact.email}</a>.
            </p>

            <h2>9. Children</h2>
            <p>The Site is not directed to children under 13 and we do not knowingly collect their data.</p>

            <h2>10. Changes</h2>
            <p>We may update this policy and will change the date above when we do.</p>

            <h2>11. Contact</h2>
            <p>
              Questions? Email <a href={`mailto:${siteConfig.contact.email}`}>{siteConfig.contact.email}</a>.
            </p>
          </div>
        </Container>
      </section>
    </>
  );
}
