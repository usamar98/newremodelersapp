import Image from "next/image";
import {
  ArrowRight,
  BadgeCheck,
  CalendarClock,
  ClipboardCheck,
  ShieldCheck,
  Sparkles,
  Star
} from "lucide-react";
import { MotionSection } from "./motion-section";

const trustBadges = [
  { label: "Licensed & Insured", icon: ShieldCheck },
  { label: "Free Design Consultation", icon: ClipboardCheck },
  { label: "20+ Years Combined Experience", icon: BadgeCheck },
  { label: "Fast Project Timelines", icon: CalendarClock }
];

const stats = [
  "250+ Kitchens Remodeled",
  "4.9/5 Homeowner Rating",
  "100% Custom Designs"
];

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-28 md:pt-32">
      <div className="absolute inset-x-0 top-0 h-1 gold-gradient" />
      <div className="container-shell grid items-center gap-12 py-14 lg:grid-cols-[0.92fr_1.08fr] lg:py-24">
        <MotionSection className="relative z-10">
          <h1 className="display-type max-w-3xl text-4xl font-semibold leading-[1.03] text-charcoal sm:text-5xl md:text-7xl md:leading-[0.96]">
            Transform Your Kitchen Into the Heart of Your Home
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-charcoal/72 md:text-xl">
            Premium kitchen remodeling, custom cabinetry, countertops,
            lighting, flooring, and full renovation solutions for homeowners.
          </p>

          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <a
              href="#quote"
              className="focus-ring gold-gradient inline-flex items-center justify-center gap-3 rounded-[4px] px-5 py-4 text-center text-sm font-extrabold uppercase tracking-[0.08em] text-white shadow-[0_24px_50px_rgba(188,135,57,0.26)] transition hover:-translate-y-0.5 sm:px-6 sm:tracking-[0.1em]"
            >
              Get Free Kitchen Estimate
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#work"
              className="focus-ring inline-flex items-center justify-center gap-3 rounded-[4px] border border-charcoal/20 bg-white px-5 py-4 text-center text-sm font-extrabold uppercase tracking-[0.08em] text-charcoal transition hover:-translate-y-0.5 hover:border-gold/70 sm:px-6 sm:tracking-[0.1em]"
            >
              View Our Transformations
            </a>
          </div>

          <div className="mt-10 grid gap-3 sm:grid-cols-2">
            {trustBadges.map((badge) => {
              const Icon = badge.icon;
              return (
                <div
                  key={badge.label}
                  className="flex items-center gap-3 border border-charcoal/10 bg-white/80 px-4 py-3 shadow-sm"
                >
                  <span className="grid h-9 w-9 place-items-center bg-gold/10 text-gold">
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className="text-sm font-bold text-charcoal/78">
                    {badge.label}
                  </span>
                </div>
              );
            })}
          </div>
        </MotionSection>

        <MotionSection className="relative" delay={0.1}>
          <div className="relative">
            <div className="absolute -left-4 -top-4 hidden h-32 w-32 border-l border-t border-gold/50 md:block" />
            <div className="absolute -bottom-4 -right-4 hidden h-32 w-32 border-b border-r border-gold/50 md:block" />
            <div className="relative overflow-hidden rounded-[8px] border border-white/70 bg-white shadow-[0_32px_80px_rgba(33,31,27,0.18)]">
              <Image
                src="/images/corevix-hero-kitchen.png"
                alt="Luxury remodeled kitchen with marble island and warm brass lighting"
                width={1536}
                height={1024}
                priority
                className="aspect-[1.12/1] h-full w-full object-cover lg:aspect-[1.05/1]"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-charcoal/72 to-transparent p-5 md:p-7">
                <div className="flex items-center gap-2 text-sm font-semibold text-white">
                  <Star className="h-4 w-4 fill-gold text-gold" />
                  Kitchen design consultation included with every estimate
                </div>
              </div>
            </div>

            <div className="absolute -bottom-7 left-4 right-4 grid gap-3 sm:left-auto sm:right-8 sm:w-72">
              {stats.map((stat, index) => (
                <div
                  key={stat}
                  className="flex items-center gap-3 border border-white/15 bg-charcoal px-4 py-3 text-white shadow-[0_18px_42px_rgba(33,31,27,0.28)]"
                >
                  <span className="grid h-9 w-9 shrink-0 place-items-center bg-gold/18 text-gold">
                    <Sparkles className="h-4 w-4" />
                  </span>
                  <span className="text-sm font-extrabold">{stat}</span>
                  <span className="ml-auto text-xs text-white/35">
                    0{index + 1}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </MotionSection>
      </div>
    </section>
  );
}
