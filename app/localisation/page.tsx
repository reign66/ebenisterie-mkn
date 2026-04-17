import type { Metadata } from "next";
import { MapPin, Clock, Mail } from "lucide-react";
import PageHeader from "@/components/page-header";
import Reveal from "@/components/reveal";
import CtaBand from "@/components/cta-band";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Atelier & zone d'intervention — Saint-Bauzille-de-Montmel, Pic Saint-Loup",
  description:
    "Atelier d'ébénisterie à Saint-Bauzille-de-Montmel, 25 min de Montpellier. Interventions en Hérault et Gard : Castries, Clapiers, Jacou, Ganges, Nîmes, Sommières.",
  openGraph: {
    title: "Localisation — Ébénisterie MKN",
    description:
      "Atelier MKN en Pic Saint-Loup, au nord de Montpellier. Zone d'intervention : Hérault & Gard. Accueil sur rendez-vous.",
  },
};

const cities = [
  "Montpellier",
  "Castries",
  "Clapiers",
  "Jacou",
  "Teyran",
  "Ganges",
  "Saint-Mathieu-de-Tréviers",
  "Les Matelles",
  "Prades-le-Lez",
  "Nîmes",
  "Sommières",
  "Quissac",
];

const travelTimes = [
  { city: "Montpellier", time: "25 min" },
  { city: "Castries", time: "15 min" },
  { city: "Nîmes", time: "40 min" },
  { city: "Sommières", time: "25 min" },
];

export default function LocalisationPage() {
  // OpenStreetMap embed centered on Saint-Bauzille-de-Montmel
  const { latitude, longitude } = site.address;
  const delta = 0.04;
  const bbox = [
    longitude - delta,
    latitude - delta,
    longitude + delta,
    latitude + delta,
  ].join(",");
  const mapSrc = `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${latitude},${longitude}`;

  return (
    <>
      <PageHeader
        eyebrow="Localisation"
        title="L'atelier, au cœur du Pic Saint-Loup."
        lede="Saint-Bauzille-de-Montmel, 25 minutes au nord de Montpellier. Un territoire choisi pour la proximité des scieries, la qualité des lumières — et pour pouvoir intervenir sans délai partout en Hérault et dans le Gard."
      />

      {/* Map */}
      <section className="container-tight pb-12">
        <Reveal>
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-md border border-[var(--color-border)]">
            <iframe
              title="Carte de l'atelier Ébénisterie MKN à Saint-Bauzille-de-Montmel"
              src={mapSrc}
              className="absolute inset-0 w-full h-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
          <p className="mt-3 text-xs text-[var(--color-ink-muted)]">
            <a
              href={`https://www.openstreetmap.org/?mlat=${latitude}&mlon=${longitude}#map=13/${latitude}/${longitude}`}
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-2 hover:text-[var(--color-wood-700)]"
            >
              Voir en plus grand sur OpenStreetMap
            </a>
          </p>
        </Reveal>
      </section>

      {/* Address + travel times */}
      <section className="container-tight py-12 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
          <div className="lg:col-span-5">
            <Reveal>
              <h2 className="font-serif text-3xl md:text-4xl text-[var(--color-wood-900)] mb-6">
                L&apos;atelier
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <address className="not-italic space-y-4 text-[var(--color-ink-soft)]">
                <div className="flex items-start gap-3">
                  <MapPin className="size-5 mt-0.5 text-[var(--color-wood-700)] shrink-0" />
                  <div>
                    <p className="text-[var(--color-wood-900)] font-medium">
                      {site.address.locality}
                    </p>
                    <p>
                      {site.address.postalCode} — {site.address.region}
                    </p>
                    <p className="text-sm text-[var(--color-ink-muted)] mt-1">
                      Accueil sur rendez-vous uniquement
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Mail className="size-5 mt-0.5 text-[var(--color-wood-700)] shrink-0" />
                  <a
                    href={`mailto:${site.contact.email}`}
                    className="hover:text-[var(--color-wood-900)] transition-colors"
                  >
                    {site.contact.email}
                  </a>
                </div>
              </address>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <Reveal>
              <h2 className="font-serif text-3xl md:text-4xl text-[var(--color-wood-900)] mb-6">
                Temps de trajet
              </h2>
            </Reveal>
            <ul className="grid grid-cols-2 gap-4">
              {travelTimes.map((t, i) => (
                <Reveal as="li" key={t.city} delay={0.05 + i * 0.05}>
                  <div className="p-5 rounded-md border border-[var(--color-border)] bg-[var(--color-cream-50)]">
                    <div className="flex items-center gap-2 text-[var(--color-wood-400)]">
                      <Clock className="size-4" />
                      <span className="text-xs uppercase tracking-[0.2em]">
                        {t.time}
                      </span>
                    </div>
                    <p className="mt-2 font-serif text-2xl text-[var(--color-wood-900)]">
                      {t.city}
                    </p>
                  </div>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Service area */}
      <section className="bg-[var(--color-cream-50)] border-y border-[var(--color-border)]">
        <div className="container-tight py-20 md:py-28">
          <div className="max-w-2xl mb-10">
            <Reveal>
              <p className="text-[10px] uppercase tracking-[0.3em] text-[var(--color-wood-400)] mb-4">
                Zone d&apos;intervention
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="font-serif text-3xl md:text-5xl text-[var(--color-wood-900)] leading-[1.05] text-balance">
                De Montpellier à Nîmes, un territoire au rythme du bois.
              </h2>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="mt-5 text-[var(--color-ink-soft)] leading-relaxed">
                L&apos;atelier se déplace pour relevés, livraisons et poses dans
                tout l&apos;Hérault et dans le Gard. Pour les projets plus
                éloignés, un devis transport est établi au cas par cas.
              </p>
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <ul className="flex flex-wrap gap-2">
              {cities.map((c) => (
                <li
                  key={c}
                  className="px-4 py-2 rounded-full border border-[var(--color-wood-200)] bg-[var(--color-cream-100)] text-sm text-[var(--color-wood-800)]"
                >
                  {c}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <CtaBand
        heading="Votre projet est dans la région ? Rencontrons-nous."
        body="Visites d'atelier et relevés sur site — de Montpellier au Gard, nous nous déplaçons sur rendez-vous pour voir, mesurer et imaginer."
        buttonLabel="Écrire à MKN"
        buttonHref="/contact"
      />
    </>
  );
}
