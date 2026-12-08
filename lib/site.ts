export const site = {
  name: "Elementum Global",
  legalName: "Elementum Global LLC",
  url: "https://elementumglobal.com",
  email: "agent@elementumglobal.com",
  description:
    "Elementum Global is a U.S.-registered commodity sourcing and trade company connecting producers with international buyers of cacao, vanilla, coffee, pepper and more.",
};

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
  { value: "cacao", label: "Cacao" },
  { value: "vanilla", label: "Vanilla" },
  { value: "coffee", label: "Coffee" },
  { value: "pepper", label: "Pepper" },
  { value: "metals-minerals", label: "Metals & minerals" },
  { value: "other-agri", label: "Other agricultural products" },
] as const;

export const roleOptions = [
  "Importer / trader",
  "Processor / grinder",
  "Chocolate or food manufacturer",
  "Trade or logistics partner",
  "Investor",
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
