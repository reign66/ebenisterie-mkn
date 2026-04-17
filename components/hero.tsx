"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowDown, ArrowRight } from "lucide-react";
import { site } from "@/lib/site";

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1.05, 1.18]);
  const overlayOpacity = useTransform(scrollYProgress, [0, 1], [0.45, 0.75]);

  return (
    <section
      ref={ref}
      className="relative h-[92vh] min-h-[620px] md:h-[100vh] w-full overflow-hidden bg-[var(--color-wood-900)]"
    >
      <motion.div style={{ y, scale }} className="absolute inset-0 will-change-transform">
        <Image
          src="/images/projects/hero-table-a-jeu.webp"
          alt="Table à jeu contemporaine en chêne — réalisation Ébénisterie MKN, Pic Saint-Loup"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </motion.div>

      <motion.div
        style={{ opacity: overlayOpacity }}
        className="absolute inset-0 bg-gradient-to-b from-[var(--color-wood-900)]/40 via-[var(--color-wood-900)]/30 to-[var(--color-wood-900)]/80"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[var(--color-wood-900)]/40 via-transparent to-transparent" />

      <div className="relative z-10 h-full container-tight flex flex-col justify-end pb-16 md:pb-24">
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 56 }}
          transition={{ duration: 1.2, delay: 0.6, ease }}
          className="w-px bg-[var(--color-cream-100)]/50 mb-8"
        />

        <div className="max-w-3xl">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease }}
            className="text-[var(--color-cream-100)]/80 uppercase tracking-[0.3em] text-xs md:text-sm mb-6"
          >
            {site.role} — Pic Saint-Loup
          </motion.p>

          <h1 className="font-serif text-[clamp(2.75rem,7vw,5.75rem)] leading-[0.95] text-[var(--color-cream-50)] text-balance">
            <motion.span
              initial={{ opacity: 0, y: 32 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.4, ease }}
              className="block"
            >
              Une démarche
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 32 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.55, ease }}
              className="block italic text-[var(--color-wood-200)]"
            >
              écoresponsable,
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 32 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.7, ease }}
              className="block"
            >
              au cœur du bois.
            </motion.span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.95, ease }}
            className="mt-8 max-w-xl text-base md:text-lg text-[var(--color-cream-100)]/85 leading-relaxed"
          >
            Ébéniste d&apos;art à Saint-Bauzille-de-Montmel. Meubles sur mesure,
            rénovation et agencement — avec des essences locales et les gestes
            d&apos;un atelier traditionnel.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 1.15, ease }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <Link
              href="/mobilier-sur-mesure"
              className="inline-flex items-center gap-2 bg-[var(--color-cream-50)] text-[var(--color-wood-900)] px-7 py-3.5 rounded-full font-medium hover:bg-[var(--color-wood-200)] transition-colors group"
            >
              Créer votre meuble
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-2 text-[var(--color-cream-50)] px-6 py-3.5 rounded-full border border-[var(--color-cream-50)]/30 hover:border-[var(--color-cream-50)] hover:bg-[var(--color-cream-50)]/10 transition-colors"
            >
              Découvrir le portfolio
            </Link>
          </motion.div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.6 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-[var(--color-cream-100)]/60"
      >
        <span className="text-[10px] uppercase tracking-[0.3em]">Défiler</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown className="size-4" />
        </motion.div>
      </motion.div>
    </section>
  );
}

export default Hero;
