export const site = {
  name: "Elementum Global",
  legalName: "Elementum Global LLC",
  url: "https://elementumglobal.com",
  email: "agent@elementumglobal.com",
  registeredOffice: "108 West 13th Street, Wilmington, Delaware 19801, United States",
  description:
    "Elementum Global LLC connects international buyers with Cameroon cacao sourced at origin through our Douala exporter partner. Coffee, vanilla, pepper and metals are on request, not current supply.",
};

export const legal = {
  entity: "Elementum Global LLC is a limited liability company registered in Delaware, United States.",
  office: `Registered office: ${site.registeredOffice}`,
};

export const bookCallHref = `mailto:${site.email}?subject=${encodeURIComponent("Book a call")}`;

export const founders = [
  {
    name: "Joshua Hohl",
    role: "Co-founder",
    initials: "JH",
    linkedIn: "https://www.linkedin.com/in/joshua--ho",
    bio: "Joshua leads buyer relationships and commercial outreach for Elementum Global. He started out running a concierge service in Barcelona, later built a wholesale distribution business supplying retail stores, and now works in commodity trade, using his network to bring buyers and supply together.",
  },
  {
    name: "Brendan Ollivier",
    role: "Co-founder",
    initials: "BO",
    linkedIn: null,
    bio: "Brendan works in global commodity trading, building on his family’s long-standing work trading commodities out of Africa. Elementum continues those relationships today.",
  },
] as const;

export const productOptions = [
  { value: "cacao", label: "Cacao — Cameroon (active)" },
  { value: "coffee", label: "Coffee (on request)" },
  { value: "vanilla", label: "Vanilla (on request)" },
  { value: "pepper", label: "Pepper (on request)" },
  { value: "metals-minerals", label: "Metals & minerals (on request)" },
  { value: "other-agri", label: "Other agricultural products (on request)" },
] as const;

export const roleOptions = [
  "Importer / trader",
  "Processor / grinder",
  "Chocolate or food manufacturer",
  "Trade or logistics partner",
  "Producer / supplier",
  "Other",
] as const;

export const volumeOptions = [
  "Samples / trial lot",
  "1–2 containers",
  "3–10 containers",
  "More than 10 containers",
  "Ongoing / recurring supply",
  "Not sure yet",
] as const;

export type ProductValue = (typeof productOptions)[number]["value"];
