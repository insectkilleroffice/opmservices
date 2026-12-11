import Image from "next/image";
import { Icon } from "@/components/ui/Icon";
import { QuoteButton } from "@/components/ui/QuoteButton";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SERVICES } from "@/lib/content";

const TINTS = ["bg-white", "bg-mint", "bg-tint"];

export function Services() {
  return (
    <section id="services" className="section">
      <div className="shell">
        <SectionHeading
          eyebrow="What we treat"
          title="Our Pest Control Services"
          text="A different pest needs a different method. Pick yours, or ask us."
        />

        {/* Staggered cards on wide screens: every second one sits lower. */}
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:pb-10">
          {SERVICES.map((service, i) => (
            <li key={service.title} className="lg:even:translate-y-10">
              <article data-reveal className={`flex h-full flex-col rounded-[2rem] p-3 ${TINTS[i % TINTS.length]}`}>
                <div className="relative aspect-[5/4]">
                  <Image
                    src={service.image.src}
                    alt={service.image.alt}
                    fill
                    sizes="(min-width: 64rem) 18rem, (min-width: 40rem) 50vw, 100vw"
                    className={
                      service.image.cover
                        ? "rounded-3xl object-cover"
                        : `object-contain ${service.image.blend ? "mix-blend-multiply" : "p-2"}`
                    }
                  />
                  {/* The ring in the section colour reads as a notch cut out of the card. */}
                  <span className="absolute -top-5 -right-5 grid size-16 place-items-center rounded-full border-8 border-mist bg-brand text-white">
                    <Icon name={service.icon} />
                  </span>
                </div>
                <div className="px-3 pt-4 pb-3">
                  <h3 className="font-display text-2xl leading-tight text-ink">{service.title}</h3>
                  <p className="mt-2">{service.text}</p>
                </div>
              </article>
            </li>
          ))}

          <li className="lg:even:translate-y-10">
            <div data-reveal className="flex h-full flex-col justify-between gap-8 rounded-[2rem] bg-ink p-7 text-white">
              <Icon name="chat" className="size-12 text-aqua" />
              <p className="font-display text-3xl leading-tight">Not sure what is bothering you?</p>
              <QuoteButton className="btn btn-teal w-full">Ask About Your Pest Problem</QuoteButton>
            </div>
          </li>
        </ul>
      </div>
    </section>
  );
}
