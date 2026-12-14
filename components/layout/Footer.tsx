import { cacheLife } from "next/cache";
import Image from "next/image";
import { Icon } from "@/components/ui/Icon";
import { FULL_ADDRESS, SITE } from "@/lib/site";
import { FooterAsk } from "./FooterAsk";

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
  const heading = "text-base font-bold text-white";
  const link = "py-1.5 text-sm text-white/65 underline-offset-4 hover:text-white hover:underline";
  const contact = `${link} flex items-start gap-3 [overflow-wrap:anywhere]`;

  return (
    <footer className="bg-ink pt-16 pb-28 text-white sm:pb-10">
      <div className="shell grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.5fr_0.8fr_0.9fr_1.4fr] lg:gap-8">
        <div>
          <Image
            src="/images/brand/logo-light.png"
            alt={SITE.name}
            width={520}
            height={134}
            sizes="180px"
            className="h-12 w-auto"
          />
          <p className="mt-6 font-display text-3xl">{SITE.slogan}</p>
          <p className="mt-3 max-w-xs text-sm text-white/65">
            Pest control for <strong className="text-white">homes and businesses</strong> in Karachi.
          </p>
          <FooterAsk />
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
          <h2 className={heading}>Contact Us</h2>
          <ul className="mt-4 space-y-1">
            <li>
              <a href={SITE.phoneHref} className={contact}>
                <Icon name="phone" className="size-5 shrink-0 text-white" />
                {SITE.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={`mailto:${SITE.email}`} className={contact}>
                <Icon name="mail" className="size-5 shrink-0 text-white" />
                {SITE.email}
              </a>
            </li>
            <li>
              <a href="#location" className={contact}>
                <Icon name="pin" className="size-5 shrink-0 text-white" />
                {FULL_ADDRESS}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="shell mt-12">
        <div className="flex flex-col items-center gap-5 border-t border-white/10 pt-6 lg:grid lg:grid-cols-[1fr_auto_1fr]">
          <p className="text-center text-sm text-white/60 lg:text-left">
            © {year} {SITE.name}. All rights reserved.
          </p>
          <ul className="flex gap-3">
            {SOCIALS.map((social) => (
              <li key={social.label}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="grid size-10 place-items-center rounded-full border border-white/35 text-white/75 transition-colors hover:border-white hover:text-white"
                >
                  <Icon name={social.icon} className="size-5" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
