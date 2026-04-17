import { valuePillars } from "@/lib/site";
import Reveal from "@/components/reveal";

type IconProps = { className?: string };

function LeafIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <path d="M10 38c0-14 10-26 28-28-2 18-14 28-28 28Z" />
      <path d="M10 38c6-8 14-14 26-18" />
    </svg>
  );
}

function RulerPencilIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <path d="M8 30 30 8l10 10L18 40Z" />
      <path d="M12 26l4 4M17 21l4 4M22 16l4 4M27 11l4 4" />
      <path d="M32 6l10 10" />
    </svg>
  );
}

function HammerIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <path d="M14 14l8-8 16 16-8 8" />
      <path d="M22 22l-12 12a2 2 0 0 0 0 3l3 3a2 2 0 0 0 3 0l12-12" />
      <path d="M14 14l16 16" />
    </svg>
  );
}

function HandshakeIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <path d="M4 22l8-8 6 2 4-2 4 2 6-2 8 8" />
      <path d="M12 28l6-6 4 4 4-4 4 4 4-4 6 6" />
      <path d="M18 28l4 4 4-4 4 4" />
    </svg>
  );
}

const icons = [LeafIcon, RulerPencilIcon, HammerIcon, HandshakeIcon];

export function ValuePillars() {
  return (
    <section className="container-tight py-20 md:py-28">
      <div className="max-w-2xl mb-14 md:mb-20">
        <Reveal>
          <p className="text-[10px] uppercase tracking-[0.3em] text-[var(--color-wood-400)] mb-4">
            Nos engagements
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="font-serif text-3xl md:text-5xl text-[var(--color-wood-900)] leading-[1.05] text-balance">
            Quatre gestes qui portent chaque projet.
          </h2>
        </Reveal>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 md:gap-12">
        {valuePillars.map((pillar, i) => {
          const Icon = icons[i] ?? LeafIcon;
          return (
            <Reveal key={pillar.title} delay={0.1 + i * 0.08}>
              <div className="flex flex-col items-start">
                <div className="size-14 rounded-full border border-[var(--color-wood-200)] bg-[var(--color-cream-50)] flex items-center justify-center text-[var(--color-wood-700)] mb-6">
                  <Icon className="size-7" />
                </div>
                <h3 className="font-serif text-xl md:text-2xl text-[var(--color-wood-900)] mb-3">
                  {pillar.title}
                </h3>
                <p className="text-sm text-[var(--color-ink-soft)] leading-relaxed">
                  {pillar.body}
                </p>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}

export default ValuePillars;
