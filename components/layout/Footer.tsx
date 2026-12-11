import { cacheLife } from "next/cache";
import Image from "next/image";
import { Icon } from "@/components/ui/Icon";
import { QuoteButton } from "@/components/ui/QuoteButton";
import { FULL_ADDRESS, SITE } from "@/lib/site";

const QUICK_LINKS = [
  ["Home", "#home"],
  ["Services", "#services"],
  ["How It Works", "#how-it-works"],
  ["Areas", "#areas"],
  ["Location", "#location"],
  ["FAQ", "#faq"],
  ["Contact", "#quote"],
];

const SERVICE_LINKS = ["Termite", "Cockroach", "Bed Bug", "Mosquito", "Rodent Control", "General Fumigation"];

const SOCIALS = [
  { label: "Facebook", href: SITE.facebook, icon: "facebook" },
  { label: "Instagram", href: SITE.instagram, icon: "instagram" },
  { label: "Messenger", href: SITE.messenger, icon: "messenger" },
] as const;

async function currentYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

export async function Footer() {
  const year = await currentYear();
  const heading = "text-sm font-bold uppercase tracking-[0.18em] text-aqua";
  const link = "py-1.5 text-white/80 underline-offset-4 hover:text-white hover:underline";

  return (
    <footer className="bg-ink pt-16 pb-28 text-white sm:pb-24">
      <div className="shell grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.3fr_0.8fr_0.9fr_1.5fr] lg:gap-8">
        <div>
          <Image
            src="/images/brand/logo-light.png"
            alt={SITE.name}
            width={520}
            height={134}
            sizes="220px"
            className="h-14 w-auto"
          />
          <p className="mt-5 font-display text-2xl">{SITE.slogan}</p>
          <p className="mt-2 text-white/70">Pest control for homes and businesses.</p>
          <p className="mt-6 flex max-w-xs gap-3 text-white/80">
            <Icon name="pin" className="mt-0.5 shrink-0 text-aqua" />
            {FULL_ADDRESS}
          </p>
          <QuoteButton className="btn btn-teal mt-6">
            <Icon name="chat" />
            Chat for a Quote
          </QuoteButton>
        </div>

        <nav aria-label="Quick links">
          <h2 className={heading}>Quick Links</h2>
          <ul className="mt-4">
            {QUICK_LINKS.map(([label, href]) => (
              <li key={href}>
                <a href={href} className={`inline-block ${link}`}>
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className={heading}>Services</h2>
          <ul className="mt-4">
            {SERVICE_LINKS.map((label) => (
              <li key={label}>
                <a href="#services" className={`inline-block ${link}`}>
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className={heading}>Contact</h2>
          <ul className="mt-4 space-y-1">
            <li>
              <a href={SITE.phoneHref} className={`${link} flex items-center gap-3`}>
                <Icon name="phone" className="shrink-0 text-aqua" />
                {SITE.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={`mailto:${SITE.email}`} className={`${link} flex items-center gap-3 [overflow-wrap:anywhere]`}>
                <Icon name="mail" className="shrink-0 text-aqua" />
                {SITE.email}
              </a>
            </li>
            <li className="flex items-center gap-3 py-1.5 text-white/80">
              <Icon name="pin" className="shrink-0 text-aqua" />
              {SITE.cities.join(" · ")}
            </li>
          </ul>
          <ul className="mt-5 flex gap-3">
            {SOCIALS.map((social) => (
              <li key={social.label}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="grid size-12 place-items-center rounded-full bg-night hover:bg-teal-dark"
                >
                  <Icon name={social.icon} />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="shell mt-14">
        <p className="border-t border-white/15 pt-6 text-sm text-white/65">
          © {year} {SITE.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
