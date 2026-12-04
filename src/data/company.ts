export const company = {
  brand: "mundopouch.eu",
  legalName: "Mundo Food & Pouch Export Oy",
  legalNameLines: ["Mundo Food & Pouch", "Export Oy"] as const,
  businessId: "2781468-8",
  vat: "FI27814688",
  phone: "+358403738332",
  phoneDisplay: "+358 40 373 8332",
  phoneTel: "+358403738332",
  whatsapp: "https://wa.me/358403738332",
  email: "info@mundopouch.eu",
  address: {
    careOf: "c/o Asko Jaako",
    street: "Tammiaistentie 1 A 655",
    postalCode: "32450",
    city: "TAMMIANEN",
    country: "Finland",
  },
  siteUrl: "https://mundopouch.eu",
} as const;

export const addressLines = [
  company.address.careOf,
  company.address.street,
  `${company.address.postalCode} ${company.address.city}`,
  company.address.country,
];
