import Reveal from "@/components/reveal";

type Props = {
  eyebrow?: string;
  title: string;
  lede?: string;
};

export function PageHeader({ eyebrow, title, lede }: Props) {
  return (
    <div className="container-tight pt-20 md:pt-28 pb-10 md:pb-16">
      <div className="max-w-4xl">
        {eyebrow && (
          <Reveal>
            <p className="text-[10px] uppercase tracking-[0.3em] text-[var(--color-wood-400)] mb-5">
              {eyebrow}
            </p>
          </Reveal>
        )}
        <Reveal delay={0.08}>
          <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl text-[var(--color-wood-900)] leading-[0.98] text-balance">
            {title}
          </h1>
        </Reveal>
        {lede && (
          <Reveal delay={0.18}>
            <p className="mt-6 max-w-2xl text-base md:text-lg text-[var(--color-ink-soft)] leading-relaxed">
              {lede}
            </p>
          </Reveal>
        )}
      </div>
    </div>
  );
}

export default PageHeader;
