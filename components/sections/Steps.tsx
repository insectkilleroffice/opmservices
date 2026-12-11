import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { STEPS } from "@/lib/content";

export function Steps() {
  return (
    <section id="how-it-works" className="section bg-mint">
      <div className="shell">
        <SectionHeading eyebrow="How it works" title="Four Simple Steps" center />
        <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step, i) => (
            <li key={step.title}>
              <div data-reveal className="h-full rounded-[2rem] bg-white p-7">
                <div className="flex items-center justify-between">
                  <span className="grid size-14 place-items-center rounded-2xl bg-brand text-white">
                    <Icon name={step.icon} className="size-7" />
                  </span>
                  <span aria-hidden="true" className="font-display text-6xl text-brand/25">
                    {i + 1}
                  </span>
                </div>
                <h3 className="mt-6 font-display text-2xl text-ink">{step.title}</h3>
                <p className="mt-2">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
