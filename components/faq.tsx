"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Plus } from "lucide-react";
import { faqs } from "@/lib/site";
import { cn } from "@/lib/utils";

type Props = {
  items?: typeof faqs;
  heading?: string;
  eyebrow?: string;
  lede?: string;
};

export function Faq({
  items = faqs,
  heading = "Questions fréquentes",
  eyebrow = "Bon à savoir",
  lede,
}: Props) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="container-tight py-20 md:py-28">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
        <div className="lg:col-span-4">
          <p className="text-[10px] uppercase tracking-[0.3em] text-[var(--color-wood-400)] mb-4">
            {eyebrow}
          </p>
          <h2 className="font-serif text-3xl md:text-5xl text-[var(--color-wood-900)] leading-[1.05] text-balance">
            {heading}
          </h2>
          {lede && (
            <p className="mt-5 text-[var(--color-ink-soft)] leading-relaxed">
              {lede}
            </p>
          )}
        </div>

        <ul className="lg:col-span-8 border-t border-[var(--color-border)]">
          {items.map((item, i) => {
            const isOpen = open === i;
            return (
              <li key={item.q} className="border-b border-[var(--color-border)]">
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-6 py-6 text-left group"
                >
                  <span className="font-serif text-lg md:text-2xl text-[var(--color-wood-900)] leading-snug">
                    {item.q}
                  </span>
                  <motion.span
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    className={cn(
                      "shrink-0 size-9 rounded-full border border-[var(--color-wood-200)] flex items-center justify-center text-[var(--color-wood-700)] group-hover:bg-[var(--color-cream-200)] transition-colors"
                    )}
                  >
                    <Plus className="size-4" />
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key="content"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="pb-6 pr-12 text-[var(--color-ink-soft)] leading-relaxed max-w-2xl">
                        {item.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

export default Faq;
