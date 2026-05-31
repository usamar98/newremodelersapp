import { ArrowRight, Phone } from "lucide-react";
import { MotionSection } from "./motion-section";

export function FinalCTA() {
  return (
    <MotionSection className="bg-charcoal py-16 text-white">
      <div className="container-shell">
        <div className="marble-line border border-white/12 bg-white/[0.04] p-8 md:p-12">
          <div className="relative z-10 grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <h2 className="display-type text-4xl font-semibold leading-tight md:text-5xl">
                Ready to Build Your Dream Kitchen?
              </h2>
              <p className="mt-5 max-w-2xl text-lg leading-8 text-white/70">
                Book your free consultation today and get a clear plan,
                timeline, and estimate for your kitchen remodel.
              </p>
            </div>
            <div className="flex flex-col gap-4 sm:flex-row lg:flex-col xl:flex-row">
              <a
                href="#quote"
                className="focus-ring gold-gradient inline-flex items-center justify-center gap-3 rounded-[4px] px-6 py-4 text-sm font-extrabold uppercase tracking-[0.1em] text-white"
              >
                Get Free Estimate
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="tel:+10000000000"
                className="focus-ring inline-flex items-center justify-center gap-3 rounded-[4px] border border-white/18 px-6 py-4 text-sm font-extrabold uppercase tracking-[0.1em] text-white transition hover:border-gold hover:text-gold"
              >
                <Phone className="h-4 w-4" />
                Call Now
              </a>
            </div>
          </div>
        </div>
      </div>
    </MotionSection>
  );
}
