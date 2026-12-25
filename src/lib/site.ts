export const siteConfig = {
  name: "Prestige Cleans DXB",
  shortName: "Prestige Cleans",
  tagline: "Your virtual butler for cleaning in Dubai",
  description:
    "Your space now comes with a butler. Send a photo of what needs attention, get the after, and only let us leave once you're happy. Apartments, villas and offices in Dubai. 10% off your first visit.",
  locale: "en_AE",
  phoneDisplay: "+971 58 569 0693",
  phoneE164: "+971585690693",
  whatsappNumber: "971585690693",
  areaServed: "Dubai",
  offer: "10% off for first time customers",
} as const;

export function getSiteUrl() {
  return process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
}

export function whatsappLink(message: string) {
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const whatsappMessages = {
  book: "Hi Prestige Cleans, I'd like to book a clean.",
  bookFirstVisit:
    "Hi Prestige Cleans, I'd like to book a clean with 10% off my first visit.",
  butler:
    "Hi Prestige Cleans, I'd like to book with my virtual butler and get 10% off my first visit.",
  firstTime:
    "Hi Prestige Cleans, I'm a first time customer and I'd like to book with 10% off.",
  officeQuote: "Hi Prestige Cleans, I'd like a quote for an office clean.",
  office: "Hi Prestige Cleans, I need an office clean.",
  apartment: "Hi Prestige Cleans, I'd like to book an apartment clean.",
  villa: "Hi Prestige Cleans, I'd like to book a villa or townhouse clean.",
} as const;
