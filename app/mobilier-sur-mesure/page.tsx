import Image from "next/image";
import type { Metadata } from "next";
import PageHeader from "@/components/page-header";
import Reveal from "@/components/reveal";
import ProjectCard from "@/components/project-card";
import CtaBand from "@/components/cta-band";
import { projects, services } from "@/lib/site";

const service = services.find((s) => s.slug === "mobilier-sur-mesure")!;

export const metadata: Metadata = {
  title: "Mobilier sur mesure — Ébéniste à Montpellier & Pic Saint-Loup",
  description:
    "Création de meubles sur mesure en bois massif — chêne, noyer, frêne. Études, plans 3D, assemblages traditionnels. Atelier MKN en Pic Saint-Loup, Hérault.",
  openGraph: {
    title: "Mobilier sur mesure — Ébénisterie MKN",
    description:
      "De l'esquisse à la livraison : meubles uniques conçus pour votre espace, essences locales, finitions huilées. Montpellier, Hérault, Gard.",
  },
};

const process = [
  {
    step: "01",
    title: "Dessin & rencontre",
    body: "Visite, écoute, relevé des dimensions. Croquis, plans et rendus 3D pour caler l'intention et le budget avant toute découpe.",
  },
  {
    step: "02",
    title: "Choix des essences",
    body: "Chêne français, noyer, frêne olivier, châtaignier… Nous sélectionnons le bois selon votre usage, la lumière du lieu et nos scieries partenaires certifiées PEFC.",
  },
  {
    step: "03",
    title: "Atelier",
    body: "Débits, rabotage, assemblages à tenons et mortaises, collages, ponçages progressifs, finitions à l'huile dure ou à la cire. Chaque étape est visible à l'atelier.",
  },
  {
    step: "04",
    title: "Livraison & pose",
    body: "Transport soigné en région, pose sur site, ajustements. Le meuble est remis avec ses recommandations d'entretien pour durer des décennies.",
  },
];

export default function MobilierSurMesurePage() {
  const creationProjects = projects.filter((p) => p.category === "creation");
  const agencementAsInspiration = projects.filter(
    (p) => p.category === "agencement"
  );

  return (
    <>
      <PageHeader
        eyebrow="Créer"
        title="Mobilier sur mesure, dessiné pour votre vie."
        lede={service.description}
      />

      {/* Hero image */}
      <section className="container-tight">
        <Reveal>
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-md">
            <Image
              src="/images/projects/plateau-table-chene.webp"
              alt="Plateau de table à manger en chêne massif — création Ébénisterie MKN"
              fill
              sizes="(max-width: 1200px) 100vw, 1200px"
              priority
              className="object-cover"
            />
          </div>
        </Reveal>
      </section>

      {/* Bullets */}
      <section className="container-tight py-20 md:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
          <div className="lg:col-span-5">
            <Reveal>
              <p className="text-[10px] uppercase tracking-[0.3em] text-[var(--color-wood-400)] mb-4">
                Un meuble qui vous ressemble
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="font-serif text-3xl md:text-5xl text-[var(--color-wood-900)] leading-[1.05] text-balance">
                Chaque pièce est une réponse à un lieu et à un usage.
              </h2>
            </Reveal>
          </div>
          <div className="lg:col-span-7">
            <ul className="space-y-5">
              {service.bullets.map((b, i) => (
                <Reveal as="li" key={b} delay={0.1 + i * 0.08}>
                  <div className="flex items-start gap-5 py-3 border-b border-[var(--color-border)]">
                    <span className="font-serif text-xl text-[var(--color-wood-400)] shrink-0 w-8">
                      0{i + 1}
                    </span>
                    <p className="text-[var(--color-ink-soft)] text-base md:text-lg leading-relaxed">
                      {b}
                    </p>
                  </div>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Process timeline */}
      <section className="bg-[var(--color-cream-50)] border-y border-[var(--color-border)]">
        <div className="container-tight py-20 md:py-28">
          <div className="max-w-2xl mb-14">
            <Reveal>
              <p className="text-[10px] uppercase tracking-[0.3em] text-[var(--color-wood-400)] mb-4">
                La méthode
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="font-serif text-3xl md:text-5xl text-[var(--color-wood-900)] leading-[1.05] text-balance">
                Du dessin à la livraison, quatre étapes claires.
              </h2>
            </Reveal>
          </div>
          <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-10">
            {process.map((p, i) => (
              <Reveal as="li" key={p.step} delay={0.1 + i * 0.08}>
                <div className="relative pl-0">
                  <span className="font-serif text-5xl text-[var(--color-wood-300)] leading-none">
                    {p.step}
                  </span>
                  <h3 className="mt-4 font-serif text-2xl text-[var(--color-wood-900)]">
                    {p.title}
                  </h3>
                  <p className="mt-3 text-sm text-[var(--color-ink-soft)] leading-relaxed">
                    {p.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Gallery */}
      <section className="container-tight py-20 md:py-28">
        <div className="max-w-2xl mb-12">
          <Reveal>
            <p className="text-[10px] uppercase tracking-[0.3em] text-[var(--color-wood-400)] mb-4">
              Quelques créations
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="font-serif text-3xl md:text-5xl text-[var(--color-wood-900)] leading-[1.05] text-balance">
              Des pièces sorties de l&apos;atelier.
            </h2>
          </Reveal>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-7">
          {[...creationProjects, ...agencementAsInspiration.slice(0, 4)].map(
            (project, i) => (
              <Reveal key={project.slug} delay={0.05 + (i % 3) * 0.08}>
                <ProjectCard project={project} />
              </Reveal>
            )
          )}
        </div>
      </section>

      <CtaBand
        heading="Un projet de meuble en tête ? Racontez-le nous."
        body="Un échange, un relevé, un devis sous 7 jours. Aucune pression : nous n'acceptons que les projets que nous saurons porter pleinement."
        buttonLabel="Créer votre meuble"
        buttonHref="/contact"
      />
    </>
  );
}
