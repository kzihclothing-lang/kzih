export interface Collection {
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  aspect?: "tall" | "wide" | "square";
  featured?: boolean;
  releaseDate?: string; // ISO date string only when a real drop date is configured
  campaignVideo?: {
    src: string;
    poster: string;
  };
}

