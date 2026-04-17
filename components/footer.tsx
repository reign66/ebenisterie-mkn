import Image from "next/image";
import Link from "next/link";
import { MapPin, Mail } from "lucide-react";
import { Facebook, Instagram } from "@/components/brand-icons";
import { navLinks, site } from "@/lib/site";

const partners = [
  { src: "/images/partners/pic-saint-loup.png", alt: "Partenaire Grand Pic Saint-Loup", width: 140, height: 60 },
  { src: "/images/partners/biodi.png", alt: "Partenaire Biodi — bois écoresponsable", width: 140, height: 60 },
  { src: "/images/partners/vin.png", alt: "Partenaire viticole du Pic Saint-Loup", width: 140, height: 60 },
  { src: "/images/partners/stb.jpg", alt: "Partenaire STB — scierie régionale", width: 140, height: 60 },
];

export function Footer() {
  return (
    <footer className="relative mt-24 bg-[var(--color-wood-900)] text-[var(--color-cream-100)] grain">
      <div className="container-tight py-16 md:py-20 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">
          <div>
            <Image
              src="/images/logos/logo-alt.png"
              alt={`Ébénisterie MKN — logo`}
              width={140}
              height={100}
              className="h-16 w-auto mb-6 opacity-95"
            />
            <p className="font-serif text-xl text-[var(--color-cream-100)]/90 leading-snug max-w-sm">
              {site.tagline}
            </p>
            <p className="mt-5 text-sm text-[var(--color-cream-100)]/60 leading-relaxed max-w-sm">
              {site.name} — {site.role}. Atelier indépendant basé en Pic Saint-Loup,
              au service de l&apos;Hérault et du Gard.
            </p>
            <div className="mt-6 flex items-center gap-4">
              <a
                href={site.contact.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram Ébénisterie MKN"
                className="p-2 rounded-full border border-[var(--color-cream-100)]/20 hover:border-[var(--color-wood-200)] hover:text-[var(--color-wood-200)] transition-colors"
              >
                <Instagram className="size-4" />
              </a>
              <a
                href={site.contact.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook Ébénisterie MKN"
                className="p-2 rounded-full border border-[var(--color-cream-100)]/20 hover:border-[var(--color-wood-200)] hover:text-[var(--color-wood-200)] transition-colors"
              >
                <Facebook className="size-4" />
              </a>
            </div>
          </div>

          <div>
            <h2 className="font-serif text-lg text-[var(--color-cream-100)] mb-5">Navigation</h2>
            <ul className="space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-[var(--color-cream-100)]/70 hover:text-[var(--color-wood-200)] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/mentions-legales"
                  className="text-sm text-[var(--color-cream-100)]/50 hover:text-[var(--color-wood-200)] transition-colors"
                >
                  Mentions légales
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-serif text-lg text-[var(--color-cream-100)] mb-5">Atelier</h2>
            <address className="not-italic space-y-3 text-sm text-[var(--color-cream-100)]/70">
              <div className="flex items-start gap-3">
                <MapPin className="size-4 mt-0.5 text-[var(--color-wood-200)] shrink-0" />
                <span>
                  {site.address.locality}
                  <br />
                  {site.address.postalCode} — {site.address.region}
                  <br />
                  <span className="text-[var(--color-cream-100)]/50">
                    {site.address.serviceArea}
                  </span>
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="size-4 text-[var(--color-wood-200)] shrink-0" />
                <a
                  href={`mailto:${site.contact.email}`}
                  className="hover:text-[var(--color-wood-200)] transition-colors"
                >
                  {site.contact.email}
                </a>
              </div>
            </address>
          </div>
        </div>

        <div className="mt-16 pt-10 border-t border-[var(--color-cream-100)]/10">
          <p className="text-xs uppercase tracking-[0.2em] text-[var(--color-cream-100)]/40 mb-6">
            En confiance avec
          </p>
          <div className="flex flex-wrap items-center gap-x-10 gap-y-6">
            {partners.map((p) => (
              <div key={p.src} className="relative h-10 w-28 opacity-60 hover:opacity-100 transition-opacity">
                <Image
                  src={p.src}
                  alt={p.alt}
                  fill
                  sizes="140px"
                  className="object-contain grayscale brightness-150 contrast-75"
                />
              </div>
            ))}
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-[var(--color-cream-100)]/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-3 text-xs text-[var(--color-cream-100)]/45">
          <p>© MKN 2026 — Tous droits réservés</p>
          <p>
            {site.owner} · Ébéniste, artisan d&apos;art · {site.address.locality}
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
