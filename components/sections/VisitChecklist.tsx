import Image from "next/image";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { VISIT_TIPS } from "@/lib/content";

export function VisitChecklist() {
  return (
    <section id="your-visit" className="section bg-mint">
      <div className="shell grid items-center gap-10 lg:grid-cols-2">
        <div>
          <SectionHeading eyebrow="Prepare" title="Before and After Your Visit" />
          <ul className="mt-8 space-y-3">
            {VISIT_TIPS.map((tip) => (
              <li key={tip.text} data-reveal className="flex items-center gap-4 rounded-3xl bg-white p-4">
                <span className="grid size-12 shrink-0 place-items-center rounded-full bg-mint text-teal-dark">
                  <Icon name={tip.icon} />
                </span>
                {tip.text}
              </li>
            ))}
          </ul>
        </div>
        <div data-reveal className="relative aspect-[4/3] overflow-hidden rounded-[2rem] lg:aspect-[5/6]">
          <Image
            src="/images/photos/office-mint.webp"
            alt="Bright office with large windows"
            fill
            sizes="(min-width: 64rem) 36rem, 100vw"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
