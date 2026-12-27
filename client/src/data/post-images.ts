// Cover photos come from Unsplash (free licence). scripts/fetch-blog-images.py downloads each one once and writes
// optimised, self-hosted copies to public/blog/<slug>-{400,800,1280}.webp (+ -og.jpg for social sharing), so pages
// never wait on a third-party image server.
const IMAGES: Record<string, { id: string; alt: string }> = {
  "websockets-vs-server-sent-events-vs-polling": { id: "1520869562399-e772f042f422", alt: "Network cables plugged into a rack-mounted switch" },
  "build-vs-buy-software-decision-framework": { id: "1600880292089-90a7e086ee0c", alt: "Hands joined together in a gesture of partnership" },
  "admin-dashboard-features-and-best-practices": { id: "1542744094-3a31f272c490", alt: "Developer working across two monitors showing a dashboard interface" },
  "backup-and-disaster-recovery-plan-for-business-apps": { id: "1597852074816-d933c7d2b988", alt: "Opened hard drive showing its platter and read head" },
  "arabic-rtl-bilingual-website-design-guide": { id: "1509395176047-4a66953fd231", alt: "Smartphone showing a clean web page design held beside a drink" },
  "spf-dkim-dmarc-email-authentication-explained": { id: "1596526131083-e8c633c948d2", alt: "Mail app icon with an unread notification badge" },
  "how-to-choose-an-ai-chatbot-for-your-website": { id: "1591696331111-ef9586a5b17a", alt: "Typewriter page reading Artificial Intelligence" },
  "vector-databases-explained-for-business": { id: "1655720828018-edd2daec9349", alt: "Network of glass spheres linked by thin lines, like connected data points" },
  "serverless-vs-kubernetes-for-small-teams": { id: "1484417894907-623942c8ee29", alt: "Laptop with code on a dark desk beside notebooks" },
  "api-security-checklist-for-business-apps": { id: "1510511459019-5dda7724fd87", alt: "Laptop displaying streams of green code in the dark" },
  "qr-code-phishing-quishing-protect-your-business": { id: "1556656793-08538906a9f8", alt: "Several smartphones laid out on a desk" },
  "website-cookie-consent-guide": { id: "1516321318423-f06f85e504b3", alt: "Two people pointing at a web page on a laptop" },
  "react-vs-nextjs-for-business-websites": { id: "1607799279861-4dd421887fb3", alt: "Code editor glowing on a laptop screen" },
  "website-maintenance-checklist": { id: "1580894894513-541e068a3e2b", alt: "Developer desk with several monitors showing code" },
  "website-migration-without-losing-seo": { id: "1597733336794-12d05021d510", alt: "Bright fiber optic strands suggesting data moving to a new place" },
  "local-seo-for-service-businesses": { id: "1559526324-4b87b5e36e44", alt: "Small business owner reviewing a website on a laptop at a cafe table" },
  "headless-cms-vs-wordpress": { id: "1517694712202-14dd9538aa97", alt: "Laptop showing code on a desk beside a plant and a yellow mug" },
  "checkout-optimization-reduce-cart-abandonment": { id: "1563013544-824ae1b704d3", alt: "Person holding a bank card while paying on a laptop" },
  "generative-engine-optimization-ai-search": { id: "1563986768494-4dee2763ff3f", alt: "Person browsing on a laptop and a phone at the same time" },
  "deepfake-voice-clone-scams-protect-your-business": { id: "1544256718-3bcf237f3974", alt: "Person in a mask at a computer in a dark office, suggesting online fraud" },
  "small-language-models-on-device-ai-for-business": { id: "1550041473-d296a3a8a18a", alt: "Hands working on the circuit board inside a smartphone" },
  "zero-trust-security-for-small-businesses": { id: "1614064548237-096f735f344f", alt: "Padlock on a laptop keyboard surrounded by light trails" },
  "how-to-test-an-ai-feature-before-launch": { id: "1620712943543-bcc4688e7485", alt: "Small humanoid robot sitting on a bench reading a tablet" },
  "data-residency-and-sovereign-cloud-explained": { id: "1573164713988-8665fc963095", alt: "Engineer holding a laptop beside server racks in a data center" },
  "technical-debt-explained-for-business-owners": { id: "1457305237443-44c3d5a30b89", alt: "Two monitors showing source code on a developer desk" },
  "software-support-agreements-and-slas": { id: "1553877522-43269d4ea984", alt: "Colleagues discussing a project around laptops" },
  "sql-vs-nosql-choosing-a-database": { id: "1550751827-4bd374c3f58b", alt: "Illuminated circuit diagram suggesting structured data" },
  "webhooks-explained-reliable-integrations": { id: "1451187580459-43490279c0fa", alt: "City lights seen from space, linked like a network" },
  "role-based-access-control-for-business-software": { id: "1522071820081-009f0129c71c", alt: "Team members working on laptops at a shared table" },
  "user-acceptance-testing-checklist-before-launch": { id: "1531482615713-2afd69097998", alt: "Two people checking software together on a laptop" },
  "model-context-protocol-mcp-explained-for-business": { id: "1518770660439-4636190af475", alt: "Close-up of a circuit board with many connected components" },
  "rag-retrieval-augmented-generation-for-business-documents": { id: "1434626881859-194d67b2b86f", alt: "Hands reviewing printed charts and documents next to a tablet" },
  "how-to-control-llm-and-ai-api-costs": { id: "1504639725590-34d0984388bd", alt: "Developer monitors showing code and data panels" },
  "ai-use-policy-for-small-business-teams": { id: "1542744173-8e7e53415bb0", alt: "Team meeting in a conference room with a presenter at the screen" },
  "non-human-identities-service-accounts-and-ai-agents": { id: "1555066931-4365d14bab8c", alt: "Laptop screen showing code in a dark editor" },
  "software-supply-chain-security-and-sboms-for-small-teams": { id: "1581091226825-a6a2a5aee158", alt: "Engineer working on a laptop beside automated hardware" },
  "post-quantum-cryptography-what-small-businesses-should-do": { id: "1633265486064-086b219458ec", alt: "Brass combination padlock resting on a keyboard and bank card" },
  "eu-ai-act-guide-for-small-businesses-using-ai": { id: "1556761175-5973dc0f32e7", alt: "Presenter speaking to a seated team in a bright loft office" },
  "what-to-include-in-a-software-requirements-document": { id: "1484480974693-6ca0a78fb36b", alt: "Hand ticking items off a handwritten checklist in a notebook" },
  "mvp-development-launch-without-overbuilding": { id: "1581291518857-4e27b48ff24e", alt: "Hand sketching an app wireframe on paper" },
  "website-accessibility-basics-for-business-owners": { id: "1515378791036-0648a3ef77b2", alt: "Person working at a laptop on a website" },
  "core-web-vitals-explained-for-business-owners": { id: "1547658719-da2b51169166", alt: "Monitor showing a landing page design next to code" },
  "progressive-web-apps-vs-native-apps": { id: "1555774698-0b77e0d5fac6", alt: "Hand holding a smartphone with a grid of app icons" },
  "how-to-plan-a-legacy-software-migration": { id: "1488229297570-58520851e868", alt: "Streams of light representing data moving between systems" },
  "multi-tenant-saas-architecture-explained": { id: "1504384308090-c894fdcc538d", alt: "Large open office where many people work at separate desks" },
  "prompt-injection-and-ai-agent-security": { id: "1614064641938-3bbee52942c7", alt: "Red padlock resting on a glowing keyboard" },
  "offline-first-mobile-apps-for-retail-and-field-teams": { id: "1556740738-b6a63e27c4df", alt: "Shop assistant taking a payment on a tablet point-of-sale" },
  "online-booking-system-features-for-service-businesses": { id: "1506784365847-bbad939e9335", alt: "Monthly calendar with dates marked by a highlighter" },
  "agentic-ai-for-small-business-what-it-is-and-where-to-start": { id: "1677442136019-21780ecad995", alt: "Blue AI lettering over an abstract network pattern" },
  "vibe-coding-and-ai-coding-assistants-risks-for-business": { id: "1555949963-ff9fe0c870eb", alt: "Colourful source code on a screen" },
  "small-business-cybersecurity-checklist": { id: "1526374965328-7f61d4dc18c5", alt: "Green digital code falling down a dark screen" },
  "cloud-costs-for-small-teams-how-to-stop-overspending": { id: "1558494949-ef010cbdcc31", alt: "Rows of server racks with cabling in a data centre" },
  "low-code-vs-custom-software-which-is-right-for-you": { id: "1498050108023-c5249f4df085", alt: "Laptop showing code on a tidy desk" },
  "api-first-design-connecting-your-business-systems": { id: "1544197150-b99a580bb7a8", alt: "Network cables plugged into a patch panel" },
  "data-privacy-for-web-and-mobile-apps-what-to-get-right": { id: "1531297484001-80022131f5a1", alt: "Laptop glowing in a dark room" },
  "devops-and-platform-engineering-for-small-teams": { id: "1461749280684-dccba630e2f6", alt: "Code on a monitor in a developer workspace" },
  "passkeys-and-passwordless-login-for-your-app": { id: "1512941937669-90a1b58e7e9c", alt: "Smartphone showing a home screen of apps" },
  "how-much-does-custom-business-software-cost": { id: "1454165804606-c3d57bc86b40", alt: "People planning a project with notes and laptops" },
  "erp-vs-spreadsheets-when-to-switch": { id: "1460925895917-afdab827c52f", alt: "Laptop showing a business analytics dashboard" },
  "how-to-choose-a-software-development-agency": { id: "1600880292203-757bb62b4baf", alt: "Two colleagues celebrating a successful meeting" },
  "why-small-businesses-need-a-crm": { id: "1504868584819-f8e8b4b6d7e3", alt: "Laptop with customer charts and reports" },
  "shopify-vs-custom-ecommerce": { id: "1573164713714-d95e436ab8d6", alt: "Person using a laptop and phone to manage an online store" },
  "web-app-vs-mobile-app": { id: "1551650975-87deedd944c3", alt: "Mobile app on a phone beside a desktop design" },
  "how-ai-automation-saves-small-business-time": { id: "1485827404703-89b55fcc595e", alt: "Friendly white robot representing AI automation" },
  "fleet-dispatch-software-guide": { id: "1494412651409-8963ce7935a7", alt: "Aerial view of a busy freight container port" },
  "school-management-system-features": { id: "1509062522246-3755977927d7", alt: "Teacher and students in a classroom" },
  "website-speed-and-seo-basics": { id: "1551288049-bebda4e38f71", alt: "Dashboard showing website traffic and speed metrics" },
};

export const hasPostImage = (slug: string) => Boolean(IMAGES[slug]);

export function postImage(slug: string) {
  const img = IMAGES[slug];
  if (!img) return null;
  return {
    src: `/blog/${slug}-800.webp`,
    srcSet: [400, 800, 1280].map((w) => `/blog/${slug}-${w}.webp ${w}w`).join(", "),
    alt: img.alt,
    width: 1280,
    height: 720,
  };
}

/** 1200x630 JPEG for Open Graph / Twitter cards (absolute URL). */
export const postOgImage = (slug: string) => (IMAGES[slug] ? `https://shoptechsystems.online/blog/${slug}-og.jpg` : undefined);
