import {
  Bath,
  Brush,
  Hammer,
  Home,
  LampCeiling,
  Layers3,
  PaintBucket,
  PanelsTopLeft,
  RockingChair,
  Sofa,
  Sparkles,
  Waves
} from "lucide-react";
import { MotionSection } from "./motion-section";
import { SectionHeading } from "./section-heading";

const services = [
  {
    title: "Full Kitchen Remodeling",
    icon: Home,
    description:
      "Complete kitchen renovation planning, demolition, cabinetry, surfaces, flooring, lighting, and finish installation."
  },
  {
    title: "Custom Kitchen Cabinets",
    icon: PanelsTopLeft,
    description:
      "Tailored storage, premium door styles, soft-close hardware, and built-in organization designed around your kitchen."
  },
  {
    title: "Cabinet Refacing",
    icon: PaintBucket,
    description:
      "A high-impact refresh for solid cabinet boxes with new fronts, hardware, color, and a cleaner modern profile."
  },
  {
    title: "Countertop Installation",
    icon: Layers3,
    description:
      "Quartz, granite, marble-inspired surfaces, waterfall islands, edge profiles, sink cutouts, and precise installation."
  },
  {
    title: "Kitchen Islands",
    icon: RockingChair,
    description:
      "Statement islands with seating, storage, stone surfaces, integrated outlets, and better prep space."
  },
  {
    title: "Backsplash Installation",
    icon: Brush,
    description:
      "Tile, slab, herringbone, artisan ceramic, and stone backsplashes that make the cooking zone feel finished."
  },
  {
    title: "Flooring Upgrades",
    icon: Waves,
    description:
      "Durable wood-look, engineered hardwood, luxury vinyl, and tile options that handle busy family kitchens."
  },
  {
    title: "Lighting & Electrical",
    icon: LampCeiling,
    description:
      "Layered task lighting, pendants, under-cabinet lighting, outlets, switches, and brighter cooking zones."
  },
  {
    title: "Sink & Faucet Upgrades",
    icon: Bath,
    description:
      "Workstation sinks, premium faucets, pot fillers, filtered water, disposal swaps, and clean plumbing coordination."
  },
  {
    title: "Open-Concept Kitchen Renovations",
    icon: Hammer,
    description:
      "Layout changes that connect cooking, dining, and living areas while improving traffic flow and everyday hosting."
  }
];

export function Services() {
  return (
    <MotionSection id="services" className="section-pad bg-cream">
      <div className="container-shell">
        <div className="flex flex-col gap-7 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            label="Kitchen remodeling services"
            title="Every surface, storage detail, and finish handled with intention."
          >
            <p>
              From cabinet refacing to a luxury kitchen remodel, Corevix
              Kitchen Remodelers builds a clear scope around your home, budget,
              lifestyle, and timeline.
            </p>
          </SectionHeading>
          <a
            href="#quote"
            className="focus-ring inline-flex w-fit items-center gap-3 border border-gold/45 bg-white px-5 py-3 text-sm font-extrabold uppercase tracking-[0.1em] text-charcoal transition hover:border-gold hover:bg-gold hover:text-white"
          >
            <Sparkles className="h-4 w-4" />
            Plan My Kitchen
          </a>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <article
                key={service.title}
                className="group flex min-h-[260px] flex-col border border-charcoal/10 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-gold/50 hover:shadow-[0_22px_50px_rgba(33,31,27,0.09)]"
              >
                <span className="grid h-12 w-12 place-items-center border border-gold/30 bg-gold/10 text-gold transition group-hover:bg-charcoal">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-6 text-lg font-extrabold leading-snug text-charcoal">
                  {service.title}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-6 text-charcoal/66">
                  {service.description}
                </p>
                <a
                  href="#quote"
                  className="mt-5 text-sm font-extrabold text-gold transition group-hover:text-charcoal"
                >
                  Learn More
                </a>
              </article>
            );
          })}
        </div>
      </div>
    </MotionSection>
  );
}
