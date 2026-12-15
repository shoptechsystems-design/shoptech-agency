// The real person (or people) behind the articles. Search engines and readers trust named authors with a real
// background far more than an anonymous "ShopTech Systems" byline.
//
// Fill this in with true details and rebuild; until then no byline is shown. Do not invent credentials.
export type Author = {
  name: string;
  role: string;
  /** 2-3 sentences: what this person actually does and has built. */
  bio: string;
  /** Public profile page (LinkedIn, personal site...). */
  url?: string;
};

export const AUTHOR: Author | null = null;
// Example (replace with the truth):
// export const AUTHOR: Author = {
//   name: "Your Name",
//   role: "Founder & Lead Developer, ShopTech Systems",
//   bio: "Your Name builds web platforms and mobile apps for small businesses ...",
//   url: "https://www.linkedin.com/in/your-profile",
// };
