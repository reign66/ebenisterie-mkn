import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Hero from "@/components/hero";
import Reveal from "@/components/reveal";
import ServiceCard from "@/components/service-card";
import ProjectCard from "@/components/project-card";
import StatsRow from "@/components/stats-row";
import ValuePillars from "@/components/value-pillars";
import TestimonialCarousel from "@/components/testimonial-carousel";
import CtaBand from "@/components/cta-band";
import Faq from "@/components/faq";
import { faqs, projects, services } from "@/lib/site";

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Ébénisterie MKN — Ébéniste d'art en Pic Saint-Loup (Hérault)",
  description:
    "Atelier d'ébénisterie en Pic Saint-Loup, entre Montpellier et le Gard. Meubles sur mesure, rénovation, agencement intérieur — une démarche écoresponsable, au cœur du bois.",
  openGraph: {
    title: "Ébénisterie MKN — Meubles sur mesure en Pic Saint-Loup",
    description:
      "Marc Knoepflin, ébéniste d'art. Mobilier sur mesure, rénovation de meubles anciens et agencement intérieur entre Montpellier, Hérault et Gard.",
  },
};

export default function HomePage() {
  const homeFaqs = faqs.slice(0, 4);
  const portfolioTeaser = projects.slice(0, 6);

  return (
    <>
      <Hero />

      {/* Intro — Bienvenue à l'atelier */}
      <section className="container-tight py-20 md:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          <Reveal as="div" className="lg:col-span-5">
            <div className="relative aspect-[4/5] w-full max-w-md rounded-md overflow-hidden">
              <Image
                src="/images/portraits/marc-portrait.webp"
                alt="Marc Knoepflin, ébéniste d'art de l'atelier MKN, en Pic Saint-Loup"
                fill
                sizes="(max-width: 1024px) 90vw, 40vw"
                className="object-cover"
              />
            </div>
          </Reveal>
          <div className="lg:col-span-7">
            <Reveal>
              <p className="text-[10px] uppercase tracking-[0.3em] text-[var(--color-wood-400)] mb-4">
                Bienvenue à l&apos;atelier
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="font-serif text-3xl md:text-5xl lg:text-6xl text-[var(--color-wood-900)] leading-[1.02] text-balance">
                Un geste artisanal, au service d&apos;un bois
                <span className="italic text-[var(--color-wood-500)]"> juste</span>.
              </h2>
            </Reveal>
            <Reveal delay={0.2}>
              <div className="mt-7 space-y-5 text-[var(--color-ink-soft)] text-base md:text-lg leading-relaxed max-w-xl">
                <p>
                  Je m&apos;appelle Marc Knoepflin. Après un parcours de graphiste,
                  j&apos;ai choisi d&apos;embrasser l&apos;ébénisterie pour prolonger
                  ce qui m&apos;attache au dessin : la justesse des proportions, la
                  patience du détail, la matière qui répond.
                </p>
                <p>
                  Depuis 2021, l&apos;atelier MKN est installé à
                  Saint-Bauzille-de-Montmel, au cœur du Grand Pic Saint-Loup.
                  J&apos;y conçois des pièces uniques en bois massif, avec des
                  essences responsables et les gestes de la tradition.
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.3}>
              <Link
                href="/a-propos"
                className="mt-8 inline-flex items-center gap-2 text-[var(--color-wood-700)] hover:text-[var(--color-wood-900)] transition-colors group"
              >
                <span className="border-b border-[var(--color-wood-700)]/40 group-hover:border-[var(--color-wood-900)] pb-0.5">
                  Rencontrer Marc
                </span>
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="container-tight py-20 md:py-28">
        <div className="flex items-end justify-between flex-wrap gap-6 mb-12 md:mb-16">
          <div className="max-w-xl">
            <Reveal>
              <p className="text-[10px] uppercase tracking-[0.3em] text-[var(--color-wood-400)] mb-4">
                Trois façons de travailler le bois
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="font-serif text-3xl md:text-5xl text-[var(--color-wood-900)] leading-[1.05] text-balance">
                Créer, rénover, agencer — toujours sur mesure.
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.2}>
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-2 text-sm text-[var(--color-wood-700)] hover:text-[var(--color-wood-900)]"
            >
              <span className="border-b border-[var(--color-wood-700)]/40 pb-0.5">
                Voir tout le portfolio
              </span>
              <ArrowRight className="size-4" />
            </Link>
          </Reveal>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {services.map((service, i) => (
            <Reveal key={service.slug} delay={0.1 + i * 0.08}>
              <ServiceCard service={service} />
            </Reveal>
          ))}
        </div>
      </section>

      <StatsRow />

      <ValuePillars />

      {/* Portfolio teaser */}
      <section className="bg-[var(--color-cream-50)] border-y border-[var(--color-border)]">
        <div className="container-tight py-20 md:py-28">
          <div className="flex items-end justify-between flex-wrap gap-6 mb-12">
            <div className="max-w-xl">
              <Reveal>
                <p className="text-[10px] uppercase tracking-[0.3em] text-[var(--color-wood-400)] mb-4">
                  Portfolio
                </p>
              </Reveal>
              <Reveal delay={0.1}>
                <h2 className="font-serif text-3xl md:text-5xl text-[var(--color-wood-900)] leading-[1.05] text-balance">
                  Quelques pièces sorties de l&apos;atelier.
                </h2>
              </Reveal>
            </div>
            <Reveal delay={0.2}>
              <Link
                href="/portfolio"
                className="inline-flex items-center gap-2 text-sm text-[var(--color-wood-700)] hover:text-[var(--color-wood-900)]"
              >
                <span className="border-b border-[var(--color-wood-700)]/40 pb-0.5">
                  Voir tout le portfolio
                </span>
                <ArrowRight className="size-4" />
              </Link>
            </Reveal>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-7">
            {portfolioTeaser.map((project, i) => (
              <Reveal key={project.slug} delay={0.05 + (i % 3) * 0.08}>
                <ProjectCard project={project} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <TestimonialCarousel />

      <CtaBand
        heading="Et si on dessinait ensemble le meuble qui vous manque ?"
        body="Partagez vos envies, vos dimensions, vos inspirations. Marc vous répond sous 48 h et, si le projet est juste, planifie une première visite à l'atelier."
        buttonLabel="Écrire à MKN"
        buttonHref="/contact"
      />

      <Faq
        items={homeFaqs}
        heading="Les questions qu'on nous pose souvent."
        lede="Et si la vôtre n'y figure pas, écrivez-nous : chaque projet mérite une réponse sur mesure."
      />
    </>
  );
}
