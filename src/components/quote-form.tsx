"use client";

import { ArrowRight, CheckCircle2, MessageCircle, ShieldCheck } from "lucide-react";
import { FormEvent, useState } from "react";
import { MotionSection } from "./motion-section";

const projectTypes = [
  "Full Kitchen Remodel",
  "Cabinets Only",
  "Countertops",
  "Kitchen Island",
  "Flooring",
  "Not Sure Yet"
];

const budgetRanges = ["Under $10k", "$10k - $25k", "$25k - $50k", "$50k+"];
const timelines = ["ASAP", "1-3 Months", "3-6 Months", "Just Planning"];

export function QuoteForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
    event.currentTarget.reset();
  }

  return (
    <MotionSection id="quote" className="section-pad bg-cream">
      <div className="container-shell grid gap-8 lg:grid-cols-[0.82fr_1.18fr] lg:items-stretch">
        <div className="charcoal-panel marble-line flex flex-col justify-between p-8 md:p-10">
          <div className="relative z-10">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-gold">
              Free estimate
            </p>
            <h2 className="display-type mt-4 text-4xl font-semibold leading-tight text-white md:text-5xl">
              Get Your Free Kitchen Remodeling Estimate
            </h2>
            <p className="mt-5 text-lg leading-8 text-white/70">
              Tell us what you want to change and a kitchen remodeling
              specialist will help you map scope, materials, timeline, and next
              steps.
            </p>
          </div>

          <div className="relative z-10 mt-10 grid gap-4">
            {[
              "No-pressure kitchen design consultation",
              "Clear project scope before decisions",
              "Cabinet, countertop, flooring, and lighting guidance"
            ].map((item) => (
              <div key={item} className="flex items-center gap-3 text-white/82">
                <CheckCircle2 className="h-5 w-5 text-gold" />
                <span className="text-sm font-semibold">{item}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="border border-charcoal/10 bg-white p-5 shadow-[0_28px_70px_rgba(33,31,27,0.09)] md:p-8">
          {submitted ? (
            <div className="mb-6 flex items-start gap-4 border border-gold/35 bg-gold/10 p-5 text-charcoal">
              <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-gold" />
              <p className="font-bold">
                Thank you! Our kitchen remodeling specialist will contact you
                shortly.
              </p>
            </div>
          ) : null}

          <form className="grid gap-4" onSubmit={handleSubmit}>
            <div className="grid gap-4 md:grid-cols-2">
              <input className="field" name="name" placeholder="Full Name" required />
              <input
                className="field"
                name="phone"
                placeholder="Phone Number"
                type="tel"
                required
              />
              <input
                className="field"
                name="email"
                placeholder="Email Address"
                type="email"
                required
              />
              <input className="field" name="city" placeholder="City / Area" required />
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              <select className="field" name="projectType" defaultValue="" required>
                <option value="" disabled>
                  Project Type
                </option>
                {projectTypes.map((type) => (
                  <option key={type}>{type}</option>
                ))}
              </select>

              <select className="field" name="budget" defaultValue="" required>
                <option value="" disabled>
                  Budget Range
                </option>
                {budgetRanges.map((range) => (
                  <option key={range}>{range}</option>
                ))}
              </select>

              <select className="field" name="timeline" defaultValue="" required>
                <option value="" disabled>
                  Timeline
                </option>
                {timelines.map((timeline) => (
                  <option key={timeline}>{timeline}</option>
                ))}
              </select>
            </div>

            <textarea
              className="field min-h-36 resize-y"
              name="message"
              placeholder="Tell us about your current kitchen, must-have upgrades, preferred materials, or any concerns."
            />

            <div className="grid gap-4 sm:grid-cols-2">
              <button
                type="submit"
                className="focus-ring gold-gradient inline-flex items-center justify-center gap-3 rounded-[4px] px-6 py-4 text-sm font-extrabold uppercase tracking-[0.1em] text-white transition hover:-translate-y-0.5"
              >
                Get Free Kitchen Estimate
                <ArrowRight className="h-4 w-4" />
              </button>
              <a
                href="https://wa.me/10000000000?text=Hi%20Corevix%20Kitchen%20Remodelers%2C%20I%20would%20like%20to%20send%20project%20details%20for%20a%20kitchen%20remodeling%20estimate."
                target="_blank"
                rel="noreferrer"
                className="focus-ring inline-flex items-center justify-center gap-3 rounded-[4px] border border-charcoal/18 px-6 py-4 text-sm font-extrabold uppercase tracking-[0.1em] text-charcoal transition hover:border-gold hover:text-gold"
              >
                <MessageCircle className="h-4 w-4" />
                Send Project Details on WhatsApp
              </a>
            </div>

            <p className="flex items-center gap-2 text-xs font-semibold text-charcoal/54">
              <ShieldCheck className="h-4 w-4 text-gold" />
              Your information is private and used only to discuss your kitchen
              project.
            </p>
          </form>
        </div>
      </div>
    </MotionSection>
  );
}
