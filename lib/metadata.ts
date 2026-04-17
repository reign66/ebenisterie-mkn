import type { Metadata } from "next";
import { site } from "@/lib/site";

type PageMetaInput = {
  title: string;
  description: string;
  path: string;
  image?: string;
};

export function pageMetadata({ title, description, path, image }: PageMetaInput): Metadata {
  const url = `${site.url}${path}`;
  const ogImage = image ?? "/images/projects/hero-table-a-jeu.webp";
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      locale: site.locale,
      url,
      siteName: site.name,
      title,
      description,
      images: [{ url: ogImage, width: 1953, height: 1300, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
  };
}

export const pageMeta = {
  home: {
    title: "Ébénisterie MKN — Meubles sur mesure Pic Saint-Loup",
    description:
      "Atelier d'ébéniste éco-responsable en Hérault. Meubles sur mesure, rénovation et surcyclage. Marc Knoepflin intervient sur Montpellier et Gard.",
    path: "/",
  },
  mobilier: {
    title: "Meuble sur mesure bois massif — Montpellier & Hérault",
    description:
      "Tables, bibliothèques, dressings et bureaux sur mesure en chêne ou noyer français. Conception et fabrication artisanale à 30 min de Montpellier.",
    path: "/mobilier-sur-mesure",
  },
  renovation: {
    title: "Rénovation & surcyclage de meubles anciens — Hérault",
    description:
      "Redonner vie à vos meubles anciens : restauration, décapage, transformation. Ébéniste éco-responsable basé en Pic Saint-Loup, interventions Hérault et Gard.",
    path: "/renovation-surcyclage",
  },
  agencement: {
    title: "Agencement intérieur sur mesure à Montpellier",
    description:
      "Aménagement de cuisines, dressings, bibliothèques et espaces pro sur mesure. Conception, fabrication et pose par un ébéniste du Grand Pic Saint-Loup.",
    path: "/agencement-interieur",
  },
  portfolio: {
    title: "Réalisations — Meubles et agencements bois massif",
    description:
      "Portfolio de pièces uniques créées par l'ébéniste Marc Knoepflin : tables, bibliothèques, cuisines, meubles restaurés. Inspirations pour votre projet.",
    path: "/portfolio",
  },
  about: {
    title: "Marc Knoepflin, ébéniste éco-responsable — MKN",
    description:
      "Marc Knoepflin, artisan ébéniste en Pic Saint-Loup, travaille des bois locaux PEFC. Démarche éco-responsable, surcyclage, fabrication française.",
    path: "/a-propos",
  },
  contact: {
    title: "Contact — Ébéniste Pic Saint-Loup & Montpellier",
    description:
      "Discutons de votre projet sur mesure ou de restauration. Ébénisterie MKN — Saint-Bauzille-de-Montmel (34160). Devis gratuit, réponse sous 48 h.",
    path: "/contact",
  },
  localisation: {
    title: "Zones d'intervention — Montpellier, Hérault, Gard",
    description:
      "Ébénisterie MKN intervient dans 50 km autour de Saint-Bauzille-de-Montmel : Montpellier, Nîmes, Sommières, Lunel, Ganges, Grand Pic Saint-Loup.",
    path: "/localisation",
  },
  legal: {
    title: "Mentions légales & cookies",
    description:
      "Mentions légales, RGPD et politique cookies du site Ébénisterie MKN — Marc Knoepflin, artisan ébéniste en Pic Saint-Loup.",
    path: "/mentions-legales",
  },
} as const;
