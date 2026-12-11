import Image from "next/image";
import { ContactLink } from "@/components/ui/ContactLink";
import { Icon } from "@/components/ui/Icon";
import { QuoteButton } from "@/components/ui/QuoteButton";

const TAGS = [
  { label: "Termites", issue: "Termite" },
  { label: "Cockroaches", issue: "Cockroach" },
  { label: "Bed bugs", issue: "Bed bug" },
];

/** Picture card that sits in a cut-out corner and goes to the contact cards. */
function Tile({ image, label }: { image: string; label: string }) {
  return (
    <ContactLink className="group relative block h-36 w-44 overflow-hidden rounded-3xl bg-ink">
      <Image src={image} alt="" fill sizes="11rem" className="object-cover transition-transform group-hover:scale-105" />
      <span className="absolute inset-x-2 bottom-2 rounded-full bg-ink/85 py-2 text-center text-xs font-bold text-white">
        {label}
      </span>
    </ContactLink>
  );
}

export function Hero() {
  return (
    <section id="home" className="px-2 pt-2 sm:px-4">
      {/* On wide screens the height leaves room below for the floating chat button. */}
      <div className="relative mx-auto flex max-w-[90rem] flex-col overflow-hidden rounded-[2rem] rounded-tr-none bg-ink text-white lg:min-h-[max(37rem,calc(100svh-10.25rem))] lg:justify-end lg:rounded-tl-none lg:rounded-br-none">
        <div className="relative mt-10 h-[34svh] min-h-56 w-full sm:h-auto lg:mt-0 sm:aspect-[16/9] lg:absolute lg:inset-0 lg:aspect-auto">
          <Image
            src="/images/photos/hero-technician.png"
            alt="Technician fogging a walkway with a fumigation machine"
            fill
            sizes="(min-width: 90rem) 90rem, 100vw"
            loading="eager"
            fetchPriority="high"
            className="object-cover object-[70%_center]"
          />
          {/* Flat shading that keeps the text readable over the photo. */}
          <div className="absolute inset-0 bg-linear-to-t from-ink to-transparent to-40% lg:to-60%" />
          <div className="absolute inset-x-0 top-0 h-12 bg-linear-to-b from-ink to-transparent lg:hidden" />
          <div className="absolute inset-0 hidden bg-linear-to-r from-ink via-ink/80 via-40% to-transparent to-70% lg:block" />
        </div>

        <div className="notch notch-tr flex gap-1.5 sm:gap-2">
          {TAGS.map((tag) => (
            <QuoteButton
              key={tag.label}
              prefill={{ issue: tag.issue }}
              className="rounded-full bg-ink px-3 py-2 max-[22rem]:last:hidden text-xs font-bold text-white hover:bg-teal-dark sm:px-5 sm:py-2.5 sm:text-sm"
            >
              {tag.label}
            </QuoteButton>
          ))}
        </div>

        <div className="notch notch-tl hidden lg:block">
          <Tile image="/images/photos/home-inspection.png" label="Quote for My Home" />
        </div>
        {/* The step beside the first tile. */}
        <div className="notch notch-tl left-[11.625rem]! hidden lg:block">
          <ContactLink className="block rounded-full bg-ink px-5 py-2.5 text-sm font-bold uppercase tracking-wide text-white hover:bg-teal-dark">
            + Contact Us
          </ContactLink>
        </div>

        {/* Pointer label beside the technician. */}
        <div className="absolute top-[42%] right-[40%] hidden items-center xl:flex">
          <p className="max-w-60 pr-3 text-right text-sm leading-snug">
            <span className="block font-bold">Homes and businesses</span>
            <span className="text-white/80">Site inspection available. Clear price before work starts.</span>
          </p>
          <span className="h-px w-14 bg-white/70" />
          <span className="size-3 rounded-full border-2 border-white" />
        </div>

        <div data-keep-clear className="notch notch-br hidden lg:block">
          <Tile image="/images/photos/restaurant-mint.webp" label="Quote for My Business" />
        </div>

        <div className="relative px-6 pb-8 sm:px-10 sm:pb-10 lg:px-12 lg:pt-40 lg:pb-6">
          <p className="max-w-xs text-base text-white/85 max-lg:hidden [@media(max-height:52rem)]:text-sm">
            Termites, cockroaches, bed bugs, mosquitoes or rats? Onyx Pest Management treats homes and businesses with a
            plan matched to your pest and property. Chat with us and get a quote.
          </p>
          <h1 className="text-sm font-bold uppercase tracking-[0.14em] text-aqua lg:mt-5">
            Pest Control Services in Karachi
          </h1>
          <p className="mt-3 font-display text-[clamp(3.25rem,13vw,5.5rem)] leading-[0.95] lg:text-[clamp(3.5rem,min(7.5vw,11.5svh),7rem)]">
            Pests Out. <br />
            Peace In.
          </p>
          <p className="mt-4 max-w-xl text-lg text-white/85 lg:hidden">
            Termites, cockroaches, bed bugs, mosquitoes or rats? Onyx Pest Management treats homes and businesses with a
            plan matched to your pest and property. Chat with us and get a quote.
          </p>
          <QuoteButton className="btn btn-teal mt-6 min-h-14 w-full px-9 text-lg sm:w-auto lg:mt-5">
            Start Live Chat
            <Icon name="arrow" />
          </QuoteButton>
          <ul className="mt-6 flex flex-col gap-2 text-sm text-white/80 sm:flex-row sm:flex-wrap sm:gap-x-5 lg:mt-3 xl:hidden">
            {["Homes and businesses", "Site inspection available", "Clear price before work starts"].map((item) => (
              <li key={item} className="flex items-center gap-1.5">
                <Icon name="check" className="size-4 text-aqua" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
