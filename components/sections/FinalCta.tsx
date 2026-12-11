import Image from "next/image";
import { CtaPanel } from "./CtaPanel";

export function FinalCta() {
  return (
    <section className="section bg-white">
      <div className="shell">
        <div data-reveal className="relative overflow-hidden rounded-[2.5rem] text-white">
          <Image
            src="/images/photos/termites-banner.webp"
            alt="Termites on damaged wood"
            fill
            sizes="(min-width: 76rem) 76rem, 100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-ink/65" />
          <div className="relative grid items-center gap-8 p-6 sm:p-10 lg:grid-cols-2 lg:px-12 lg:py-20">
            <div>
              <h2 className="font-display text-4xl text-balance sm:text-5xl">Stop the Pests Before They Spread</h2>
              <p className="mt-4 max-w-md text-lg text-white/90">
                Send us your property details today and get a quote from Onyx Pest Management.
              </p>
            </div>
            <CtaPanel />
          </div>
        </div>
      </div>
    </section>
  );
}
