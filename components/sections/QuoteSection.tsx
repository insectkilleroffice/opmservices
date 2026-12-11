import { Icon, type IconName } from "@/components/ui/Icon";
import { QuoteButton } from "@/components/ui/QuoteButton";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SITE } from "@/lib/site";

const CONTACTS: { icon: IconName; title: string; detail: string; action: string; href: string; external?: boolean }[] = [
  { icon: "phone", title: "Call us", detail: SITE.phoneDisplay, action: "Call Now", href: SITE.phoneHref },
  { icon: "chat", title: "WhatsApp", detail: SITE.phoneDisplay, action: "Message Us", href: SITE.whatsapp, external: true },
  { icon: "mail", title: "Email", detail: SITE.email, action: "Send Email", href: `mailto:${SITE.email}` },
];

export function QuoteSection() {
  return (
    <section id="quote" className="section pb-0 lg:pb-0">
      <div className="shell">
        <SectionHeading eyebrow="Contact us" title="Get Your Quote" text="Call, message or email us about your pest problem." center />

        <ul className="mt-10 grid gap-4 md:grid-cols-3">
          {CONTACTS.map((contact) => (
            <li key={contact.title}>
              <div data-reveal className="flex h-full flex-col items-center rounded-[2rem] bg-white p-7 text-center shadow-sm">
                <span className="grid size-16 place-items-center rounded-full bg-mint text-teal-dark">
                  <Icon name={contact.icon} className="size-8" />
                </span>
                <h3 className="mt-4 font-display text-2xl text-ink">{contact.title}</h3>
                <p className="mt-1 max-w-full text-muted [overflow-wrap:anywhere]">{contact.detail}</p>
                <a
                  href={contact.href}
                  className="btn btn-teal mt-5 w-full"
                  {...(contact.external && { target: "_blank", rel: "noopener noreferrer" })}
                >
                  {contact.action}
                </a>
              </div>
            </li>
          ))}
        </ul>

        <p className="mt-6 flex flex-col items-center justify-center gap-3 text-center sm:flex-row">
          Prefer to chat here?
          <QuoteButton className="btn btn-outline">
            <Icon name="chat" />
            Start Live Chat
          </QuoteButton>
        </p>
      </div>
    </section>
  );
}
