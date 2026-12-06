import { Collection } from "@/types/collection";

export const collections: Collection[] = [
  {
    slug: "the-new-drop",
    title: "THE NEW DROP",
    subtitle: "A different perspective on everyday uniform.",
    description:
      "Seasonal capsule featuring oversized silhouettes, distressed surfaces, and monochrome statement pieces. Sample seasonal drop presentation.",
    image: "/images/collection-new-drop.png",
    aspect: "wide",
    featured: true,
  },
  {
    slug: "graphic-tees",
    title: "GRAPHIC TEES",
    subtitle: "Statement typography & gothic iconography.",
    description:
      "Boxy, dropped-shoulder silhouettes crafted for presence. Sample collection.",
    image: "/images/collection-graphic-tees.png",
    aspect: "tall",
    featured: true,
  },
  {
    slug: "hoodies",
    title: "HOODIES",
    subtitle: "Heavyweight volume. Architectural drape.",
    description:
      "Structured fleece silhouettes engineered for an oversized, rebellious stance. Sample collection.",
    image: "/images/collection-hoodies.png",
    aspect: "square",
    featured: true,
  },
  {
    slug: "denim",
    title: "DENIM",
    subtitle: "Raw washes. Distressed character.",
    description:
      "Wide-leg and relaxed denim cuts in obsidian and charcoal washes. Sample collection.",
    image: "/images/collection-denim.png",
    aspect: "tall",
    featured: true,
  },
  {
    slug: "outerwear",
    title: "OUTERWEAR",
    subtitle: "Built for stark silhouettes.",
    description:
      "Structured jackets and technical shells in dark neutral palettes. Sample collection.",
    image: "/images/collection-outerwear.png",
    aspect: "wide",
    featured: true,
  },
  {
    slug: "accessories",
    title: "ACCESSORIES",
    subtitle: "Antique silver & dark leather accents.",
    description:
      "Finishing hardware and everyday carry pieces with gothic restraint. Sample collection.",
    image: "/images/collection-accessories.png",
    aspect: "square",
    featured: true,
  },
];

export function getCollectionBySlug(slug: string): Collection | undefined {
  return collections.find((c) => c.slug === slug);
}

