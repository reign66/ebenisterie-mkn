"use client";

import { motion } from "motion/react";

const stats = [
  { value: "+120", label: "Pièces réalisées" },
  { value: "8 ans", label: "D'atelier dans le Pic Saint-Loup" },
  { value: "100%", label: "Essences responsables" },
  { value: "5 ★", label: "Avis Google constants" },
];

const ease = [0.22, 1, 0.36, 1] as const;

export function StatsRow() {
  return (
    <section className="border-y border-[var(--color-border)] bg-[var(--color-cream-50)]">
      <div className="container-tight py-14 md:py-20">
        <motion.ul
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.12 } },
          }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-6"
        >
          {stats.map((s) => (
            <motion.li
              key={s.label}
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease } },
              }}
              className="text-center md:text-left"
            >
              <p className="font-serif text-4xl md:text-6xl text-[var(--color-wood-900)] leading-none">
                {s.value}
              </p>
              <p className="mt-3 text-xs uppercase tracking-[0.2em] text-[var(--color-ink-muted)]">
                {s.label}
              </p>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}

export default StatsRow;
