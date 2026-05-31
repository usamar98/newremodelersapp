import { FinalCTA } from "@/components/final-cta";
import { FloatingWhatsApp } from "@/components/floating-whatsapp";
import { Footer } from "@/components/footer";
import { FAQ } from "@/components/faq";
import { Gallery } from "@/components/gallery";
import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { PainSection } from "@/components/pain-section";
import { Pricing } from "@/components/pricing";
import { Process } from "@/components/process";
import { QuoteForm } from "@/components/quote-form";
import { Services } from "@/components/services";
import { Testimonials } from "@/components/testimonials";
import { WhyChooseUs } from "@/components/why-choose-us";
import { Contact } from "@/components/contact";

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "HomeAndConstructionBusiness",
  name: "Corevix Kitchen Remodelers",
  image: "https://corevixkitchenremodelers.com/images/corevix-hero-kitchen.png",
  url: "https://corevixkitchenremodelers.com",
  telephone: "+10000000000",
  priceRange: "$$$",
  description:
    "Premium kitchen remodeling and kitchen renovation contractor specializing in custom kitchen cabinets, countertop installation, cabinet refacing, islands, lighting, flooring, and full kitchen design consultation.",
  areaServed: [
    "Plano",
    "Frisco",
    "McKinney",
    "Allen",
    "Southlake",
    "Dallas"
  ],
  address: {
    "@type": "PostalAddress",
    streetAddress: "123 Kitchen Way, Suite 100",
    addressLocality: "Plano",
    addressRegion: "TX",
    postalCode: "75024",
    addressCountry: "US"
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "08:00",
      closes: "18:00"
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Saturday",
      opens: "09:00",
      closes: "14:00"
    }
  ],
  sameAs: [
    "https://www.facebook.com/",
    "https://www.instagram.com/",
    "https://www.linkedin.com/"
  ]
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />
      <Header />
      <main>
        <Hero />
        <PainSection />
        <Services />
        <Gallery />
        <QuoteForm />
        <Process />
        <WhyChooseUs />
        <Pricing />
        <Testimonials />
        <FAQ />
        <Contact />
        <FinalCTA />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
