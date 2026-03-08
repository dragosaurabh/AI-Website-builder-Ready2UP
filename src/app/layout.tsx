import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SiteNest — Done-for-You Websites for Local Businesses",
  description:
    "SiteNest builds and manages your website so you can run your business. Professional websites, hosting, updates & support for restaurants, salons, clinics and more. Launch in 48 hours.",
  keywords: [
    "done for you website",
    "local business website",
    "website subscription",
    "managed website service",
    "SiteNest",
  ],
  openGraph: {
    title: "SiteNest — Done-for-You Websites for Local Businesses",
    description:
      "Professional websites, hosting, updates & support — all handled. Launch in 48 hours.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
        {/* Preload critical assets */}
        <link rel="preload" href="/lottie/hero-scene.json" as="fetch" crossOrigin="" />
        <link rel="preload" href="/svg/hero-scene-fallback.svg" as="image" />
        {/* JSON-LD Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "ProfessionalService",
              name: "SiteNest by Ready2UP",
              description:
                "Done-for-you website subscription for local businesses. Professional websites, hosting, updates & support — all managed.",
              url: "https://sitenest.in",
              serviceType: "Website Design and Management",
              areaServed: {
                "@type": "Country",
                name: "India",
              },
              provider: {
                "@type": "Organization",
                name: "Ready2UP",
              },
              offers: {
                "@type": "Offer",
                priceCurrency: "INR",
                description:
                  "Monthly website subscription plans for local businesses",
              },
            }),
          }}
        />
      </head>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
