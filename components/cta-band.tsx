import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Reveal from "@/components/reveal";

type Props = {
  heading: string;
  body?: string;
  buttonLabel?: string;
  buttonHref?: string;
  eyebrow?: string;
};

export function CtaBand({
  heading,
  body,
  buttonLabel = "Écrire à MKN",
  buttonHref = "/contact",
  eyebrow = "Parlons de votre projet",
}: Props) {
  return (
    <section className="relative overflow-hidden bg-[var(--color-wood-900)] text-[var(--color-cream-50)] grain">
      <div className="relative z-10 container-tight py-20 md:py-28 text-center">
        <Reveal>
          <p className="text-[10px] uppercase tracking-[0.3em] text-[var(--color-wood-200)] mb-5">
            {eyebrow}
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="font-serif text-3xl md:text-5xl lg:text-6xl leading-[1.05] text-[var(--color-cream-50)] max-w-3xl mx-auto text-balance">
            {heading}
          </h2>
        </Reveal>
        {body && (
          <Reveal delay={0.2}>
            <p className="mt-6 max-w-xl mx-auto text-[var(--color-cream-100)]/75 text-base md:text-lg leading-relaxed">
              {body}
            </p>
          </Reveal>
        )}
        <Reveal delay={0.3}>
          <Link
            href={buttonHref}
            className="mt-10 inline-flex items-center gap-2 bg-[var(--color-cream-50)] text-[var(--color-wood-900)] px-7 py-3.5 rounded-full font-medium hover:bg-[var(--color-wood-200)] transition-colors group"
          >
            {buttonLabel}
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

export default CtaBand;
