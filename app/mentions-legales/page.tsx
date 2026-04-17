import type { Metadata } from "next";
import PageHeader from "@/components/page-header";
import Reveal from "@/components/reveal";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Mentions légales — Ébénisterie MKN",
  description:
    "Mentions légales du site Ébénisterie MKN : éditeur, hébergement, propriété intellectuelle, données personnelles et cookies.",
  robots: { index: true, follow: false },
};

export default function MentionsLegalesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Informations légales"
        title="Mentions légales"
        lede="Dernière mise à jour : avril 2026. Cette page rassemble les informations réglementaires relatives au site ebenisterie-mkn.fr."
      />

      <section className="container-tight pb-20 md:pb-28">
        <div className="max-w-3xl space-y-12 text-[var(--color-ink-soft)] leading-relaxed">
          <Reveal as="article">
            <h2 className="font-serif text-2xl md:text-3xl text-[var(--color-wood-900)] mb-4">
              Éditeur du site
            </h2>
            <p>
              Le site <strong>ebenisterie-mkn.fr</strong> est édité par{" "}
              <strong>{site.owner}</strong>, ébéniste — entreprise individuelle.
            </p>
            <ul className="mt-4 space-y-1 text-sm">
              <li>Siège : {site.address.locality} ({site.address.postalCode}), {site.address.region}, France</li>
              <li>SIRET : En cours de mise à jour</li>
              <li>Email : {site.contact.email}</li>
              <li>Activité : ébénisterie d&apos;art, agencement, rénovation de mobilier</li>
            </ul>
          </Reveal>

          <Reveal as="article">
            <h2 className="font-serif text-2xl md:text-3xl text-[var(--color-wood-900)] mb-4">
              Directeur de la publication
            </h2>
            <p>{site.owner}, en qualité de responsable de l&apos;entreprise individuelle.</p>
          </Reveal>

          <Reveal as="article">
            <h2 className="font-serif text-2xl md:text-3xl text-[var(--color-wood-900)] mb-4">
              Hébergeur
            </h2>
            <p>
              Le site est hébergé par <strong>Vercel Inc.</strong>, 340 S Lemon
              Ave #4133, Walnut, CA 91789, États-Unis. Site :{" "}
              <a
                href="https://vercel.com"
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-2 hover:text-[var(--color-wood-700)]"
              >
                vercel.com
              </a>
              .
            </p>
          </Reveal>

          <Reveal as="article">
            <h2 className="font-serif text-2xl md:text-3xl text-[var(--color-wood-900)] mb-4">
              Propriété intellectuelle
            </h2>
            <p>
              L&apos;ensemble des contenus présents sur le site — textes,
              photographies, dessins, illustrations, vidéos, logos, charte
              graphique et identité visuelle — est la propriété exclusive de{" "}
              {site.name} ou de ses ayants-droit. Toute reproduction,
              représentation, modification, publication ou adaptation, totale
              ou partielle, est interdite sans accord écrit préalable.
            </p>
            <p className="mt-3">
              Les photographies des réalisations sont la propriété de{" "}
              {site.owner} et ne peuvent être réutilisées à des fins
              commerciales sans autorisation.
            </p>
          </Reveal>

          <Reveal as="article">
            <h2 className="font-serif text-2xl md:text-3xl text-[var(--color-wood-900)] mb-4">
              Données personnelles (RGPD)
            </h2>
            <p>
              Conformément au Règlement Général sur la Protection des Données
              (UE 2016/679) et à la loi « Informatique et Libertés », les
              données collectées via le formulaire de contact sont utilisées
              uniquement pour répondre à votre demande. Elles ne sont ni
              cédées, ni revendues, ni utilisées à des fins de prospection
              commerciale.
            </p>
            <p className="mt-3">
              Les données sont conservées pour une durée maximale de trois ans
              à compter du dernier échange. Vous disposez d&apos;un droit
              d&apos;accès, de rectification, d&apos;effacement, de portabilité
              et d&apos;opposition, que vous pouvez exercer à tout moment en
              écrivant à{" "}
              <a
                href={`mailto:${site.contact.email}`}
                className="underline underline-offset-2 hover:text-[var(--color-wood-700)]"
              >
                {site.contact.email}
              </a>
              . Vous pouvez également introduire une réclamation auprès de la
              CNIL ({" "}
              <a
                href="https://www.cnil.fr"
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-2 hover:text-[var(--color-wood-700)]"
              >
                www.cnil.fr
              </a>
              ).
            </p>
          </Reveal>

          <Reveal as="article">
            <h2 className="font-serif text-2xl md:text-3xl text-[var(--color-wood-900)] mb-4">
              Cookies
            </h2>
            <p>
              Le site ne dépose aucun cookie publicitaire ni traceur tiers. Des
              cookies strictement nécessaires au fonctionnement (session,
              préférences d&apos;affichage) peuvent être utilisés. Des outils
              de mesure d&apos;audience anonymisés peuvent être mis en place
              dans le respect des recommandations de la CNIL.
            </p>
          </Reveal>

          <Reveal as="article">
            <h2 className="font-serif text-2xl md:text-3xl text-[var(--color-wood-900)] mb-4">
              Crédits
            </h2>
            <p>
              Conception, direction artistique et photographies :{" "}
              {site.owner}. Développement du site : Next.js, Tailwind CSS,
              Motion. Typographies : Cormorant Garamond et Inter (Google
              Fonts).
            </p>
          </Reveal>

          <Reveal as="article">
            <h2 className="font-serif text-2xl md:text-3xl text-[var(--color-wood-900)] mb-4">
              Contact
            </h2>
            <p>
              Pour toute question relative aux présentes mentions légales :{" "}
              <a
                href={`mailto:${site.contact.email}`}
                className="underline underline-offset-2 hover:text-[var(--color-wood-700)]"
              >
                {site.contact.email}
              </a>
              .
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
