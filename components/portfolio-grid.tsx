"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import ProjectCard from "@/components/project-card";
import { projects } from "@/lib/site";
import { cn } from "@/lib/utils";

const filters = [
  { value: "all", label: "Tous" },
  { value: "agencement", label: "Agencement" },
  { value: "creation", label: "Création" },
  { value: "renovation", label: "Rénovation" },
] as const;

type FilterValue = (typeof filters)[number]["value"];

export function PortfolioGrid() {
  const [active, setActive] = useState<FilterValue>("all");

  const filtered = useMemo(() => {
    if (active === "all") return projects;
    return projects.filter((p) => p.category === active);
  }, [active]);

  return (
    <div>
      <div className="flex flex-wrap items-center gap-2 mb-12">
        {filters.map((f) => (
          <button
            key={f.value}
            type="button"
            onClick={() => setActive(f.value)}
            className={cn(
              "relative px-5 py-2.5 rounded-full text-sm transition-colors border",
              active === f.value
                ? "bg-[var(--color-wood-700)] text-[var(--color-cream-50)] border-[var(--color-wood-700)]"
                : "bg-transparent text-[var(--color-wood-700)] border-[var(--color-border)] hover:border-[var(--color-wood-300)]"
            )}
          >
            {f.label}
          </button>
        ))}
        <span className="ml-auto text-xs uppercase tracking-[0.2em] text-[var(--color-ink-muted)]">
          {filtered.length} pièce{filtered.length > 1 ? "s" : ""}
        </span>
      </div>

      <motion.div
        layout
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-7"
      >
        <AnimatePresence mode="popLayout">
          {filtered.map((project, i) => (
            <motion.div
              key={project.slug}
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.6, delay: (i % 6) * 0.04, ease: [0.22, 1, 0.36, 1] }}
            >
              <ProjectCard project={project} priority={i < 3} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}

export default PortfolioGrid;
