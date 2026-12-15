// The real person (or people) behind the articles. Search engines and readers trust named authors with a real
// background far more than an anonymous "ShopTech Systems" byline.
//
// Keep this accurate: it appears on every article. Set `AUTHOR` back to null to hide the byline.
export type Author = {
  name: string;
  role: string;
  /** 2-3 sentences: what this person actually does and has built. */
  bio: string;
  /** Public profile page (LinkedIn, personal site...). */
  url?: string;
};

export const AUTHOR: Author = {
  name: "Hamza Waseem",
  role: "Senior Developer, ShopTech Systems",
  bio: "Hamza is a full stack developer based in Lahore, Pakistan, with more than five years of experience building web applications and APIs with React, Angular and Node.js. His work includes multi-tenant platforms, real-time apps and cloud deployments, and he writes here about the practical side of building and running business software.",
  url: "https://hamzawaseemfullstackdev.netlify.app/",
};
