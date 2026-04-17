import Image from "next/image";
import type { Metadata } from "next";
import PageHeader from "@/components/page-header";
import Reveal from "@/components/reveal";
import ValuePillars from "@/components/value-pillars";
import CtaBand from "@/components/cta-band";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "À propos — Marc Knoepflin, ébéniste d'art en Pic Saint-Loup",
  description:
    "Portrait de Marc Knoepflin, ébéniste écoresponsable. D'un parcours de graphiste au travail du bois massif, dans son atelier à Saint-Bauzille-de-Montmel.",
  openGraph: {
    title: "Marc Knoepflin — Ébénisterie MKN",
    description:
      "Du dessin au bois massif : l'histoire d'un ébéniste passionné, installé en Pic Saint-Loup, qui défend une démarche écoresponsable et artisanale.",
  },
};

const partners = [
  { src: "/images/partners/pic-saint-loup.png", alt: "Communauté de communes du Grand Pic Saint-Loup" },
  { src: "/images/partners/biodi.png", alt: "Biodi — distributeur de bois responsable" },
  { src: "/images/partners/vin.png", alt: "Domaines viticoles du Pic Saint-Loup" },
  { src: "/images/partners/stb.jpg", alt: "Scierie régionale STB, partenaire essences locales" },
];

export default function AProposPage() {
  return (
    <>
      <PageHeader
        eyebrow="À propos"
        title="Marc Knoepflin, ébéniste du Pic Saint-Loup."
        lede="Un parcours de graphiste, un virage vers le bois, une installation au pied des falaises — et un atelier qui défend des gestes patients, des essences locales et des pièces faites pour durer."
      />

      <section className="container-tight pb-20 md:pb-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <div className="lg:col-span-5">
            <Reveal>
              <div className="relative aspect-[4/5] w-full rounded-md overflow-hidden">
                <Image
                  src="/images/portraits/marc-portrait.webp"
                  alt="Portrait de Marc Knoepflin, ébéniste de l'Ébénisterie MKN, à l'atelier de Saint-Bauzille-de-Montmel"
                  fill
                  priority
                  sizes="(max-width: 1024px) 90vw, 40vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="mt-4 text-xs uppercase tracking-[0.25em] text-[var(--color-ink-muted)]">
                Marc Knoepflin — atelier MKN, Saint-Bauzille-de-Montmel
              </figcaption>
            </Reveal>
          </div>

          <div className="lg:col-span-7 lg:pt-6">
            <div className="space-y-6 text-[var(--color-ink-soft)] text-base md:text-lg leading-relaxed">
              <Reveal>
                <p className="first-letter:font-serif first-letter:text-5xl first-letter:float-left first-letter:mr-2 first-letter:mt-1 first-letter:text-[var(--color-wood-700)] first-letter:leading-none">
                  Avant de toucher le bois, j&apos;ai longtemps touché le papier.
                  Graphiste de formation, j&apos;ai passé une dizaine
                  d&apos;années à composer des logos, des affiches, des systèmes
                  de signes. J&apos;y ai aimé la rigueur du trait, la hiérarchie
                  des proportions, la patience qu&apos;il faut pour voir venir
                  une forme juste.
                </p>
              </Reveal>
              <Reveal delay={0.05}>
                <p>
                  Puis il y a eu ce moment — un stage, un vieil établi, une
                  odeur de sciure — où j&apos;ai senti que la matière me
                  manquait. Le dessin ne me suffisait plus : je voulais que la
                  ligne devienne un meuble, que le geste ait un poids et une
                  résistance, que la pièce finie serve quelqu&apos;un pendant
                  des décennies.
                </p>
              </Reveal>
              <Reveal delay={0.1}>
                <p>
                  Je me suis formé à l&apos;ébénisterie auprès d&apos;artisans
                  de métier, dans plusieurs ateliers, en apprenant les
                  assemblages traditionnels — tenons et mortaises, queues
                  d&apos;aronde, placage au tampon. J&apos;ai ensuite choisi le
                  Pic Saint-Loup pour m&apos;installer : pour la lumière, pour
                  les scieries régionales, pour la proximité avec Montpellier et
                  le Gard.
                </p>
              </Reveal>
              <Reveal delay={0.15}>
                <p>
                  L&apos;atelier MKN est né en {site.founded}. Depuis, j&apos;y
                  dessine et réalise des meubles sur mesure, restaure des
                  pièces anciennes, conçois des agencements sur site — toujours
                  avec les mêmes exigences : essences locales et certifiées,
                  finitions naturelles à l&apos;huile dure, et un seul
                  interlocuteur du croquis jusqu&apos;à la pose.
                </p>
              </Reveal>
              <Reveal delay={0.2}>
                <p className="font-serif italic text-xl md:text-2xl text-[var(--color-wood-800)] leading-snug border-l-2 border-[var(--color-wood-300)] pl-6">
                  « Un meuble bien fait, c&apos;est un peu d&apos;un territoire
                  qui reste chez vous — l&apos;odeur du chêne, la mémoire du
                  tilleul, les mains qui l&apos;ont assemblé. »
                </p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <ValuePillars />

      {/* Partners strip */}
      <section className="container-tight pb-20 md:pb-28">
        <Reveal>
          <p className="text-[10px] uppercase tracking-[0.3em] text-[var(--color-wood-400)] mb-8 text-center">
            Partenaires & réseaux
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="flex flex-wrap items-center justify-center gap-x-14 gap-y-8">
            {partners.map((p) => (
              <div key={p.src} className="relative h-14 w-32 opacity-70 hover:opacity-100 transition-opacity">
                <Image
                  src={p.src}
                  alt={p.alt}
                  fill
                  sizes="180px"
                  className="object-contain grayscale hover:grayscale-0 transition-all"
                />
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      <CtaBand
        heading="Envie de rencontrer l'atelier ?"
        body="Sur rendez-vous, je vous ouvre les portes de l'atelier pour parler projet, toucher les essences et choisir ensemble la matière juste."
        buttonLabel="Écrire à MKN"
        buttonHref="/contact"
      />
    </>
  );
}
