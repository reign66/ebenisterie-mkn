import type { Metadata } from "next";
import PageHeader from "@/components/page-header";
import PortfolioGrid from "@/components/portfolio-grid";
import CtaBand from "@/components/cta-band";

export const metadata: Metadata = {
  title: "Portfolio — Créations, agencements et rénovations en bois",
  description:
    "Découvrez les réalisations de l'Ébénisterie MKN : meubles sur mesure, bibliothèques, dressings, garde-corps et restaurations. Atelier en Pic Saint-Loup, Hérault.",
  openGraph: {
    title: "Portfolio — Ébénisterie MKN",
    description:
      "Meubles, agencements et rénovations en bois massif. Chêne, noyer, frêne, ipé — chaque projet est unique.",
  },
};

export default function PortfolioPage() {
  return (
    <>
      <PageHeader
        eyebrow="Portfolio"
        title="Des pièces nées dans l'atelier du Pic Saint-Loup."
        lede="Un échantillon représentatif — créations sur mesure, agencements intérieurs et rénovations — avec le bois, les essences et les gestes que nous défendons."
      />

      <div className="container-tight pb-20 md:pb-28">
        <PortfolioGrid />
      </div>

      <CtaBand
        heading="Une réalisation vous parle ? La vôtre peut naître ici."
        body="Chaque projet commence par un échange. Partagez-nous vos envies et votre espace — nous imaginerons la pièce juste pour vous."
        buttonLabel="Écrire à MKN"
        buttonHref="/contact"
      />
    </>
  );
}
