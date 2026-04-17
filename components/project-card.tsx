import Image from "next/image";
import type { Project } from "@/lib/site";

type Props = {
  project: Project;
  priority?: boolean;
};

export function ProjectCard({ project, priority = false }: Props) {
  return (
    <a
      id={project.slug}
      href={`#${project.slug}`}
      className="group relative block overflow-hidden rounded-md bg-[var(--color-cream-200)]"
    >
      <div className="relative aspect-[4/5] overflow-hidden">
        <Image
          src={project.image}
          alt={`${project.title} — ${project.material}, réalisation Ébénisterie MKN`}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          priority={priority}
          className="object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]"
        />
        <div className="absolute inset-0 bg-[var(--color-wood-900)]/0 transition-colors duration-500 group-hover:bg-[var(--color-wood-900)]/60" />

        <div className="absolute inset-x-0 bottom-0 p-5 md:p-6 translate-y-2 opacity-0 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0 group-hover:opacity-100">
          <p className="text-[10px] uppercase tracking-[0.3em] text-[var(--color-wood-200)] mb-2">
            {project.categoryLabel} · {project.material}
          </p>
          <h3 className="font-serif text-xl md:text-2xl text-[var(--color-cream-50)] text-balance leading-snug">
            {project.title}
          </h3>
          <p className="mt-2 text-xs text-[var(--color-cream-100)]/70">{project.date}</p>
        </div>
      </div>

      <div className="px-1 pt-3 pb-1 md:hidden">
        <p className="text-[10px] uppercase tracking-[0.25em] text-[var(--color-ink-muted)]">
          {project.categoryLabel}
        </p>
        <p className="font-serif text-base text-[var(--color-wood-900)] leading-snug mt-0.5">
          {project.title}
        </p>
      </div>
    </a>
  );
}

export default ProjectCard;
