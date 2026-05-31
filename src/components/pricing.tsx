import { ArrowRight, Check } from "lucide-react";
import { MotionSection } from "./motion-section";
import { SectionHeading } from "./section-heading";

const packages = [
  {
    name: "Refresh Kitchen",
    price: "$7,500",
    description: "For cabinet refacing, paint, backsplash, small upgrades",
    features: [
      "Cabinet refacing or painting",
      "Hardware refresh",
      "Backsplash upgrade",
      "Fixture and finish guidance"
    ]
  },
  {
    name: "Complete Remodel",
    price: "$18,000",
    description:
      "Cabinets, countertops, flooring, lighting, sink, full redesign",
    featured: true,
    features: [
      "New cabinetry planning",
      "Countertop installation",
      "Flooring and lighting",
      "Sink, faucet, and layout updates"
    ]
  },
  {
    name: "Luxury Kitchen Transformation",
    price: "$35,000",
    description:
      "Premium cabinetry, stone countertops, island, lighting, smart storage, full layout upgrade",
    features: [
      "Premium cabinetry and smart storage",
      "Stone counters and waterfall island",
      "Layered lighting plan",
      "Full layout and finish upgrade"
    ]
  }
];

export function Pricing() {
  return (
    <MotionSection id="pricing" className="section-pad stone-panel">
      <div className="container-shell">
        <SectionHeading
          align="center"
          label="Kitchen remodeling packages"
          title="Flexible starting points for different scopes and ambitions."
        >
          <p>
            These packages help homeowners understand common project levels
            before the final estimate. Every kitchen renovation is priced after
            scope, measurements, materials, and project complexity are reviewed.
          </p>
        </SectionHeading>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {packages.map((pack) => (
            <article
              key={pack.name}
              className={
                pack.featured
                  ? "relative border border-gold bg-charcoal p-7 text-white shadow-[0_30px_70px_rgba(33,31,27,0.24)]"
                  : "border border-charcoal/10 bg-white p-7 text-charcoal shadow-sm"
              }
            >
              {pack.featured ? (
                <span className="gold-gradient absolute right-5 top-5 px-3 py-1 text-xs font-extrabold uppercase tracking-[0.14em] text-white">
                  Most Popular
                </span>
              ) : null}
              <h3 className="text-2xl font-extrabold">{pack.name}</h3>
              <p
                className={
                  pack.featured
                    ? "mt-4 min-h-16 text-sm leading-6 text-white/68"
                    : "mt-4 min-h-16 text-sm leading-6 text-charcoal/64"
                }
              >
                {pack.description}
              </p>
              <p className="mt-7 text-sm font-bold uppercase tracking-[0.16em] text-gold">
                Starting from
              </p>
              <p className="display-type mt-2 text-5xl font-semibold">
                {pack.price}
              </p>

              <ul className="mt-8 grid gap-4">
                {pack.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <Check className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
                    <span
                      className={
                        pack.featured
                          ? "text-sm font-semibold text-white/80"
                          : "text-sm font-semibold text-charcoal/72"
                      }
                    >
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              <a
                href="#quote"
                className={
                  pack.featured
                    ? "focus-ring gold-gradient mt-8 inline-flex w-full items-center justify-center gap-3 rounded-[4px] px-5 py-4 text-sm font-extrabold uppercase tracking-[0.1em] text-white"
                    : "focus-ring mt-8 inline-flex w-full items-center justify-center gap-3 rounded-[4px] border border-charcoal/18 px-5 py-4 text-sm font-extrabold uppercase tracking-[0.1em] text-charcoal transition hover:border-gold hover:text-gold"
                }
              >
                Request This Scope
                <ArrowRight className="h-4 w-4" />
              </a>
            </article>
          ))}
        </div>

        <p className="mx-auto mt-8 max-w-3xl text-center text-sm font-semibold leading-6 text-charcoal/62">
          Final pricing depends on kitchen size, material selection, and
          project scope.
        </p>
      </div>
    </MotionSection>
  );
}
