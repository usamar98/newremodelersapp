import { Star } from "lucide-react";
import { MotionSection } from "./motion-section";
import { SectionHeading } from "./section-heading";

const testimonials = [
  {
    name: "Sarah M.",
    text: "Corevix gave us a beautiful design and more storage than we thought possible. The team was professional, clean, and easy to communicate with from the first consultation to the final walkthrough."
  },
  {
    name: "David R.",
    text: "Our remodel finished on time and the new layout completely changed how our family uses the kitchen. The custom cabinets and lighting made the whole home feel more valuable."
  },
  {
    name: "Amanda K.",
    text: "We wanted a luxury kitchen remodel without chaos. Corevix guided the materials, kept the job site tidy, and delivered a kitchen that looks like the design board."
  },
  {
    name: "Michael T.",
    text: "The communication was smooth, the pricing was transparent, and the finished countertops, backsplash, and cabinet refacing look incredible. I would recommend them to any homeowner."
  }
];

export function Testimonials() {
  return (
    <MotionSection id="reviews" className="section-pad bg-cream">
      <div className="container-shell">
        <SectionHeading
          align="center"
          label="Homeowner reviews"
          title="Trusted for polished results and a smoother remodeling experience."
        />

        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {testimonials.map((testimonial) => (
            <article
              key={testimonial.name}
              className="border border-charcoal/10 bg-white p-6 shadow-sm"
            >
              <div className="flex gap-1 text-gold" aria-label="5 star rating">
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star key={index} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <p className="mt-6 text-sm leading-7 text-charcoal/70">
                {testimonial.text}
              </p>
              <p className="mt-6 text-base font-extrabold text-charcoal">
                {testimonial.name}
              </p>
            </article>
          ))}
        </div>
      </div>
    </MotionSection>
  );
}
