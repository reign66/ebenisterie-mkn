"use client";

import { useState, type FormEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Check, Send } from "lucide-react";

type Status = "idle" | "sending" | "sent" | "error";

async function submitContact(formData: FormData): Promise<{ ok: boolean }> {
  // Server action stub — resolves after 800ms
  await new Promise((r) => setTimeout(r, 800));
  // In real life we would send an email; here we just confirm the submission.
  if (!formData.get("name") || !formData.get("email") || !formData.get("message")) {
    return { ok: false };
  }
  return { ok: true };
}

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [consent, setConsent] = useState(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!consent) return;
    const form = e.currentTarget;
    const data = new FormData(form);
    setStatus("sending");
    const res = await submitContact(data);
    if (res.ok) {
      setStatus("sent");
      form.reset();
      setConsent(false);
    } else {
      setStatus("error");
    }
  };

  const inputClass =
    "w-full bg-transparent border-0 border-b border-[var(--color-border)] focus:border-[var(--color-wood-400)] focus:ring-0 focus:outline-none py-3 text-[var(--color-wood-900)] placeholder:text-[var(--color-ink-muted)] transition-colors";
  const labelClass =
    "block text-[11px] uppercase tracking-[0.2em] text-[var(--color-ink-muted)] mb-1";

  if (status === "sent") {
    return (
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="rounded-md border border-[var(--color-wood-200)] bg-[var(--color-cream-50)] p-10 text-center"
      >
        <div className="mx-auto size-14 rounded-full bg-[var(--color-wood-700)] text-[var(--color-cream-50)] flex items-center justify-center">
          <Check className="size-6" />
        </div>
        <h3 className="mt-6 font-serif text-2xl md:text-3xl text-[var(--color-wood-900)]">
          Merci, votre message est envoyé.
        </h3>
        <p className="mt-3 text-[var(--color-ink-soft)] max-w-md mx-auto">
          Marc revient vers vous sous 48h ouvrées pour évoquer votre projet et
          convenir, si besoin, d&apos;une visite à l&apos;atelier.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-6 text-sm underline underline-offset-4 text-[var(--color-wood-700)] hover:text-[var(--color-wood-900)]"
        >
          Envoyer un autre message
        </button>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6" noValidate>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label htmlFor="name" className={labelClass}>
            Nom complet
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            autoComplete="name"
            placeholder="Marie Dupont"
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="email" className={labelClass}>
            Adresse email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="marie@exemple.fr"
            className={inputClass}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label htmlFor="phone" className={labelClass}>
            Téléphone (optionnel)
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            placeholder="06 XX XX XX XX"
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="subject" className={labelClass}>
            Sujet
          </label>
          <select
            id="subject"
            name="subject"
            required
            defaultValue=""
            className={`${inputClass} appearance-none`}
          >
            <option value="" disabled>
              Choisir un type de projet…
            </option>
            <option value="Création">Création sur mesure</option>
            <option value="Rénovation">Rénovation / surcyclage</option>
            <option value="Agencement">Agencement intérieur</option>
            <option value="Autre">Autre demande</option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="message" className={labelClass}>
          Votre message
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          placeholder="Décrivez votre projet, vos inspirations, vos dimensions approximatives…"
          className={`${inputClass} resize-none`}
        />
      </div>

      <div className="flex items-start gap-3">
        <input
          id="consent"
          name="consent"
          type="checkbox"
          checked={consent}
          onChange={(e) => setConsent(e.target.checked)}
          required
          className="mt-1 size-4 rounded border-[var(--color-border)] text-[var(--color-wood-700)] focus:ring-[var(--color-wood-400)]"
        />
        <label htmlFor="consent" className="text-xs text-[var(--color-ink-soft)] leading-relaxed">
          J&apos;accepte que mes informations soient utilisées pour répondre à
          cette demande. Elles ne seront ni revendues, ni utilisées à des fins
          commerciales — voir les{" "}
          <a href="/mentions-legales" className="underline underline-offset-2 hover:text-[var(--color-wood-700)]">
            mentions légales
          </a>
          .
        </label>
      </div>

      <div className="flex flex-wrap items-center gap-4 pt-2">
        <button
          type="submit"
          disabled={status === "sending" || !consent}
          className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {status === "sending" ? (
            <>
              <motion.span
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                className="size-4 border-2 border-[var(--color-cream-50)]/40 border-t-[var(--color-cream-50)] rounded-full"
              />
              Envoi en cours…
            </>
          ) : (
            <>
              Envoyer le message
              <Send className="size-4" />
            </>
          )}
        </button>
        <AnimatePresence>
          {status === "error" && (
            <motion.span
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="text-sm text-[var(--color-wood-500)]"
            >
              Merci de remplir les champs obligatoires.
            </motion.span>
          )}
        </AnimatePresence>
      </div>
    </form>
  );
}

export default ContactForm;
