import Image from "next/image";
import { Icon } from "@/components/ui/Icon";
import { QuoteButton } from "@/components/ui/QuoteButton";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FAQS } from "@/lib/content";

export function Faq() {
  return (
    <section id="faq" className="section">
      <div className="shell grid gap-10 lg:grid-cols-[1fr_1.5fr]">
        <div className="flex flex-col gap-8">
          <SectionHeading eyebrow="FAQ" title="Frequently Asked Questions" />
          <div data-reveal className="flex flex-1 flex-col items-start rounded-[2rem] bg-teal p-7 text-white">
            <h3 className="font-display text-3xl">Still have a question?</h3>
            <p className="mt-2 text-white/85">Chat with us and send your details.</p>
            <QuoteButton className="btn btn-white mt-5">
              <Icon name="chat" />
              Chat with Us
            </QuoteButton>
            <div className="relative mt-4 min-h-32 w-full flex-1">
              <Image src="/images/pests/termite.webp" alt="" fill sizes="20rem" className="object-contain" />
            </div>
          </div>
        </div>
        <div className="space-y-3">
          {FAQS.map((faq) => (
            <details key={faq.q} name="faq" data-reveal className="group rounded-3xl bg-white open:bg-tint">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 text-lg font-bold text-ink [&::-webkit-details-marker]:hidden">
                {faq.q}
                <span
                  aria-hidden="true"
                  className="grid size-9 shrink-0 place-items-center rounded-full bg-teal-dark text-2xl leading-none text-white transition-transform group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="px-5 pb-5">{faq.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
