export const site = {
  name: "Elementum Global",
  legalName: "Elementum Global LLC",
  url: "https://elementumglobal.com",
  email: "agent@elementumglobal.com",
  linkedIn: "https://www.linkedin.com/company/elementumglobal",
  description:
    "Elementum Global is a U.S.-registered commodity sourcing and trade company connecting producers with international buyers of cacao, vanilla, coffee, pepper and more.",
};

export const founders = [
  {
    name: "Joshua Hohl",
    role: "Co-founder",
    initials: "JH",
    linkedIn: "https://www.linkedin.com/in/joshua--ho",
    bio: "Joshua co-founded Elementum Global and leads buyer relationships and commercial outreach. He connects international buyers with reliable supply.",
  },
  {
    name: "Brendan Ollivier",
    role: "Co-founder",
    initials: "BO",
    linkedIn: "https://www.linkedin.com/in/brendan-ollivier-6b07822a1/",
    bio: "Brendan co-founded Elementum Global and works across global commodity trading. He brings long-standing trade relationships in Africa and focuses on sourcing and keeping supply partnerships strong.",
  },
] as const;

export const productOptions = [
  { value: "cacao", label: "Cacao" },
  { value: "vanilla", label: "Vanilla" },
  { value: "coffee", label: "Coffee" },
  { value: "pepper", label: "Pepper" },
  { value: "prunus-africana", label: "Prunus africana" },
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
