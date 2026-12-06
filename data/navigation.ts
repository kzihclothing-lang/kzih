export interface NavItem {
  label: string;
  href: string;
  children?: { label: string; href: string }[];
}

export const announcementConfig = {
  enabled: false,
  text: "KHIZ — THE NEW SEASON IS HERE",
  href: "/collections/the-new-drop",
};

export const leftNavItems: NavItem[] = [
  {
    label: "SHOP",
    href: "/shop",
    children: [
      { label: "All Pieces", href: "/shop" },
      { label: "Oversized T-Shirts", href: "/shop?category=oversized-t-shirts" },
      { label: "Graphic T-Shirts", href: "/shop?category=graphic-t-shirts" },
      { label: "Hoodies", href: "/shop?category=hoodies" },
      { label: "Sweatshirts", href: "/shop?category=sweatshirts" },
      { label: "Cargo Pants", href: "/shop?category=cargo-pants" },
      { label: "Denim / Jeans", href: "/shop?category=denim-jeans" },
      { label: "Jackets", href: "/shop?category=jackets" },
      { label: "Accessories", href: "/shop?category=accessories" },
    ],
  },
  {
    label: "COLLECTIONS",
    href: "/collections/the-new-drop",
    children: [
      { label: "The New Drop", href: "/collections/the-new-drop" },
      { label: "Graphic Tees", href: "/collections/graphic-tees" },
      { label: "Hoodies", href: "/collections/hoodies" },
      { label: "Denim", href: "/collections/denim" },
      { label: "Outerwear", href: "/collections/outerwear" },
      { label: "Accessories", href: "/collections/accessories" },
    ],
  },
  {
    label: "NEW ARRIVALS",
    href: "/shop?sort=newest",
  },
];

export const footerLinks = {
  shop: [
    { label: "All Products", href: "/shop" },
    { label: "Oversized T-Shirts", href: "/shop?category=oversized-t-shirts" },
    { label: "Graphic T-Shirts", href: "/shop?category=graphic-t-shirts" },
    { label: "Hoodies", href: "/shop?category=hoodies" },
    { label: "Outerwear", href: "/shop?category=jackets" },
    { label: "Accessories", href: "/shop?category=accessories" },
  ],
  collections: [
    { label: "The New Drop", href: "/collections/the-new-drop" },
    { label: "Graphic Tees", href: "/collections/graphic-tees" },
    { label: "Hoodies", href: "/collections/hoodies" },
    { label: "Denim", href: "/collections/denim" },
    { label: "Outerwear", href: "/collections/outerwear" },
  ],
  house: [
    { label: "About KHIZ", href: "/about" },
    { label: "Contact", href: "/contact" },
    { label: "Shipping & Returns", href: "/contact#shipping" },
    { label: "Size Guide", href: "/shop#size-guide" },
    { label: "Privacy Policy", href: "/contact#privacy" },
    { label: "Terms & Conditions", href: "/contact#terms" },
  ],
};

