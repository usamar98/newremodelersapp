import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { MotionSection } from "./motion-section";
import { SectionHeading } from "./section-heading";

const projects = [
  {
    title: "Modern White Kitchen",
    image: "/images/modern-white-kitchen.png",
    details: "Full Remodel | 4 Weeks | Cabinets + Countertops + Lighting",
    type: "Full kitchen remodel",
    timeline: "4 Weeks",
    upgrade: "Quartz island and custom pantry wall",
    budget: "$25k - $50k"
  },
  {
    title: "Luxury Marble Kitchen",
    image: "/images/luxury-marble-kitchen.png",
    details: "Luxury Remodel | 6 Weeks | Marble + Island + Brass Fixtures",
    type: "Luxury kitchen remodel",
    timeline: "6 Weeks",
    upgrade: "Waterfall stone and premium cabinetry",
    budget: "$50k+"
  },
  {
    title: "Compact Apartment Kitchen",
    image: "/images/compact-apartment-kitchen.png",
    details: "Compact Renovation | 3 Weeks | Storage + Counters + Lighting",
    type: "Kitchen renovation",
    timeline: "3 Weeks",
    upgrade: "Space-saving cabinets and brighter flow",
    budget: "$10k - $25k"
  },
  {
    title: "Farmhouse Kitchen",
    image: "/images/farmhouse-kitchen.png",
    details: "Farmhouse Update | 5 Weeks | Island + Backsplash + Flooring",
    type: "Open-concept renovation",
    timeline: "5 Weeks",
    upgrade: "Warm wood island and family dining flow",
    budget: "$25k - $50k"
  },
  {
    title: "Dark Cabinet Premium Kitchen",
    image: "/images/dark-cabinet-premium-kitchen.png",
    details: "Premium Upgrade | 5 Weeks | Dark Cabinets + Stone + Lighting",
    type: "Custom kitchen cabinets",
    timeline: "5 Weeks",
    upgrade: "Charcoal cabinetry and dramatic stone",
    budget: "$35k+"
  },
  {
    title: "Open-Concept Family Kitchen",
    image: "/images/open-concept-family-kitchen.png",
    details: "Full Remodel | 7 Weeks | Layout + Island + Smart Storage",
    type: "Kitchen renovation contractor",
    timeline: "7 Weeks",
    upgrade: "Open sightlines and large gathering island",
    budget: "$50k+"
  }
];

export function Gallery() {
  return (
    <MotionSection id="work" className="section-pad charcoal-panel">
      <div className="container-shell">
        <div className="flex flex-col gap-7 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            tone="dark"
            label="Before and after transformations"
            title="Portfolio-style kitchen upgrades with measurable daily impact."
          >
            <p className="text-white/72">
              Use these transformation concepts as a visual starting point for
              your own kitchen design consultation. Each project is scoped
              around layout, storage, finishes, timeline, and budget.
            </p>
          </SectionHeading>
          <a
            href="#quote"
            className="focus-ring inline-flex w-fit items-center gap-3 border border-white/20 px-5 py-3 text-sm font-extrabold uppercase tracking-[0.1em] text-white transition hover:border-gold hover:text-gold"
          >
            Start a Similar Project
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((project) => (
            <article
              key={project.title}
              className="group overflow-hidden border border-white/10 bg-white/[0.04] shadow-[0_24px_60px_rgba(0,0,0,0.22)] transition hover:-translate-y-1 hover:border-gold/55"
            >
              <div className="relative aspect-[1.35/1] overflow-hidden">
                <Image
                  src={project.image}
                  alt={`${project.title} kitchen renovation`}
                  fill
                  unoptimized
                  loading="eager"
                  sizes="(min-width: 1280px) 33vw, (min-width: 768px) 50vw, 100vw"
                  className="object-cover transition duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-y-0 left-0 w-[38%] overflow-hidden border-r border-white/70 grayscale">
                  <Image
                    src={project.image}
                    alt=""
                    fill
                    unoptimized
                    loading="eager"
                    sizes="40vw"
                    className="object-cover brightness-75 saturate-50"
                  />
                  <span className="absolute left-3 top-3 bg-charcoal/84 px-3 py-1 text-xs font-extrabold uppercase tracking-[0.14em] text-white">
                    Before
                  </span>
                </div>
                <span className="absolute right-3 top-3 gold-gradient px-3 py-1 text-xs font-extrabold uppercase tracking-[0.14em] text-white">
                  After
                </span>
              </div>
              <div className="p-6">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.16em] text-gold">
                      {project.type}
                    </p>
                    <h3 className="mt-2 text-xl font-extrabold text-white">
                      {project.title}
                    </h3>
                  </div>
                  <ArrowUpRight className="h-5 w-5 shrink-0 text-gold" />
                </div>
                <p className="mt-4 text-sm font-semibold leading-6 text-white/72">
                  {project.details}
                </p>
                <dl className="mt-5 grid grid-cols-3 gap-3 border-t border-white/10 pt-5 text-xs">
                  <div>
                    <dt className="text-white/42">Timeline</dt>
                    <dd className="mt-1 font-bold text-white">
                      {project.timeline}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-white/42">Budget</dt>
                    <dd className="mt-1 font-bold text-white">
                      {project.budget}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-white/42">Key upgrade</dt>
                    <dd className="mt-1 font-bold text-white">
                      {project.upgrade}
                    </dd>
                  </div>
                </dl>
              </div>
            </article>
          ))}
        </div>
      </div>
    </MotionSection>
  );
}
