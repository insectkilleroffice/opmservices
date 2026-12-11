import { Icon } from "@/components/ui/Icon";
import { ContactLink } from "@/components/ui/ContactLink";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FULL_ADDRESS, SITE } from "@/lib/site";

const COORDINATES = `${SITE.geo.latitude},${SITE.geo.longitude}`;

export function Location() {
  return (
    <section id="location" className="section bg-white">
      <div className="shell">
        <SectionHeading eyebrow="Visit us" title="Our Location" />
        <div className="mt-12 grid gap-4 lg:grid-cols-[1fr_1.6fr]">
          <div data-reveal className="flex flex-col items-start justify-center gap-5 rounded-[2rem] bg-ink p-7 text-white sm:p-10">
            <span className="grid size-14 place-items-center rounded-full bg-teal-dark">
              <Icon name="pin" className="size-7" />
            </span>
            <h3 className="font-display text-3xl">{SITE.name}</h3>
            <address className="text-lg not-italic text-white/85">{FULL_ADDRESS}</address>
            <div className="mt-2 flex w-full flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a
                className="btn btn-white"
                href={`https://www.google.com/maps/dir/?api=1&destination=${COORDINATES}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                Get Directions
                <Icon name="arrow" />
              </a>
              <ContactLink>Contact Us</ContactLink>
            </div>
          </div>
          <div data-reveal className="min-h-96 overflow-hidden rounded-[2rem] bg-tint">
            <iframe
              title={`Map showing ${SITE.name}`}
              src={`https://www.google.com/maps?q=${COORDINATES}&z=15&output=embed`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="size-full min-h-96 border-0"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
