import { CheckCircle2 } from "lucide-react";
import { MotionSection } from "./motion-section";
import { SectionHeading } from "./section-heading";

const steps = [
  {
    title: "Free Consultation",
    text: "We listen to your goals, review photos or measurements, and identify the smartest path forward."
  },
  {
    title: "Kitchen Design & Planning",
    text: "Your layout, storage, finishes, schedule, and budget are shaped into a clear renovation plan."
  },
  {
    title: "Material Selection",
    text: "Choose cabinets, countertops, backsplash, flooring, lighting, fixtures, and hardware with guided support."
  },
  {
    title: "Remodeling & Installation",
    text: "Our team manages site protection, installation coordination, quality checks, and daily communication."
  },
  {
    title: "Final Walkthrough",
    text: "We review every detail, answer care questions, and make sure the finished kitchen feels right."
  }
];

export function Process() {
  return (
    <MotionSection id="process" className="section-pad stone-panel">
      <div className="container-shell">
        <SectionHeading
          align="center"
          label="A calmer remodeling process"
          title="Five steps from first idea to finished kitchen."
        >
          <p>
            A premium kitchen renovation should feel organized from day one.
            Our process keeps decisions clear, timelines realistic, and
            communication steady.
          </p>
        </SectionHeading>

        <div className="relative mt-14 grid gap-5 lg:grid-cols-5">
          <div className="absolute left-0 right-0 top-10 hidden h-px bg-charcoal/14 lg:block" />
          {steps.map((step, index) => (
            <article
              key={step.title}
              className="relative border border-charcoal/10 bg-white p-6 shadow-sm"
            >
              <div className="gold-gradient grid h-14 w-14 place-items-center text-xl font-black text-white shadow-[0_16px_35px_rgba(188,135,57,0.28)]">
                {index + 1}
              </div>
              <h3 className="mt-7 text-lg font-extrabold text-charcoal">
                {step.title}
              </h3>
              <p className="mt-3 text-sm leading-6 text-charcoal/66">
                {step.text}
              </p>
              <CheckCircle2 className="absolute right-5 top-5 h-5 w-5 text-gold" />
            </article>
          ))}
        </div>
      </div>
    </MotionSection>
  );
}
