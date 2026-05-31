"use client";

import { ChevronDown } from "lucide-react";
import { useState } from "react";
import { MotionSection } from "./motion-section";
import { SectionHeading } from "./section-heading";

const faqs = [
  {
    question: "How long does a kitchen remodel take?",
    answer:
      "Most kitchen remodeling projects take 3 to 8 weeks depending on scope, materials, layout changes, permitting, and trade coordination. Smaller cabinet refacing or countertop installation projects can be faster."
  },
  {
    question: "Do you offer free estimates?",
    answer:
      "Yes. We offer a free kitchen design consultation and estimate so you can understand the project scope, recommended upgrades, and realistic next steps before committing."
  },
  {
    question: "Can you work with my budget?",
    answer:
      "Yes. We help homeowners prioritize the upgrades that matter most, then recommend cabinet, countertop, flooring, lighting, and layout options that fit the budget range."
  },
  {
    question: "Do I need to move out during remodeling?",
    answer:
      "Most homeowners stay in the home during a kitchen renovation. We help plan dust control, job site cleanliness, work zones, and temporary kitchen options where needed."
  },
  {
    question: "Do you help with kitchen design?",
    answer:
      "Yes. Our kitchen design consultation covers layout, storage, material selection, lighting, color direction, and the overall cooking and gathering flow."
  },
  {
    question: "Can you replace only cabinets or countertops?",
    answer:
      "Yes. We can handle cabinet refacing, custom kitchen cabinets, countertop installation, backsplash updates, sink and faucet upgrades, or a full kitchen remodel."
  },
  {
    question: "Are you licensed and insured?",
    answer:
      "Yes. Corevix Kitchen Remodelers is presented as a licensed and insured kitchen renovation contractor for this premium demo site."
  },
  {
    question: "Do you offer financing?",
    answer:
      "Financing options can be discussed during the consultation. This demo uses a placeholder answer and can be connected to a real financing partner later."
  }
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <MotionSection id="faq" className="section-pad stone-panel">
      <div className="container-shell grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
        <SectionHeading
          label="FAQ"
          title="Clear answers before you invite a crew into your home."
        >
          <p>
            Homeowners deserve clarity before starting a kitchen remodeling
            project. These are the questions that usually come up before an
            estimate or consultation.
          </p>
        </SectionHeading>

        <div className="grid gap-3">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div key={faq.question} className="border border-charcoal/10 bg-white">
                <button
                  className="focus-ring flex w-full items-center justify-between gap-5 px-5 py-5 text-left text-base font-extrabold text-charcoal"
                  onClick={() => setOpenIndex(isOpen ? -1 : index)}
                  aria-expanded={isOpen}
                >
                  {faq.question}
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-gold transition ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {isOpen ? (
                  <div className="px-5 pb-5 text-sm leading-7 text-charcoal/68">
                    {faq.answer}
                  </div>
                ) : null}
              </div>
            );
          })}
        </div>
      </div>
    </MotionSection>
  );
}
