export type Product = {
  id: string;
  name: string;
  flavor: string;
  strength: string;
  nicotineMg: number;
  pouches: number;
  format: "Slim" | "XL" | "Mega Can";
  category: "Cold Dry" | "Edition" | "Mega Can";
  description: string;
  image: string;
  sku: string;
};

export const products: Product[] = [
  {
    id: "cold-dry-easy",
    name: "GREATEST Cold Dry Easy",
    flavor: "Cold Dry Mint",
    strength: "Easy",
    nicotineMg: 4,
    pouches: 20,
    format: "Slim",
    category: "Cold Dry",
    description:
      "A light, dry mint entry point. Ideal for new adult users or all-day sessions that need a softer kick.",
    image: "/products/cold-dry-easy.png",
    sku: "GP-CD-EASY-4",
  },
  {
    id: "cold-dry-strong",
    name: "GREATEST Cold Dry Strong",
    flavor: "Cold Dry Mint",
    strength: "Strong",
    nicotineMg: 8,
    pouches: 20,
    format: "Slim",
    category: "Cold Dry",
    description:
      "Everyday cold mint with a clean, dry finish. The balanced workhorse of the GREATEST range.",
    image: "/products/cold-dry-strong.png",
    sku: "GP-CD-STRONG-8",
  },
  {
    id: "cold-dry-intense",
    name: "GREATEST Cold Dry Intense",
    flavor: "Cold Dry Mint",
    strength: "Intense",
    nicotineMg: 11.6,
    pouches: 20,
    format: "Slim",
    category: "Cold Dry",
    description:
      "The signature GREATEST can. Dry mint intensity with minimal drip and a long-lasting Nordic chill.",
    image: "/products/cold-dry-intense.png",
    sku: "GP-CD-INTENSE-11.6",
  },
  {
    id: "cold-dry-xl",
    name: "GREATEST Cold Dry XL",
    flavor: "Cold Dry Mint",
    strength: "Intense XL",
    nicotineMg: 13.28,
    pouches: 20,
    format: "XL",
    category: "Cold Dry",
    description:
      "Larger pouch, fuller presence. Same Cold Dry profile with more body for experienced adult users.",
    image: "/products/cold-dry-xl.png",
    sku: "GP-CD-XL-13.28",
  },
  {
    id: "arctic",
    name: "GREATEST Arctic Edition",
    flavor: "Arctic Menthol",
    strength: "Strong",
    nicotineMg: 9.96,
    pouches: 20,
    format: "Slim",
    category: "Edition",
    description:
      "Icy menthol layered over the Cold Dry base. Sharp, cooling, and built for freshness-first retailers.",
    image: "/products/arctic.png",
    sku: "GP-ARCTIC-9.96",
  },
  {
    id: "lemonade",
    name: "GREATEST Lemonade Edition",
    flavor: "Rage Lemonade",
    strength: "Strong",
    nicotineMg: 9.96,
    pouches: 20,
    format: "Slim",
    category: "Edition",
    description:
      "Bright lemonade over a cool mint base. Lightly sweet, highly distinctive, strong shelf appeal.",
    image: "/products/lemonade.png",
    sku: "GP-LEMONADE-9.96",
  },
  {
    id: "smooth-mango",
    name: "GREATEST Smooth Mango",
    flavor: "Smooth Mango",
    strength: "Intense",
    nicotineMg: 11.6,
    pouches: 20,
    format: "Slim",
    category: "Edition",
    description:
      "Ripe mango with a smooth finish. A fruit-forward SKU that complements the mint core range.",
    image: "/products/smooth-mango.png",
    sku: "GP-MANGO-11.6",
  },
  {
    id: "mega-intense",
    name: "GREATEST Mega Can Intense",
    flavor: "Cold Dry Mint",
    strength: "Intense",
    nicotineMg: 11.6,
    pouches: 200,
    format: "Mega Can",
    category: "Mega Can",
    description:
      "Bulk format for high-velocity accounts. 200 pouches of signature Cold Dry Intense in one can.",
    image: "/products/mega-intense.png",
    sku: "GP-MEGA-INTENSE-11.6",
  },
  {
    id: "mega-strong",
    name: "GREATEST Mega Can Strong",
    flavor: "Cold Dry Mint",
    strength: "Strong",
    nicotineMg: 8,
    pouches: 200,
    format: "Mega Can",
    category: "Mega Can",
    description:
      "Volume pack for everyday Cold Dry Strong. Built for wholesale, convenience, and high-turn retail.",
    image: "/products/mega-strong.png",
    sku: "GP-MEGA-STRONG-8",
  },
];
