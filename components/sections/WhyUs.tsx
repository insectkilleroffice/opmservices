import Image from "next/image";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { REASONS } from "@/lib/content";

export function WhyUs() {
  return (
    <section id="why-onyx" className="section bg-teal text-white">
      <div className="shell">
        <SectionHeading eyebrow="The difference" title="Why Onyx Pest Management" onDark />
        <div className="mt-12 grid gap-4 lg:grid-cols-[1fr_1.4fr]">
          <div data-reveal className="relative min-h-80 overflow-hidden rounded-[2rem]">
            <Image
              src="/images/photos/team-fumigation.jpg"
              alt="Technician in a protective suit spraying inside an office"
              fill
              sizes="(min-width: 64rem) 30rem, 100vw"
              className="object-cover"
            />
          </div>
          <ul className="grid gap-4 sm:grid-cols-2">
            {REASONS.map((reason) => (
              <li key={reason.title}>
                <div data-reveal className="h-full rounded-[2rem] bg-night p-7">
                  <span className="grid size-14 place-items-center rounded-full bg-teal">
                    <Icon name={reason.icon} className="size-7" />
                  </span>
                  <h3 className="mt-8 font-display text-2xl leading-tight">{reason.title}</h3>
                  <p className="mt-2 text-white/80">{reason.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
