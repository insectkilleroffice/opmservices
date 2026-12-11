/** Business details and links, kept in one place. */
export const SITE = {
  name: "Onyx Pest Management",
  slogan: "Pests Out. Peace In.",
  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "http://localhost:3000"),
  title: "Pest Control Karachi | Onyx Pest Management",
  description:
    "Termite, cockroach, bed bug & mosquito control for homes and businesses in Karachi. Get your Onyx quote on WhatsApp.",
  phoneDisplay: "0334 1248877",
  phoneHref: "tel:+923341248877",
  whatsapp: "https://wa.me/923341248877",
  email: "onyxpestmanagement@gmail.com",
  facebook: "https://www.facebook.com/opmservices.pk/",
  instagram: "https://www.instagram.com/opm_services.pk",
  messenger: "https://m.me/opmservices.pk",
  cities: ["Karachi"],
  address: {
    street: "Plot no 587, Block B, North Nazimabad Town",
    city: "Karachi",
    country: "Pakistan",
  },
  geo: { latitude: 24.923021, longitude: 67.037989 },
} as const;

export const FULL_ADDRESS = `${SITE.address.street}, ${SITE.address.city}, ${SITE.address.country}`;

export const NAV = [
  { label: "Services", href: "#services" },
  { label: "Areas", href: "#areas" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#quote" },
] as const;
