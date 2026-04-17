import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container-tight py-28 md:py-40 text-center">
      <p className="text-sm uppercase tracking-[0.25em] text-wood-500">Erreur 404</p>
      <h1 className="mt-4 text-5xl md:text-6xl font-serif text-wood-900">
        Page introuvable
      </h1>
      <p className="mt-6 max-w-xl mx-auto text-ink-soft text-lg">
        La page que vous cherchez n&apos;existe plus ou a été déplacée. Revenez à l&apos;atelier.
      </p>
      <div className="mt-10 flex justify-center gap-3">
        <Link href="/" className="btn-primary">Retour à l&apos;accueil</Link>
        <Link href="/portfolio" className="btn-ghost">Voir le portfolio</Link>
      </div>
    </div>
  );
}
