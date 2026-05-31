import Image from "next/image";
import { Check, Shield, Sparkles } from "lucide-react";
import { MotionSection } from "./motion-section";

const reasons = [
  "Custom designs for every home",
  "Transparent pricing",
  "Premium materials",
  "Clean job sites",
  "On-time completion",
  "Local remodeling experts",
  "Warranty-backed workmanship",
  "No-pressure consultation"
];

export function WhyChooseUs() {
  return (
    <MotionSection className="section-pad bg-cream">
      <div className="container-shell grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-center">
        <div className="relative overflow-hidden border border-charcoal/10 bg-white p-3 shadow-[0_28px_70px_rgba(33,31,27,0.1)]">
          <Image
            src="/images/corevix-hero-kitchen.png"
            alt="Bright premium kitchen with marble island and custom cabinetry"
            width={1536}
            height={1024}
            className="aspect-[1.1/1] w-full object-cover"
          />
          <div className="absolute bottom-7 left-7 right-7 bg-charcoal/92 p-6 text-white backdrop-blur">
            <div className="flex items-center gap-3">
              <Shield className="h-5 w-5 text-gold" />
              <p className="text-sm font-extrabold uppercase tracking-[0.16em] text-gold">
                Built for trust
              </p>
            </div>
            <p className="display-type mt-3 text-3xl font-semibold">
              Design-led remodeling with contractor-level precision.
            </p>
          </div>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-gold">
            Why homeowners choose Corevix
          </p>
          <h2 className="display-type mt-4 text-4xl font-semibold leading-tight text-charcoal md:text-5xl">
            A kitchen remodeler focused on beauty, function, and peace of mind.
          </h2>
          <p className="mt-6 text-lg leading-8 text-charcoal/70">
            We combine high-end kitchen design consultation with clear
            remodeling coordination, so homeowners know what is happening,
            what it costs, and how the finished kitchen will improve daily
            living.
          </p>

          <div className="mt-9 grid gap-4 sm:grid-cols-2">
            {reasons.map((reason) => (
              <div
                key={reason}
                className="flex items-center gap-3 border border-charcoal/10 bg-white p-4"
              >
                <span className="grid h-8 w-8 place-items-center bg-gold/12 text-gold">
                  <Check className="h-4 w-4" />
                </span>
                <span className="text-sm font-bold text-charcoal/78">
                  {reason}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-8 flex items-center gap-3 border-l-2 border-gold pl-5 text-charcoal/70">
            <Sparkles className="h-5 w-5 text-gold" />
            <p className="text-sm font-semibold">
              Premium materials, tidy crews, and a warranty-backed finish
              without a high-pressure sales pitch.
            </p>
          </div>
        </div>
      </div>
    </MotionSection>
  );
}
