import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Service } from "@/lib/site";

type Props = {
  service: Service;
  index?: number;
};

export function ServiceCard({ service }: Props) {
  return (
    <Link
      href={`/${service.slug}`}
      className="group relative block overflow-hidden rounded-md bg-[var(--color-cream-200)]"
    >
      <div className="relative aspect-[4/5] overflow-hidden">
        <Image
          src={service.image}
          alt={`${service.title} — réalisation Ébénisterie MKN, ${service.short.toLowerCase()} en bois massif`}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-wood-900)]/85 via-[var(--color-wood-900)]/30 to-transparent" />

        <div className="absolute inset-0 flex flex-col justify-end p-6 md:p-8 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1">
          <span className="text-[10px] uppercase tracking-[0.3em] text-[var(--color-wood-200)] mb-3">
            {service.short}
          </span>
          <h3 className="font-serif text-2xl md:text-3xl text-[var(--color-cream-50)] leading-tight text-balance">
            {service.title}
          </h3>
          <p className="mt-3 text-sm text-[var(--color-cream-100)]/85 line-clamp-3 max-w-sm">
            {service.description}
          </p>
          <div className="mt-5 inline-flex items-center gap-2 text-[var(--color-cream-50)] text-sm">
            <span className="border-b border-[var(--color-cream-50)]/60 pb-0.5">
              {service.cta}
            </span>
            <ArrowUpRight className="size-4 transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1" />
          </div>
        </div>
      </div>
    </Link>
  );
}

export default ServiceCard;
