---
title: Core Web Vitals: Simple Fixes for Small Business Websites
description: Understand LCP, INP and CLS and learn practical, low-cost fixes to speed up your small business website and improve user experience and SEO.
excerpt: Slow, jumpy pages lose visitors. Here's what Core Web Vitals measure and the simple fixes that make the biggest difference.
date: 2026-12-26
category: Web Development
related: how-to-write-title-tags-and-meta-descriptions, meta-ads-for-small-business-first-campaign
---
A page that loads slowly or jumps around as it loads frustrates visitors and costs you enquiries. Google measures this with **Core Web Vitals**, a set of real-world user-experience metrics. You do not need to be a developer to understand them and fix the most common problems.

## What are Core Web Vitals?
There are three metrics:

| Metric | Measures | "Good" target |
| --- | --- | --- |
| **LCP** (Largest Contentful Paint) | How fast the main content appears | 2.5 seconds or less |
| **INP** (Interaction to Next Paint) | How quickly the page responds to taps and clicks | 200 milliseconds or less |
| **CLS** (Cumulative Layout Shift) | How much the layout jumps while loading | 0.1 or less |

Google evaluates these using data from real Chrome users, at the 75th percentile, on mobile and desktop separately.

## Do they matter for SEO?
Page experience is one of many signals Google uses. Great content still matters most, but speed influences how many visitors stay and convert. Even when it is a small ranking factor, a faster site almost always earns more enquiries and sales.

## How to check your site
1. **Google Search Console:** the Core Web Vitals report groups URLs that need attention.
2. **PageSpeed Insights:** enter a URL to see real-user data (if available) and lab test diagnostics.
3. **Chrome DevTools or Lighthouse:** for deeper testing.

Always test the most important pages: your homepage, top service pages and your contact or checkout page.

## Fixing LCP (slow main content)
The "largest element" is usually a hero image, a large heading or a video poster.

- **Compress and resize images.** Do not upload a 4000-pixel photo to show at 800 pixels. Use modern formats such as WebP or AVIF.
- **Do not lazy-load the hero image.** Load it right away and give it high priority.
- **Use a fast host and a CDN.** Slow server response delays everything.
- **Cache pages.** Use page caching so the server does not rebuild each page for every visitor.
- **Reduce render-blocking code.** Defer non-essential scripts and CSS.
- **Preload key fonts** and use `font-display: swap` so text shows immediately.

## Fixing INP (slow interaction)
INP is hurt by heavy JavaScript that keeps the browser busy.

- Remove plugins, widgets and tracking scripts you do not need
- Delay chat widgets and third-party scripts until after the page loads
- Avoid large page builders' bloated add-ons
- Break up long tasks if you have a developer to help

## Fixing CLS (jumpy layout)
Layout shifts happen when content moves after it appears.

- Set **width and height** (or aspect ratio) on every image and video
- Reserve space for **ads, banners and embeds** so they do not push content down
- Avoid inserting content above existing content, such as late-loading cookie bars
- Load web fonts carefully to avoid text jumping when the font swaps

## Quick wins by platform
- **WordPress:** use a lightweight theme, a caching plugin, image optimisation and remove unused plugins.
- **Wix and Squarespace:** compress images before uploading, limit animations and embedded widgets.
- **Shopify:** choose a fast theme, limit installed apps and compress product images.
- **Custom or Next.js:** use the built-in image component, split code and keep third-party scripts minimal.

## A simple 5-step routine
1. Run PageSpeed Insights on your top five pages.
2. Fix the biggest image issues first.
3. Remove or delay unneeded scripts and plugins.
4. Set dimensions for media and reserve space for ads and banners.
5. Re-test after changes and again after 28 days, because field data updates over a rolling window.

## Mobile first
Most small business visitors arrive on phones, often on slower connections. Test on a real mid-range phone, not just a fast laptop. Make buttons large enough to tap and keep forms short.

## Frequently Asked Questions
### What is a good PageSpeed score?
Scores out of 100 are a lab estimate. Focus on whether your real-user Core Web Vitals pass, and on actual load times your visitors experience, rather than chasing a perfect number.

### Why is my lab score good but Search Console says "Poor"?
Lab tests use simulated conditions. Search Console uses data from real users, whose devices and networks may be slower than the test.

### How long until improvements show up in Search Console?
Field data is collected over about 28 days, so changes take several weeks to be fully reflected.

### Will ads make my site slower?
They can. Use reserved ad space to avoid layout shifts, load ads below the fold where it makes sense, and avoid stacking too many ad units.

## Final checklist
- [ ] Hero image compressed and loading early
- [ ] Unneeded plugins and scripts removed
- [ ] Image dimensions set everywhere
- [ ] Caching and CDN enabled
- [ ] Tested on a real phone
- [ ] Rechecked in Search Console

Faster pages help every other channel, from search to paid campaigns. Combine this with strong [titles and descriptions](/blog/how-to-write-title-tags-and-meta-descriptions) for better results from the same traffic.
