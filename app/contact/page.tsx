import type { Metadata } from "next";
import { Mail, MapPin } from "lucide-react";
import { Facebook, Instagram } from "@/components/brand-icons";
import PageHeader from "@/components/page-header";
import Reveal from "@/components/reveal";
import ContactForm from "@/components/contact-form";
import CtaBand from "@/components/cta-band";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact — Ébénisterie MKN, Pic Saint-Loup",
  description:
    "Contactez Marc Knoepflin, ébéniste d'art en Pic Saint-Loup. Devis gratuit pour mobilier sur mesure, rénovation et agencement intérieur en Hérault et Gard.",
  openGraph: {
    title: "Contact — Ébénisterie MKN",
    description:
      "Parlons de votre projet : devis sous 7 jours, rendez-vous à l'atelier ou sur site en Hérault et Gard.",
  },
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Racontez-nous le meuble qui vous manque."
        lede="Quelques lignes, quelques photos, vos dimensions approximatives : Marc vous répond sous 48 heures ouvrées pour caler une première visite et, si le projet est juste, lancer l'étude."
      />

      <section className="container-tight pb-20 md:pb-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
          <div className="lg:col-span-5">
            <Reveal>
              <p className="text-[10px] uppercase tracking-[0.3em] text-[var(--color-wood-400)] mb-4">
                Écrire à l&apos;atelier
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="font-serif text-2xl md:text-3xl text-[var(--color-wood-900)] leading-snug text-balance">
                Une question, un devis, une visite d&apos;atelier — tout
                commence par un message.
              </h2>
            </Reveal>

            <Reveal delay={0.2}>
              <ul className="mt-10 space-y-5 text-[var(--color-ink-soft)]">
                <li className="flex items-start gap-4">
                  <span className="size-10 rounded-full border border-[var(--color-wood-200)] flex items-center justify-center text-[var(--color-wood-700)] shrink-0">
                    <Mail className="size-4" />
                  </span>
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.2em] text-[var(--color-ink-muted)]">
                      Email
                    </p>
                    <a
                      href={`mailto:${site.contact.email}`}
                      className="text-[var(--color-wood-900)] hover:text-[var(--color-wood-700)] transition-colors"
                    >
                      {site.contact.email}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <span className="size-10 rounded-full border border-[var(--color-wood-200)] flex items-center justify-center text-[var(--color-wood-700)] shrink-0">
                    <MapPin className="size-4" />
                  </span>
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.2em] text-[var(--color-ink-muted)]">
                      Atelier
                    </p>
                    <p className="text-[var(--color-wood-900)]">
                      {site.address.locality}, {site.address.postalCode}
                    </p>
                    <p className="text-sm text-[var(--color-ink-muted)]">
                      Sur rendez-vous — {site.address.region}
                    </p>
                  </div>
                </li>
              </ul>
            </Reveal>

            <Reveal delay={0.3}>
              <div className="mt-10 pt-8 border-t border-[var(--color-border)]">
                <p className="text-[11px] uppercase tracking-[0.2em] text-[var(--color-ink-muted)] mb-4">
                  Suivre l&apos;atelier
                </p>
                <div className="flex items-center gap-3">
                  <a
                    href={site.contact.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram Ébénisterie MKN"
                    className="size-10 rounded-full border border-[var(--color-border)] flex items-center justify-center text-[var(--color-wood-700)] hover:border-[var(--color-wood-300)] hover:bg-[var(--color-cream-200)] transition-colors"
                  >
                    <Instagram className="size-4" />
                  </a>
                  <a
                    href={site.contact.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Facebook Ébénisterie MKN"
                    className="size-10 rounded-full border border-[var(--color-border)] flex items-center justify-center text-[var(--color-wood-700)] hover:border-[var(--color-wood-300)] hover:bg-[var(--color-cream-200)] transition-colors"
                  >
                    <Facebook className="size-4" />
                  </a>
                </div>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <Reveal delay={0.15}>
              <div className="p-6 md:p-10 rounded-md border border-[var(--color-border)] bg-[var(--color-cream-50)]">
                <ContactForm />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <CtaBand
        heading="Pas encore prêt ? Gardez notre atelier en tête."
        body="Suivez nos réalisations sur Instagram et Facebook — ou revenez quand votre projet aura mûri, la porte restera ouverte."
        buttonLabel="Voir le portfolio"
        buttonHref="/portfolio"
        eyebrow="À bientôt"
      />
    </>
  );
}
