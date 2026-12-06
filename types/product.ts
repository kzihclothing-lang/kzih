export type ProductCategory =
  | "oversized-t-shirts"
  | "graphic-t-shirts"
  | "hoodies"
  | "sweatshirts"
  | "cargo-pants"
  | "denim-jeans"
  | "jackets"
  | "accessories";

export type ProductSize = "XS" | "S" | "M" | "L" | "XL" | "XXL" | "OS";

export interface ProductColor {
  name: string;
  hex: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  isSample?: boolean;
  price: number;
  currency: "INR";
  category: ProductCategory;
  categoryLabel: string;
  collectionSlug: string;
  description: string;
  details: string[];
  care: string[];
  images: string[];
  hoverImage: string;
  sizes: ProductSize[];
  colors: ProductColor[];
  badge?: "NEW" | "BESTSELLER" | "LIMITED";
  inStock: boolean;
  featured?: boolean;
  bestseller?: boolean;
  newArrival?: boolean;
  createdAt: string;
}

