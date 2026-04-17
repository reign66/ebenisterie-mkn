"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Menu, X, Phone } from "lucide-react";
import { Facebook, Instagram } from "@/components/brand-icons";
import { navLinks, site } from "@/lib/site";
import { cn } from "@/lib/utils";

// Labels courts dédiés au header desktop — footer et drawer gardent les labels longs.
const shortLabels: Record<string, string> = {
  "/mobilier-sur-mesure": "Mobilier",
  "/renovation-surcyclage": "Surcyclage",
  "/agencement-interieur": "Agencement",
  "/portfolio": "Portfolio",
  "/a-propos": "L'atelier",
  "/localisation": "Zones",
  "/contact": "Contact",
};

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [prevPath, setPrevPath] = useState(pathname);
  if (prevPath !== pathname) {
    setPrevPath(pathname);
    if (open) setOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  // Exclude "Contact" from centered nav — it lives in the CTA on the right.
  const centerLinks = navLinks.filter((l) => l.href !== "/contact");

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-50 w-full transition-all duration-500",
          scrolled
            ? "bg-[var(--color-cream-100)]/95 backdrop-blur-md shadow-[0_1px_0_rgba(42,29,18,0.08)]"
            : "bg-[var(--color-cream-100)]/70 backdrop-blur-sm"
        )}
      >
        <div
          className={cn(
            "container-tight grid items-center transition-[padding] duration-500",
            "grid-cols-[auto_1fr_auto] gap-6 lg:gap-10",
            scrolled ? "py-3 md:py-3.5" : "py-4 md:py-5"
          )}
        >
          {/* Left — logo */}
          <Link
            href="/"
            className="flex items-center shrink-0"
            aria-label={`${site.name} — retour à l'accueil`}
          >
            <Image
              src="/images/logos/logo-main.png"
              alt={`Logo Ébénisterie MKN — ${site.owner}`}
              width={111}
              height={80}
              priority
              className={cn(
                "w-auto transition-[height] duration-500",
                scrolled ? "h-10 md:h-11" : "h-12 md:h-14"
              )}
            />
          </Link>

          {/* Center — nav desktop */}
          <nav
            aria-label="Navigation principale"
            className="hidden lg:flex items-center justify-center gap-7 xl:gap-9"
          >
            {centerLinks.map((link) => {
              const active = isActive(link.href);
              const label = shortLabels[link.href] ?? link.label;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "relative py-2 text-[14px] xl:text-[14.5px] font-medium tracking-[0.01em] transition-colors",
                    active
                      ? "text-[var(--color-wood-900)]"
                      : "text-[var(--color-ink-soft)] hover:text-[var(--color-wood-800)]"
                  )}
                >
                  {label}
                  {active && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute left-0 right-0 -bottom-0.5 h-px bg-[var(--color-wood-700)]"
                      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right — socials (xl) + phone (2xl) + CTA */}
          <div className="hidden lg:flex items-center gap-5 justify-self-end">
            <div className="hidden xl:flex items-center gap-3">
              <a
                href={site.contact.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram Ébénisterie MKN"
                className="text-[var(--color-ink-soft)] hover:text-[var(--color-wood-700)] transition-colors"
              >
                <Instagram className="size-[17px]" />
              </a>
              <a
                href={site.contact.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook Ébénisterie MKN"
                className="text-[var(--color-ink-soft)] hover:text-[var(--color-wood-700)] transition-colors"
              >
                <Facebook className="size-[17px]" />
              </a>
            </div>
            <a
              href={`tel:${site.contact.phone}`}
              className="hidden 2xl:inline-flex items-center gap-2 text-[13.5px] tracking-wide text-[var(--color-ink-soft)] hover:text-[var(--color-wood-800)] transition-colors"
            >
              <Phone className="size-[15px]" />
              {site.contact.phoneDisplay}
            </a>
            <Link
              href="/contact"
              className={cn(
                "inline-flex items-center justify-center rounded-full font-medium tracking-[0.01em] transition-all duration-300",
                "bg-[var(--color-wood-800)] text-[var(--color-cream-50)]",
                "px-5 py-2.5 text-[13.5px]",
                "hover:bg-[var(--color-wood-900)] hover:-translate-y-[1px] hover:shadow-[var(--shadow-warm)]"
              )}
            >
              Écrire à MKN
            </Link>
          </div>

          {/* Right — mobile burger */}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={open}
            className="lg:hidden justify-self-end p-2 -mr-2 text-[var(--color-wood-800)]"
          >
            {open ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
      </header>

      {/* Mobile drawer — labels longs gardés pour confort de lecture */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 lg:hidden bg-black/40 backdrop-blur-sm"
            onClick={() => setOpen(false)}
          >
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="absolute top-0 right-0 h-full w-[86%] max-w-sm bg-[var(--color-cream-100)] shadow-2xl flex flex-col"
            >
              <div className="flex items-center justify-between p-5 border-b border-[var(--color-border)]">
                <span className="font-serif text-xl text-[var(--color-wood-900)]">Menu</span>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Fermer le menu"
                  className="p-2 text-[var(--color-wood-800)]"
                >
                  <X className="size-6" />
                </button>
              </div>
              <nav className="flex-1 overflow-y-auto px-6 py-8">
                <ul className="space-y-1">
                  {navLinks.map((link, i) => {
                    const active = isActive(link.href);
                    return (
                      <motion.li
                        key={link.href}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.08 + i * 0.05, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                      >
                        <Link
                          href={link.href}
                          className={cn(
                            "block py-3 font-serif text-2xl border-b border-[var(--color-border)]",
                            active ? "text-[var(--color-wood-900)]" : "text-[var(--color-ink-soft)]"
                          )}
                        >
                          {link.label}
                        </Link>
                      </motion.li>
                    );
                  })}
                </ul>
                <a
                  href={`tel:${site.contact.phone}`}
                  className="mt-8 flex items-center gap-2 text-[var(--color-ink-soft)]"
                >
                  <Phone className="size-4" />
                  {site.contact.phoneDisplay}
                </a>
                <div className="mt-5 flex items-center gap-4">
                  <a
                    href={site.contact.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram Ébénisterie MKN"
                    className="text-[var(--color-ink-soft)] hover:text-[var(--color-wood-700)]"
                  >
                    <Instagram className="size-5" />
                  </a>
                  <a
                    href={site.contact.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Facebook Ébénisterie MKN"
                    className="text-[var(--color-ink-soft)] hover:text-[var(--color-wood-700)]"
                  >
                    <Facebook className="size-5" />
                  </a>
                </div>
                <Link href="/contact" className="btn-primary mt-8 w-full justify-center">
                  Écrire à MKN
                </Link>
              </nav>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default Navbar;
