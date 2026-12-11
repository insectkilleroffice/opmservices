import type { IconName } from "@/components/ui/Icon";

export type Service = {
  title: string;
  text: string;
  icon: IconName;
  image: { src: string; alt: string; cover?: boolean; blend?: boolean };
};

export const SERVICES: Service[] = [
  {
    title: "Termite Control (Deemak)",
    text: "Protect doors, cupboards and foundations with drilling, injection and soil treatment, before or after construction.",
    icon: "termite",
    image: { src: "/images/pests/termite.webp", alt: "Worker termite" },
  },
  {
    title: "Cockroach Control",
    text: "Gel bait and targeted spray for kitchens, drains and cabinets, where cockroaches hide and breed.",
    icon: "bug",
    image: { src: "/images/pests/cockroach.webp", alt: "German cockroach" },
  },
  {
    title: "Bed Bug Treatment (Khatmal)",
    text: "Focused treatment of mattresses, bed frames, sofas and cracks, with follow-up when needed.",
    icon: "bed",
    image: { src: "/images/pests/bed-bug.webp", alt: "Bed bug" },
  },
  {
    title: "Mosquito and Dengue Control",
    text: "Spraying and fogging for homes, lawns, offices and societies, plus advice on removing breeding water.",
    icon: "mosquito",
    image: { src: "/images/photos/mosquito.webp", alt: "Close-up of a mosquito", cover: true },
  },
  {
    title: "Rodent Control",
    text: "Bait stations, traps and entry-point checks for houses, shops and warehouses.",
    icon: "rat",
    image: { src: "/images/pests/rat.webp", alt: "Brown rat" },
  },
  {
    title: "General Fumigation",
    text: "One visit covering common crawling and flying insects across your property.",
    icon: "spray",
    image: {
      src: "/images/photos/different-types-of-pest.jpg",
      alt: "Common pests including mosquito, fly, cockroach, termites and ant",
      blend: true,
    },
  },
  {
    title: "Ant, Fly and Lizard Control",
    text: "Treatment and prevention advice for everyday household pests.",
    icon: "ant",
    image: { src: "/images/pests/ant.webp", alt: "Carpenter ant" },
  },
];

export const STEPS: { title: string; text: string; icon: IconName }[] = [
  { title: "Message us", text: "Share your name, address and pest problem.", icon: "chat" },
  { title: "Inspection and quote", text: "We confirm details or visit, then give you the price.", icon: "search" },
  { title: "Treatment", text: "Our team carries out the agreed work and explains safety steps.", icon: "spray" },
  { title: "Follow-up", text: "We check on results and advise on the next step.", icon: "check" },
];

export const REASONS: { title: string; text: string; icon: IconName }[] = [
  { title: "Treatment matched to the pest", text: "Termites and cockroaches need different methods.", icon: "target" },
  { title: "Clear quotes", text: "You know the scope and price before we start.", icon: "tag" },
  { title: "Safety guidance", text: "We tell you when to cover food, move pets and re-enter.", icon: "shield" },
  { title: "Based in Karachi", text: "One team to contact for homes and businesses across Karachi.", icon: "pin" },
];

export const AREAS = [
  "DHA", "Clifton", "Gulshan-e-Iqbal", "Gulistan-e-Johar", "PECHS",
  "North Nazimabad", "Bahria Town", "Malir", "Korangi",
];

export const VISIT_TIPS: { text: string; icon: IconName }[] = [
  { text: "Cover or remove food, utensils and toys.", icon: "box" },
  { text: "Tell us about children, pregnancy, elderly people, asthma, pets or fish tanks.", icon: "users" },
  { text: "Stay out of treated rooms for the time our team gives you.", icon: "clock" },
  { text: "Ventilate before using the space again.", icon: "wind" },
];

export const FAQS = [
  {
    q: "How much does pest control cost?",
    a: "It depends on the pest, property size and treatment method. Chat with us and send your details for a quote.",
  },
  {
    q: "Is the treatment safe for children and pets?",
    a: "Safety depends on the product and following instructions. Tell us who lives there, and keep children and pets away until the stated re-entry time.",
  },
  {
    q: "Do I need to leave the house?",
    a: "Some treatments need only the treated room to be empty; others need you to leave for several hours. We confirm this before booking.",
  },
  { q: "How long does a visit take?", a: "It varies with property size and treatment. We give an estimate with your quote." },
  { q: "Will one treatment be enough?", a: "Some pests, such as bed bugs and cockroaches, can need a follow-up visit." },
  { q: "Do you serve businesses?", a: "Yes. We treat offices, restaurants, warehouses and other commercial sites." },
];
