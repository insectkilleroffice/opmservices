import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { AREAS } from "@/lib/content";

export function Areas() {
  return (
    <section id="areas" className="section bg-tint">
      <div className="shell">
        <SectionHeading eyebrow="Where we work" title="Areas We Serve in Karachi" />
        <ul className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3">
          {AREAS.map((area) => (
            <li key={area}>
              <div data-reveal className="flex h-full items-center gap-3 rounded-3xl bg-white p-4 font-bold text-ink sm:p-5">
                <Icon name="pin" className="size-6 shrink-0 text-teal" />
                {area}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
