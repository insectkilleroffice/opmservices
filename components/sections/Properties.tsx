import Image from "next/image";
import { ContactLink } from "@/components/ui/ContactLink";
import { Icon, type IconName } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";

type CardProps = {
  title: string;
  text: string;
  icon: IconName;
  button: string;
  className: string;
  buttonClass: string;
};

function TextCard({ title, text, icon, button, className, buttonClass }: CardProps) {
  return (
    <div data-reveal className={`flex flex-col items-start justify-center gap-5 rounded-[2rem] p-7 sm:p-10 ${className}`}>
      <Icon name={icon} className="size-11" />
      <h3 className="font-display text-4xl">{title}</h3>
      <p className="text-lg">{text}</p>
      <ContactLink className={`btn mt-2 w-full sm:w-auto ${buttonClass}`}>
        {button}
        <Icon name="arrow" />
      </ContactLink>
    </div>
  );
}

function Photo({ src, alt, sizes, className }: { src: string; alt: string; sizes: string; className: string }) {
  return (
    <div data-reveal className={`relative min-h-64 overflow-hidden rounded-[2rem] ${className}`}>
      <Image src={src} alt={alt} fill sizes={sizes} className="object-cover" />
    </div>
  );
}

export function Properties() {
  return (
    <section id="property" className="section bg-white">
      <div className="shell">
        <SectionHeading eyebrow="Homes and businesses" title="Pest Control for Every Property" />

        <div className="mt-12 grid gap-4 lg:grid-cols-12">
          <Photo
            src="/images/photos/home-inspection.png"
            alt="Technician inspecting a skirting board with a torch"
            sizes="(min-width: 64rem) 45rem, 100vw"
            className="lg:col-span-7"
          />
          <TextCard
            title="Residential"
            text="Houses, flats, portions and villas. We schedule around your family and explain how to prepare before we arrive."
            icon="home"
            button="Quote for My Home"
            className="bg-mint text-ink lg:col-span-5 lg:min-h-[26rem]"
            buttonClass="btn-teal"
          />

          <TextCard
            title="Commercial"
            text="Offices, restaurants, bakeries, factories, warehouses, schools, hospitals and shops."
            icon="building"
            button="Quote for My Business"
            className="bg-teal text-white lg:col-span-6"
            buttonClass="btn-white"
          />
          <Photo
            src="/images/photos/restaurant-mint.webp"
            alt="Restaurant dining room"
            sizes="(min-width: 64rem) 20rem, 100vw"
            className="lg:col-span-3"
          />
          <Photo
            src="/images/photos/warehouse-mint.webp"
            alt="Warehouse aisle with storage racks"
            sizes="(min-width: 64rem) 20rem, 100vw"
            className="lg:col-span-3"
          />
        </div>
      </div>
    </section>
  );
}
