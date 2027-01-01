import type { Metadata } from "next";
import { Cormorant_Garamond, Noto_Sans_Devanagari, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const devanagari = Noto_Sans_Devanagari({
  subsets: ["devanagari"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-devanagari",
  display: "swap",
});

const origin = "https://shreeji-furniture.panchalparth8696.chatgpt.site";
const ogImageUrl = `${origin}/images/v2/feature-hero-1440.webp`;

export const metadata: Metadata = {
  metadataBase: new URL(origin),
  title: "Shreeji Furniture Ahmedabad | Furniture & Turnkey Interior Contractor",
  description:
    "Furniture and interior contractor in Ranip, Ahmedabad. 22+ years of custom furniture, modular kitchens and complete 2 BHK, 3 BHK and 4 BHK turnkey interiors. Serving Ahmedabad and nearby areas.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Shreeji Furniture | From Empty Space to Your Dream Home",
    description:
      "One contractor. Everything covered. Furniture, kitchen, electrical, lighting and complete home interiors.",
    type: "website",
    locale: "en_IN",
    url: origin,
    siteName: "Shreeji Furniture",
    images: [
      {
        url: ogImageUrl,
        width: 1440,
        height: 810,
        alt: "Shreeji Furniture — complete home furniture and turnkey interiors in Ahmedabad",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Shreeji Furniture | Complete Home Interiors",
    description: "22+ years of craftsmanship. One trusted partner for your complete home.",
    images: [ogImageUrl],
  },
  icons: {
    icon: [
      { url: "/favicon-32x32.png?v=2", sizes: "32x32", type: "image/png" },
      { url: "/favicon-48x48.png?v=2", sizes: "48x48", type: "image/png" },
      { url: "/favicon-64x64.png?v=2", sizes: "64x64", type: "image/png" },
      { url: "/favicon-16x16.png?v=2", sizes: "16x16", type: "image/png" },
      { url: "/icon-192.png?v=2", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png?v=2", sizes: "512x512", type: "image/png" },
    ],
    shortcut: "/favicon-32x32.png?v=2",
    apple: [{ url: "/apple-touch-icon.png?v=2", sizes: "180x180", type: "image/png" }],
  },
};

const schema = {
  "@context": "https://schema.org",
  "@type": "HomeAndConstructionBusiness",
  name: "Shreeji Furniture",
  description:
    "Furniture & Interior Contractor providing complete home furniture and turnkey interior solutions, with 22+ years of experience.",
  url: origin,
  founder: {
    "@type": "Person",
    name: "Nilesh Panchal (Narayanbhai)",
  },
  logo: `${origin}/icon-512.png`,
  image: ogImageUrl,
  telephone: "+91-98247-34090",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Ranip",
    addressLocality: "Ahmedabad",
    addressRegion: "Gujarat",
    addressCountry: "IN",
  },
  areaServed: { "@type": "City", name: "Ahmedabad" },
  priceRange: "₹10–20+ Lakhs",
  sameAs: [
    "https://www.instagram.com/shreejifurniture_ahmedabad/",
    "https://www.facebook.com/profile.php?id=100082607265019",
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Complete Home Furniture & Interior Services",
    itemListElement: [
      "Complete Home Furniture",
      "Custom Furniture",
      "Modular Kitchen",
      "Bedroom Furniture",
      "Wardrobes",
      "TV Units",
      "Electrical Work",
      "Decorative Lighting",
      "False Ceiling",
      "Painting",
      "Curtains",
      "Bathroom Accessories",
      "Full Turnkey Interior Projects",
    ].map((name) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name } })),
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${jakarta.variable} ${devanagari.variable}`}
    >
      <body className="bg-background font-sans text-foreground antialiased selection:bg-[#E7DAC3] selection:text-[#241C16]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }}
        />
        {children}
      </body>
    </html>
  );
}
