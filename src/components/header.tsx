"use client";

import { Menu, Phone, X } from "lucide-react";
import { useState } from "react";

const navItems = [
  { label: "Services", href: "#services" },
  { label: "Transformations", href: "#work" },
  { label: "Process", href: "#process" },
  { label: "Pricing", href: "#pricing" },
  { label: "Reviews", href: "#reviews" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" }
];

export function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-charcoal/10 bg-cream/88 backdrop-blur-xl">
      <div className="container-shell flex h-20 items-center justify-between gap-6">
        <a
          href="#top"
          className="focus-ring flex min-w-0 items-center gap-3 rounded-[4px]"
          aria-label="Corevix Kitchen Remodelers home"
        >
          <span className="grid h-10 w-10 place-items-center border border-gold/45 bg-charcoal text-lg font-bold text-gold">
            C
          </span>
          <span className="min-w-0 leading-none">
            <span className="block text-base font-black uppercase tracking-[0.16em] text-charcoal sm:text-xl sm:tracking-[0.2em]">
              Corevi<span className="text-gold">x</span>
            </span>
            <span className="mt-1 block text-[0.55rem] font-semibold uppercase tracking-[0.2em] text-charcoal/55 sm:text-[0.62rem] sm:tracking-[0.28em]">
              Kitchen Remodelers
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-4 xl:gap-7 lg:flex" aria-label="Primary">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="focus-ring rounded-[4px] text-xs font-semibold text-charcoal/70 transition hover:text-charcoal xl:text-sm"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href="tel:+10000000000"
            className="focus-ring inline-flex items-center gap-2 rounded-[4px] px-2 py-2 text-xs font-bold text-charcoal transition hover:text-gold xl:px-3 xl:text-sm"
          >
            <Phone className="h-4 w-4" />
            Call Now
          </a>
          <a
            href="#quote"
            className="focus-ring gold-gradient inline-flex items-center justify-center rounded-[4px] px-4 py-3 text-xs font-extrabold uppercase tracking-[0.08em] text-white shadow-[0_18px_40px_rgba(188,135,57,0.28)] transition hover:-translate-y-0.5 xl:px-5 xl:text-sm"
          >
            Get Free Estimate
          </a>
        </div>

        <button
          className="focus-ring grid h-11 w-11 shrink-0 place-items-center border border-charcoal/15 bg-white text-charcoal lg:hidden"
          onClick={() => setIsOpen((value) => !value)}
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
        >
          {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {isOpen ? (
        <div className="border-t border-charcoal/10 bg-cream lg:hidden">
          <nav className="container-shell grid gap-2 py-5" aria-label="Mobile">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className="focus-ring border-b border-charcoal/10 py-3 text-base font-semibold text-charcoal"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#quote"
              onClick={() => setIsOpen(false)}
              className="focus-ring gold-gradient mt-3 inline-flex items-center justify-center rounded-[4px] px-5 py-4 text-sm font-extrabold uppercase tracking-[0.08em] text-white"
            >
              Get Free Estimate
            </a>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
