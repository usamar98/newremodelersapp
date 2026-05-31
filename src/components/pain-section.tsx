import {
  BadgeDollarSign,
  Boxes,
  CircleAlert,
  CookingPot,
  LightbulbOff,
  PanelsTopLeft,
  Wrench
} from "lucide-react";
import { MotionSection } from "./motion-section";
import { SectionHeading } from "./section-heading";

const problems = [
  { title: "Outdated kitchen layout", icon: PanelsTopLeft },
  { title: "Poor storage", icon: Boxes },
  { title: "Old cabinets", icon: Wrench },
  { title: "Bad lighting", icon: LightbulbOff },
  { title: "Damaged countertops", icon: CircleAlert },
  { title: "Low home value", icon: BadgeDollarSign },
  { title: "No modern cooking flow", icon: CookingPot }
];

export function PainSection() {
  return (
    <MotionSection className="section-pad stone-panel border-y border-charcoal/10">
      <div className="container-shell grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <SectionHeading
          label="When the kitchen works against you"
          title="Your busiest room should not feel like a daily compromise."
        >
          <p>
            Your kitchen should feel beautiful, functional, and built around
            your lifestyle. If the layout is cramped, storage is missing, or the
            finishes make the whole home feel dated, a thoughtful kitchen
            renovation can change how every day starts and ends.
          </p>
        </SectionHeading>

        <div className="grid gap-4 sm:grid-cols-2">
          {problems.map((problem) => {
            const Icon = problem.icon;
            return (
              <div
                key={problem.title}
                className="group flex items-center gap-4 border border-charcoal/10 bg-white/82 p-5 shadow-sm transition hover:-translate-y-1 hover:border-gold/45 hover:shadow-[0_20px_45px_rgba(33,31,27,0.08)]"
              >
                <span className="grid h-12 w-12 shrink-0 place-items-center bg-charcoal text-gold transition group-hover:bg-gold group-hover:text-white">
                  <Icon className="h-5 w-5" />
                </span>
                <p className="text-base font-bold text-charcoal">
                  {problem.title}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </MotionSection>
  );
}
