import Image from "next/image";
import type { Metadata } from "next";
import PageHeader from "@/components/page-header";
import Reveal from "@/components/reveal";
import ProjectCard from "@/components/project-card";
import CtaBand from "@/components/cta-band";
import { projects, services } from "@/lib/site";

const service = services.find((s) => s.slug === "agencement-interieur")!;

export const metadata: Metadata = {
  title: "Agencement intérieur sur mesure — Montpellier & Pic Saint-Loup",
  description:
    "Bibliothèques, dressings, garde-corps, cuisines et menuiserie d'intérieur en Hérault et Gard. Agencement sur mesure en bois massif par l'Ébénisterie MKN.",
  openGraph: {
    title: "Agencement intérieur sur mesure — Ébénisterie MKN",
    description:
      "Aménager un lieu de vie avec du bois juste : bibliothèques, dressings, garde-corps, cuisines. Atelier MKN en Pic Saint-Loup.",
  },
};

const typicalProjects = [
  {
    title: "Bibliothèques murales",
    body: "Toute hauteur, en chêne, frêne ou latté plaqué. Ajustées au mur, éclairage intégré possible.",
  },
  {
    title: "Dressings & rangements",
    body: "Dressings d'angle, placards coulissants, tiroirs à l'anglaise. Finitions intérieures soignées.",
  },
  {
    title: "Garde-corps & escaliers",
    body: "Garde-corps en ipé, frêne ou acier + bois. Mains courantes tournées, ouvrages aux normes.",
  },
  {
    title: "Cuisines & buanderies",
    body: "Façades bois massif, plans stratifiés, plans de travail en noyer ou chêne huilé.",
  },
  {
    title: "Meubles d'entrée",
    body: "Bancs, vestiaires intégrés, portes cintrées, mélanges bois-laiton patiné.",
  },
  {
    title: "Cloisons ajourées",
    body: "Séparations légères en tasseaux, claustras, structures bois pour sculpter l'espace.",
  },
];

export default function AgencementPage() {
  const agencementProjects = projects.filter((p) => p.category === "agencement");

  return (
    <>
      <PageHeader
        eyebrow="Aménager"
        title="Agencement intérieur, ajusté au millimètre."
        lede={service.description}
      />

      <section className="container-tight">
        <Reveal>
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-md">
            <Image
              src="/images/projects/double-bibliotheque.webp"
              alt="Paire de bibliothèques en latté plaqué frêne olivier — agencement Ébénisterie MKN"
              fill
              sizes="(max-width: 1200px) 100vw, 1200px"
              priority
              className="object-cover"
            />
          </div>
        </Reveal>
      </section>

      {/* Intro + bullets */}
      <section className="container-tight py-20 md:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
          <div className="lg:col-span-5">
            <Reveal>
              <p className="text-[10px] uppercase tracking-[0.3em] text-[var(--color-wood-400)] mb-4">
                Un bois qui sculpte l&apos;espace
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="font-serif text-3xl md:text-5xl text-[var(--color-wood-900)] leading-[1.05] text-balance">
                Un mur, un couloir, une niche — autant d&apos;occasions de
                dessiner.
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

      {/* Typical projects */}
      <section className="bg-[var(--color-cream-50)] border-y border-[var(--color-border)]">
        <div className="container-tight py-20 md:py-28">
          <div className="max-w-2xl mb-14">
            <Reveal>
              <p className="text-[10px] uppercase tracking-[0.3em] text-[var(--color-wood-400)] mb-4">
                Projets types
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="font-serif text-3xl md:text-5xl text-[var(--color-wood-900)] leading-[1.05] text-balance">
                Ce que nous agençons, concrètement.
              </h2>
            </Reveal>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {typicalProjects.map((p, i) => (
              <Reveal key={p.title} delay={0.05 + i * 0.06}>
                <div className="p-7 rounded-md border border-[var(--color-border)] bg-[var(--color-cream-100)] h-full hover-lift">
                  <h3 className="font-serif text-xl text-[var(--color-wood-900)] mb-3">
                    {p.title}
                  </h3>
                  <p className="text-sm text-[var(--color-ink-soft)] leading-relaxed">
                    {p.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="container-tight py-20 md:py-28">
        <div className="max-w-2xl mb-12">
          <Reveal>
            <p className="text-[10px] uppercase tracking-[0.3em] text-[var(--color-wood-400)] mb-4">
              Agencements récents
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="font-serif text-3xl md:text-5xl text-[var(--color-wood-900)] leading-[1.05] text-balance">
              Des aménagements pensés pour durer.
            </h2>
          </Reveal>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-7">
          {agencementProjects.map((project, i) => (
            <Reveal key={project.slug} delay={0.05 + (i % 3) * 0.08}>
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
      </section>

      <CtaBand
        heading="Une bibliothèque, un dressing, un escalier à imaginer ?"
        body="Envoyez-nous un plan, quelques photos, une inspiration : nous venons sur place pour mesurer et chiffrer précisément."
        buttonLabel="Agencer votre intérieur"
        buttonHref="/contact"
      />
    </>
  );
}
