import {
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  Route
} from "lucide-react";
import { MotionSection } from "./motion-section";
import { SectionHeading } from "./section-heading";

const contactCards = [
  {
    title: "Call the Remodel Desk",
    text: "+1 (000) 000-0000",
    href: "tel:+10000000000",
    icon: Phone
  },
  {
    title: "Email Your Project Notes",
    text: "hello@corevixremodelers.com",
    href: "mailto:hello@corevixremodelers.com",
    icon: Mail
  },
  {
    title: "Send Photos on WhatsApp",
    text: "Fast quote review",
    href: "https://wa.me/10000000000?text=Hi%20Corevix%20Kitchen%20Remodelers%2C%20I%20would%20like%20to%20send%20photos%20for%20a%20kitchen%20remodeling%20estimate.",
    icon: MessageCircle
  }
];

const serviceAreas = ["Plano", "Frisco", "McKinney", "Allen", "Southlake", "Dallas"];

export function Contact() {
  return (
    <MotionSection id="contact" className="section-pad bg-cream">
      <div className="container-shell">
        <div className="grid gap-10 lg:grid-cols-[0.92fr_1.08fr] lg:items-start">
          <div>
            <SectionHeading
              label="Contact Corevix"
              title="Start with a simple conversation and a clear kitchen plan."
            >
              <p>
                Share your kitchen goals, preferred timeline, and a few photos
                of the current space. We will help you understand the smartest
                next step for your kitchen remodeling or kitchen renovation
                project.
              </p>
            </SectionHeading>

            <div className="mt-8 grid gap-4">
              {contactCards.map((card) => {
                const Icon = card.icon;
                return (
                  <a
                    key={card.title}
                    href={card.href}
                    target={card.href.startsWith("https://") ? "_blank" : undefined}
                    rel={card.href.startsWith("https://") ? "noreferrer" : undefined}
                    className="focus-ring group flex items-center gap-4 border border-charcoal/10 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-gold/50 hover:shadow-[0_22px_55px_rgba(33,31,27,0.09)]"
                  >
                    <span className="grid h-12 w-12 shrink-0 place-items-center bg-gold/10 text-gold transition group-hover:bg-charcoal">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span>
                      <span className="block text-sm font-extrabold uppercase tracking-[0.12em] text-charcoal/52">
                        {card.title}
                      </span>
                      <span className="mt-1 block text-lg font-extrabold text-charcoal">
                        {card.text}
                      </span>
                    </span>
                  </a>
                );
              })}
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="border border-charcoal/10 bg-white p-5">
                <div className="flex items-center gap-3 text-gold">
                  <Clock className="h-5 w-5" />
                  <p className="text-sm font-extrabold uppercase tracking-[0.14em]">
                    Hours
                  </p>
                </div>
                <p className="mt-4 text-sm font-semibold leading-7 text-charcoal/68">
                  Mon - Fri: 8:00 AM - 6:00 PM
                  <br />
                  Saturday: 9:00 AM - 2:00 PM
                </p>
              </div>
              <div className="border border-charcoal/10 bg-white p-5">
                <div className="flex items-center gap-3 text-gold">
                  <MapPin className="h-5 w-5" />
                  <p className="text-sm font-extrabold uppercase tracking-[0.14em]">
                    Studio
                  </p>
                </div>
                <p className="mt-4 text-sm font-semibold leading-7 text-charcoal/68">
                  123 Kitchen Way, Suite 100
                  <br />
                  Plano, TX 75024
                </p>
              </div>
            </div>
          </div>

          <div className="relative overflow-hidden border border-charcoal/10 bg-white p-4 shadow-[0_32px_80px_rgba(33,31,27,0.12)]">
            <div className="marble-line relative min-h-[660px] overflow-hidden bg-[#e8e0d4] p-6 sm:min-h-[560px]">
              <div className="absolute inset-0 opacity-75">
                <div className="absolute left-[8%] top-[22%] h-[2px] w-[88%] rotate-[-18deg] bg-white/80" />
                <div className="absolute left-[12%] top-[62%] h-[2px] w-[82%] rotate-[14deg] bg-white/80" />
                <div className="absolute left-[30%] top-[6%] h-[92%] w-[2px] rotate-[8deg] bg-white/80" />
                <div className="absolute left-[65%] top-[4%] h-[94%] w-[2px] rotate-[-10deg] bg-white/80" />
                <div className="absolute left-[3%] top-[44%] h-[3px] w-[95%] rotate-[-2deg] bg-charcoal/10" />
                <div className="absolute left-[46%] top-[3%] h-[94%] w-[3px] rotate-[24deg] bg-charcoal/10" />
              </div>

              <div className="relative z-10 flex items-start justify-between gap-5">
                <div>
                  <p className="text-sm font-extrabold uppercase tracking-[0.18em] text-gold">
                    Service-area map
                  </p>
                  <h3 className="display-type mt-3 max-w-md text-4xl font-semibold leading-tight text-charcoal">
                    Local kitchen remodeling experts serving premium homes.
                  </h3>
                </div>
                <span className="hidden h-14 w-14 shrink-0 place-items-center bg-charcoal text-gold sm:grid">
                  <Navigation className="h-6 w-6" />
                </span>
              </div>

              <div className="absolute left-[44%] top-[48%] z-20 -translate-x-1/2 -translate-y-1/2">
                <div className="relative grid h-24 w-24 place-items-center rounded-full bg-gold/15">
                  <div className="absolute h-16 w-16 rounded-full bg-gold/18" />
                  <div className="gold-gradient relative grid h-12 w-12 place-items-center rounded-full text-white shadow-[0_18px_42px_rgba(188,135,57,0.35)]">
                    <MapPin className="h-6 w-6 fill-white/20" />
                  </div>
                </div>
              </div>

              <div className="absolute bottom-6 left-6 right-6 z-10 grid gap-3 sm:grid-cols-2 md:right-72 md:grid-cols-1">
                {serviceAreas.map((area, index) => (
                  <div
                    key={area}
                    className="flex items-center justify-between border border-white/60 bg-white/78 px-4 py-3 backdrop-blur"
                  >
                    <span className="flex items-center gap-3 text-sm font-extrabold text-charcoal">
                      <span className="h-2 w-2 rounded-full bg-gold" />
                      {area}
                    </span>
                    <span className="text-xs font-bold text-charcoal/40">
                      0{index + 1}
                    </span>
                  </div>
                ))}
              </div>

              <div className="absolute bottom-6 right-6 z-10 hidden max-w-[15rem] border border-charcoal/10 bg-charcoal p-5 text-white shadow-[0_22px_55px_rgba(33,31,27,0.22)] md:block">
                <div className="flex items-center gap-3 text-gold">
                  <Route className="h-5 w-5" />
                  <p className="text-xs font-extrabold uppercase tracking-[0.16em]">
                    Visit range
                  </p>
                </div>
                <p className="mt-3 text-sm font-semibold leading-6 text-white/72">
                  In-home consultations available across nearby neighborhoods
                  and surrounding service areas.
                </p>
                <a
                  href="https://www.google.com/maps/search/?api=1&query=123%20Kitchen%20Way%20Suite%20100%20Plano%20TX%2075024"
                  target="_blank"
                  rel="noreferrer"
                  className="mt-5 inline-flex text-sm font-extrabold uppercase tracking-[0.1em] text-gold transition hover:text-white"
                >
                  Open in Google Maps
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </MotionSection>
  );
}
