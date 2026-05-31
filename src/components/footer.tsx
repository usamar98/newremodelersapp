import { Camera, Globe2, Mail, MapPin, Phone, Users } from "lucide-react";

const services = [
  "Full Kitchen Remodeling",
  "Custom Kitchen Cabinets",
  "Cabinet Refacing",
  "Countertop Installation",
  "Kitchen Islands",
  "Lighting & Electrical"
];

const areas = ["Plano", "Frisco", "McKinney", "Allen", "Southlake", "Dallas"];

const quickLinks = [
  { label: "Home", href: "#top" },
  { label: "Services", href: "#services" },
  { label: "Our Work", href: "#work" },
  { label: "Process", href: "#process" },
  { label: "Pricing", href: "#pricing" },
  { label: "Contact", href: "#contact" }
];

export function Footer() {
  return (
    <footer className="bg-[#171512] text-white">
      <div className="container-shell grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-[1.25fr_0.8fr_0.8fr_1fr]">
        <div>
          <a href="#top" className="inline-block" aria-label="Back to top">
            <span className="block text-2xl font-black uppercase tracking-[0.22em]">
              Corevi<span className="text-gold">x</span>
            </span>
            <span className="mt-1 block text-[0.64rem] font-semibold uppercase tracking-[0.3em] text-white/45">
              Kitchen Remodelers
            </span>
          </a>
          <p className="mt-5 max-w-sm text-sm leading-7 text-white/58">
            Premium kitchen remodeling, kitchen renovation, custom kitchen
            cabinets, countertop installation, and design-led renovation
            planning for homeowners.
          </p>
          <div className="mt-6 flex gap-3">
            {[Globe2, Camera, Users].map((Icon, index) => (
              <a
                key={index}
                href="#top"
                aria-label="Social link placeholder"
                className="grid h-10 w-10 place-items-center border border-white/12 text-gold transition hover:border-gold hover:bg-gold hover:text-white"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-sm font-extrabold uppercase tracking-[0.16em] text-white">
            Services
          </h3>
          <ul className="mt-5 grid gap-3 text-sm text-white/58">
            {services.map((service) => (
              <li key={service}>
                <a href="#services" className="transition hover:text-gold">
                  {service}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-extrabold uppercase tracking-[0.16em] text-white">
            Service Areas
          </h3>
          <ul className="mt-5 grid gap-3 text-sm text-white/58">
            {areas.map((area) => (
              <li key={area}>{area}</li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-extrabold uppercase tracking-[0.16em] text-white">
            Contact
          </h3>
          <ul className="mt-5 grid gap-4 text-sm text-white/64">
            <li className="flex gap-3">
              <Phone className="h-5 w-5 text-gold" />
              <a href="tel:+10000000000" className="hover:text-gold">
                +1 (000) 000-0000
              </a>
            </li>
            <li className="flex gap-3">
              <Mail className="h-5 w-5 text-gold" />
              <a
                href="mailto:hello@corevixremodelers.com"
                className="hover:text-gold"
              >
                hello@corevixremodelers.com
              </a>
            </li>
            <li className="flex gap-3">
              <MapPin className="h-5 w-5 text-gold" />
              <span>123 Kitchen Way, Suite 100, Plano, TX 75024</span>
            </li>
          </ul>
          <div className="mt-6 grid grid-cols-2 gap-3 text-sm text-white/58">
            {quickLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="transition hover:text-gold"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 py-5">
        <div className="container-shell flex flex-col gap-3 text-xs text-white/42 md:flex-row md:items-center md:justify-between">
          <p>Copyright 2026 Corevix Kitchen Remodelers. All rights reserved.</p>
          <p>Privacy Policy | Terms of Service</p>
        </div>
      </div>
    </footer>
  );
}
