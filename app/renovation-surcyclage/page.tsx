import Image from "next/image";
import type { Metadata } from "next";
import PageHeader from "@/components/page-header";
import Reveal from "@/components/reveal";
import ProjectCard from "@/components/project-card";
import CtaBand from "@/components/cta-band";
import { projects, services } from "@/lib/site";

const service = services.find((s) => s.slug === "renovation-surcyclage")!;

export const metadata: Metadata = {
  title: "Rénovation & surcyclage de meubles — Ébéniste Hérault",
  description:
    "Restauration de meubles anciens, surcyclage et réparation de placages en Hérault et Gard. Redonner vie aux pièces de famille avec les gestes d'un ébéniste d'art.",
  openGraph: {
    title: "Rénovation & surcyclage — Ébénisterie MKN",
    description:
      "Restauration respectueuse du patrimoine, surcyclage créatif, rebouchage, placage et finitions traditionnelles. Atelier MKN en Pic Saint-Loup.",
  },
};

export default function RenovationPage() {
  const renovationProjects = projects.filter((p) => p.category === "renovation");

  return (
    <>
      <PageHeader
        eyebrow="Redonner vie"
        title="Rénovation & surcyclage — prolonger l'histoire du bois."
        lede={service.description}
      />

      <section className="container-tight">
        <Reveal>
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-md">
            <Image
              src="/images/projects/armoire-noyer.webp"
              alt="Armoire Louis-Philippe en noyer — restauration par l'Ébénisterie MKN"
              fill
              sizes="(max-width: 1200px) 100vw, 1200px"
              priority
              className="object-cover"
            />
          </div>
        </Reveal>
      </section>

      {/* Before/after paragraph */}
      <section className="container-tight py-20 md:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <div className="lg:col-span-5">
            <Reveal>
              <p className="text-[10px] uppercase tracking-[0.3em] text-[var(--color-wood-400)] mb-4">
                Avant / après
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="font-serif text-3xl md:text-5xl text-[var(--color-wood-900)] leading-[1.05] text-balance">
                Un meuble qui vous a été transmis mérite mieux qu&apos;un oubli.
              </h2>
            </Reveal>
          </div>
          <div className="lg:col-span-7 space-y-5 text-[var(--color-ink-soft)] text-base md:text-lg leading-relaxed">
            <Reveal>
              <p>
                Avant d&apos;ouvrir la boîte à outils, nous prenons le temps de
                diagnostiquer la pièce : essence, assemblages d&apos;origine,
                finitions, traces d&apos;usage. Une commode Louis-Philippe, une
                table Art Déco, un buffet rustique : chaque meuble raconte
                quelque chose qu&apos;il ne faut pas effacer.
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <p>
                Ensuite viennent les gestes : décapage respectueux, rebouchage à
                la pâte à bois ou à la baguette, reprise des placages anciens au
                tampon, traitement insecticide si nécessaire, finitions à la
                cire d&apos;abeille, à la gomme-laque ou à l&apos;huile dure.
              </p>
            </Reveal>
            <Reveal delay={0.2}>
              <p>
                Le surcyclage, enfin, transforme ce qui paraissait perdu :
                réhausser une commode en console, fusionner deux portes en
                bibliothèque, patiner à neuf une pièce chinée. Une démarche
                écologique — rien ne se jette, tout se pense.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Bullets */}
      <section className="bg-[var(--color-cream-50)] border-y border-[var(--color-border)]">
        <div className="container-tight py-20 md:py-28">
          <div className="max-w-2xl mb-12">
            <Reveal>
              <p className="text-[10px] uppercase tracking-[0.3em] text-[var(--color-wood-400)] mb-4">
                Ce que nous savons faire
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="font-serif text-3xl md:text-5xl text-[var(--color-wood-900)] leading-[1.05] text-balance">
                Des gestes précis, adaptés à chaque pièce.
              </h2>
            </Reveal>
          </div>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {service.bullets.map((b, i) => (
              <Reveal as="li" key={b} delay={0.05 + i * 0.06}>
                <div className="flex items-start gap-4 p-6 rounded-md border border-[var(--color-border)] bg-[var(--color-cream-100)] h-full">
                  <span className="font-serif text-xl text-[var(--color-wood-400)] shrink-0">
                    0{i + 1}
                  </span>
                  <p className="text-[var(--color-ink-soft)] leading-relaxed">
                    {b}
                  </p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Gallery */}
      <section className="container-tight py-20 md:py-28">
        <div className="max-w-2xl mb-12">
          <Reveal>
            <p className="text-[10px] uppercase tracking-[0.3em] text-[var(--color-wood-400)] mb-4">
              Rénovations récentes
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="font-serif text-3xl md:text-5xl text-[var(--color-wood-900)] leading-[1.05] text-balance">
              Quelques meubles qui ont retrouvé leur élan.
            </h2>
          </Reveal>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-7">
          {renovationProjects.map((project, i) => (
            <Reveal key={project.slug} delay={0.05 + (i % 3) * 0.08}>
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
      </section>

      <CtaBand
        heading="Un meuble abîmé, chiné ou hérité ? Parlons-en."
        body="Envoyez-nous quelques photos et les dimensions : nous revenons vers vous avec un diagnostic honnête et un devis gratuit."
        buttonLabel="Rénover votre meuble"
        buttonHref="/contact"
      />
    </>
  );
}
