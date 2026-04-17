import type { Metadata, Viewport } from "next";
import { Inter, Cormorant_Garamond } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { site } from "@/lib/site";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#3d2817",
};

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — Meubles sur mesure Pic Saint-Loup`,
    template: `%s — ${site.name}`,
  },
  description:
    "Atelier d'ébéniste éco-responsable en Hérault. Meubles sur mesure, rénovation et surcyclage. Marc Knoepflin intervient sur Montpellier et Gard.",
  keywords: [
    "ébéniste Montpellier",
    "ébéniste Hérault",
    "ébéniste Pic Saint-Loup",
    "meuble sur mesure Montpellier",
    "meuble bois massif sur mesure",
    "rénovation meuble ancien Hérault",
    "surcyclage meuble",
    "artisan d'art écoresponsable",
    "agencement intérieur sur mesure Montpellier",
    "Marc Knoepflin ébéniste",
    "ébéniste Saint-Bauzille-de-Montmel",
    "ébéniste Nîmes",
  ],
  authors: [{ name: site.owner }],
  creator: site.owner,
  openGraph: {
    type: "website",
    locale: site.locale,
    url: site.url,
    siteName: site.name,
    title: site.name,
    description: site.description,
    images: [
      {
        url: "/images/projects/hero-table-a-jeu.webp",
        width: 1953,
        height: 1300,
        alt: site.name,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: site.name,
    description: site.description,
    images: ["/images/projects/hero-table-a-jeu.webp"],
  },
  alternates: { canonical: site.url },
  robots: { index: true, follow: true, "max-image-preview": "large" },
  icons: {
    icon: "/icon.png",
    apple: "/apple-icon.png",
  },
};

const orgJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["ProfessionalService", "HomeAndConstructionBusiness"],
      "@id": `${site.url}/#organization`,
      name: site.name,
      alternateName: [site.shortName, "Atelier MKN — Marc Knoepflin"],
      founder: {
        "@type": "Person",
        name: site.owner,
        jobTitle: "Ébéniste, artisan d'art",
      },
      url: site.url,
      image: `${site.url}/images/portraits/marc-portrait.webp`,
      logo: `${site.url}/images/logos/logo-main.png`,
      telephone: site.contact.phone || undefined,
      email: site.contact.email,
      priceRange: "€€",
      description: site.description,
      slogan: site.tagline,
      knowsAbout: [
        "Ébénisterie",
        "Meuble sur mesure",
        "Restauration de mobilier",
        "Surcyclage",
        "Agencement intérieur",
        "Bois massif",
        "Chêne",
        "Noyer",
        "Frêne",
      ],
      sameAs: [
        site.contact.instagram,
        site.contact.facebook,
        "https://www.metiersdart-occitanie.com/artisans_dart/ebenisterie-mkn/",
      ],
      address: {
        "@type": "PostalAddress",
        addressLocality: site.address.locality,
        addressRegion: site.address.region,
        postalCode: site.address.postalCode,
        addressCountry: site.address.country,
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: site.address.latitude,
        longitude: site.address.longitude,
      },
      hasMap: `https://www.google.com/maps?q=${site.address.latitude},${site.address.longitude}`,
      areaServed: [
        { "@type": "City", name: "Montpellier" },
        { "@type": "City", name: "Nîmes" },
        { "@type": "City", name: "Castries" },
        { "@type": "City", name: "Sommières" },
        { "@type": "City", name: "Lunel" },
        { "@type": "City", name: "Ganges" },
        { "@type": "AdministrativeArea", name: "Hérault" },
        { "@type": "AdministrativeArea", name: "Gard" },
        { "@type": "Place", name: "Grand Pic Saint-Loup" },
        {
          "@type": "GeoCircle",
          geoMidpoint: {
            "@type": "GeoCoordinates",
            latitude: site.address.latitude,
            longitude: site.address.longitude,
          },
          geoRadius: "50000",
        },
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Prestations d'ébénisterie",
        itemListElement: [
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Mobilier sur mesure",
              description: "Création de meubles sur mesure en bois massif",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Rénovation et surcyclage de mobilier",
              description: "Restauration et surcyclage de meubles anciens",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Agencement intérieur",
              description: "Bibliothèques, dressings et menuiserie d'intérieur",
            },
          },
        ],
      },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="fr-FR"
      className={`${inter.variable} ${cormorant.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[var(--color-cream-100)] text-[var(--color-ink)]">
        <Script
          id="ld-organization"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
