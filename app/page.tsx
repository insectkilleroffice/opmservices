import { ChatProvider } from "@/components/chat/ChatProvider";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { Areas } from "@/components/sections/Areas";
import { Faq } from "@/components/sections/Faq";
import { FinalCta } from "@/components/sections/FinalCta";
import { Hero } from "@/components/sections/Hero";
import { Location } from "@/components/sections/Location";
import { Properties } from "@/components/sections/Properties";
import { QuoteSection } from "@/components/sections/QuoteSection";
import { Services } from "@/components/sections/Services";
import { Steps } from "@/components/sections/Steps";
import { VisitChecklist } from "@/components/sections/VisitChecklist";
import { WhyUs } from "@/components/sections/WhyUs";
import { Reveal } from "@/components/ui/Reveal";
import { SITE } from "@/lib/site";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: SITE.name,
  slogan: SITE.slogan,
  description: SITE.description,
  url: SITE.url,
  telephone: "+923341248877",
  email: SITE.email,
  logo: `${SITE.url}/icon.png`,
  image: `${SITE.url}/images/photos/hero-technician.png`,
  address: {
    "@type": "PostalAddress",
    streetAddress: SITE.address.street,
    addressLocality: SITE.address.city,
    addressCountry: "PK",
  },
  geo: { "@type": "GeoCoordinates", ...SITE.geo },
  areaServed: SITE.cities.map((name) => ({ "@type": "City", name })),
  sameAs: [SITE.facebook, SITE.instagram],
};

export default function Home() {
  return (
    <ChatProvider>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <Header />
      <main>
        <Hero />
        <QuoteSection />
        <Services />
        <Properties />
        <Steps />
        <WhyUs />
        <Areas />
        <Location />
        <VisitChecklist />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
      <Reveal />
    </ChatProvider>
  );
}
