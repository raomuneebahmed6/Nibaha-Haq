export const siteConfig = {
  name: "Nibaha Haq",
  legalName: "Nibaha Haq Digital",
  shortName: "Nibaha Haq",
  tagline: "Digital Marketing & Technology Agency",
  description:
    "Nibaha Haq is a digital marketing and technology agency helping businesses grow online through SEO, social media marketing, web development, paid advertising, and YouTube automation, plus practical training courses.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.nibahahaq.com",
  ogImage: "/og-image.png",
  // TODO(owner): replace with REAL details. AdSense checks that a genuine contact exists.
  contact: {
    email: "hello@nibahahaq.com",
    phone: "", // leave empty to hide
    address: "", // leave empty to hide
  },
  // Set these in .env.local / hosting env. Ads and verification only render when set.
  adsenseClient: process.env.NEXT_PUBLIC_ADSENSE_CLIENT ?? "", // e.g. ca-pub-1234567890123456
  gscVerification: process.env.NEXT_PUBLIC_GSC_VERIFICATION ?? "",
  bingVerification: process.env.NEXT_PUBLIC_BING_VERIFICATION ?? "",
  authorName: "Nibaha Haq Editorial Team",
  social: {
    facebook: "https://facebook.com/",
    instagram: "https://instagram.com/",
    linkedin: "https://linkedin.com/company/",
    twitter: "https://x.com/",
    youtube: "https://youtube.com/",
  },
  keywords: [
    "digital marketing agency",
    "digital marketing services",
    "social media marketing",
    "SEO services",
    "SEO agency",
    "web development services",
    "website development",
    "graphic designing services",
    "YouTube automation",
    "Meta Ads",
    "Facebook advertising",
    "Google Ads",
    "digital marketing courses",
    "web development course",
    "social media marketing course",
    "YouTube automation course",
  ],
};

export type SiteConfig = typeof siteConfig;
