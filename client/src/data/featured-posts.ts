// The articles we put forward to search engines. Every other article still exists at its URL but is marked
// noindex, left out of the sitemap and out of the blog lists, so Google's limited crawling goes to our strongest,
// most on-topic pieces first. To promote an article later, add its slug here and rebuild.
export const FEATURED_POSTS = [
  // Core topics for a software agency
  "how-much-does-custom-business-software-cost",
  "how-to-choose-a-software-development-agency",
  "what-to-include-in-a-software-requirements-document",
  "mvp-development-launch-without-overbuilding",
  "technical-debt-explained-for-business-owners",
  "software-support-agreements-and-slas",
  "how-to-plan-a-legacy-software-migration",
  "user-acceptance-testing-checklist-before-launch",
  "low-code-vs-custom-software-which-is-right-for-you",
  "multi-tenant-saas-architecture-explained",
  // Matches the kinds of systems we build
  "erp-vs-spreadsheets-when-to-switch",
  "why-small-businesses-need-a-crm",
  "fleet-dispatch-software-guide",
  "school-management-system-features",
  "online-booking-system-features-for-service-businesses",
  "offline-first-mobile-apps-for-retail-and-field-teams",
  "how-ai-automation-saves-small-business-time",
  // Web, mobile and e-commerce
  "web-app-vs-mobile-app",
  "progressive-web-apps-vs-native-apps",
  "shopify-vs-custom-ecommerce",
  "website-speed-and-seo-basics",
  "website-accessibility-basics-for-business-owners",
  "local-seo-for-service-businesses",
  "website-maintenance-checklist",
  // Security basics
  "small-business-cybersecurity-checklist",
];
