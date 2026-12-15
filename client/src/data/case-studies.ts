// Case studies for our live client projects. Each page states only what the live site publicly shows.
// To make them stronger, add what only you know: the client's goals, the results, a real quote (with permission).
export type CaseStudy = {
  slug: string;
  title: string;
  /** <meta description>, 120-155 characters. */
  description: string;
  category: string;
  summary: string;
  image: string;
  liveUrl: string;
  glance: { label: string; value: string }[];
  sections: { h: string; p?: string[]; list?: string[] }[];
};

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: "dispatchflow",
    title: "DispatchFlow: Load Tracking and Invoicing Software",
    description: "How we built DispatchFlow, a web platform where truck dispatch companies track loads, invoice clients and review revenue in one place.",
    category: "Web application (SaaS)",
    summary: "A web platform that brings load tracking, invoicing, client records and revenue reports into one place for small trucking dispatch companies.",
    image: "/projects/dispatchflow.webp",
    liveUrl: "https://dispatchflow.shoptechsystems.online/",
    glance: [
      { label: "Type", value: "Web application, software as a service" },
      { label: "Built for", value: "Truck dispatchers and small dispatch companies" },
      { label: "Core areas", value: "Loads, invoicing, clients, reporting" },
      { label: "Access", value: "Sign-in with team plans sized by number of users" },
    ],
    sections: [
      {
        h: "The need",
        p: [
          "Dispatch work involves many moving parts: booking loads with brokers, following each shipment, billing the right client and chasing payment. Many small dispatch companies keep this in spreadsheets, notes and several separate tools, which makes it easy to lose track of what is delivered, what is invoiced and what is still unpaid.",
          "DispatchFlow was designed to replace that patchwork with one simple platform built around the way dispatchers actually work, rather than a general accounting or project tool bent to fit.",
        ],
      },
      {
        h: "What the platform does",
        list: [
          "Loads board: every shipment moves through clear stages from booked to in transit, delivered and paid, with date filters and status changes in place.",
          "Invoicing: branded invoices with the company's logo, downloadable as PDFs and sent to clients by email, with tracking of what has been sent and paid.",
          "Client management: a record for each broker and shipper, with full history and billing totals.",
          "Revenue reports: charts for monthly revenue, status breakdowns and top clients.",
          "AI assistant: paste a broker email and the platform builds the load for you, and it can draft invoice emails and suggest follow-ups.",
        ],
      },
      {
        h: "Designed for teams of different sizes",
        p: [
          "Access is organized around a company account with several team members. Plans are sized by the number of people in the organization, so an owner-operator can start small and a growing team can add colleagues without changing tools.",
        ],
      },
      {
        h: "Public site and sign-in",
        p: [
          "Alongside the application, the project includes a public marketing site that explains the features, shows the plans and sends visitors to sign in or get started. It runs on its own subdomain and is kept separate from the ShopTech Systems website.",
        ],
      },
    ],
  },
  {
    slug: "american-logistics",
    title: "American Logistics: A Website for a Freight Dispatch Company",
    description: "A case study of the American Logistics website: clear services, equipment types and contact paths for U.S. owner-operators and trucking carriers.",
    category: "Business website",
    summary: "A clear, trustworthy website for a freight dispatch service that helps U.S. owner-operators and small fleets find loads, negotiate rates and book freight.",
    image: "/projects/americanlogistics.webp",
    liveUrl: "https://americanlogistics.online/",
    glance: [
      { label: "Type", value: "Business website with lead capture" },
      { label: "Built for", value: "A freight dispatch service in the United States" },
      { label: "Audience", value: "Owner-operators, small trucking companies and motor carriers" },
      { label: "Focus", value: "Explain the service clearly and make it easy to get in touch" },
    ],
    sections: [
      {
        h: "The need",
        p: [
          "Owner-operators and small fleets choose a dispatcher based on trust. They want to know exactly what the service handles, whether it fits the equipment they run, and how pricing and communication work before they pick up the phone.",
          "The website needed to answer those questions quickly in plain language, without exaggerated promises, and make the next step obvious.",
        ],
      },
      {
        h: "How the site is organized",
        list: [
          "A direct opening that says who the service is for and what it does: finding loads, negotiating rates and coordinating the freight the carrier approves.",
          "Equipment sections for box trucks, cargo vans, dry vans, refrigerated trucks, flatbeds and hotshots, each with the type of freight it typically carries.",
          "A services section covering load searching, rate negotiation, broker communication, booking and coordination, dispatch paperwork and ongoing carrier support.",
          "A short list of working principles, including round-the-clock communication, no forced dispatch and transparent pricing.",
          "Prominent phone, email and get-started calls to action in the header and throughout the page.",
        ],
      },
      {
        h: "Built to be found",
        p: [
          "The page is written for the searches carriers actually make. It has a descriptive title and meta description, clear headings for each service, and structured data that tells search engines the business is a professional service operating in the United States.",
        ],
      },
      {
        h: "Tone and honesty",
        p: [
          "The copy deliberately avoids promising freight, revenue or profit. It explains the work and commits to doing it carefully and keeping the carrier informed, which suits an audience that has heard plenty of empty claims.",
        ],
      },
    ],
  },
  {
    slug: "lil-man-big-van",
    title: "Lil Man Big Van & Flooring For All: A Dual-Brand Website",
    description: "A case study of a Winston-Salem, NC website serving two services in one place: box truck and Sprinter van freight, plus flooring estimates.",
    category: "Business website",
    summary: "One website for a North Carolina business with two services, freight transportation and flooring installation, each with its own quote or estimate path.",
    image: "/projects/lilmanbigvan.webp",
    liveUrl: "https://flooringforallusa.com/",
    glance: [
      { label: "Type", value: "Business website with two request flows" },
      { label: "Built for", value: "A local freight and flooring business in Winston-Salem, NC" },
      { label: "Services", value: "Box truck and Sprinter van freight; flooring installation" },
      { label: "Focus", value: "Freight quotes and flooring estimate requests" },
    ],
    sections: [
      {
        h: "The need",
        p: [
          "This business runs two services under one operation: local and regional freight with a box truck and a Sprinter van, and residential and commercial flooring. Each has a different customer with a different question, so a single generic page would have confused both.",
          "The site needed to present both services clearly, keep them from competing for attention, and turn visitors into quote or estimate requests.",
        ],
      },
      {
        h: "How we handled two audiences",
        list: [
          "Freight and flooring each have their own navigation entry and their own call to action, a freight quote for shippers and brokers and a flooring estimate for property owners.",
          "The transportation side leads, with the equipment, service area and services laid out for people who move freight for a living.",
          "A dedicated flooring section serves homeowners and businesses without mixing up the freight message.",
        ],
      },
      {
        h: "Making the equipment easy to judge",
        p: [
          "Shippers choose a carrier partly by what the vehicle can hold, so the site lists the specifications of both vehicles: the box truck's length and door opening, and the Sprinter van's cargo length, width and height. Interactive cards flip between a photo and the specs, and a photo walk-around of the van shows the vehicle that will arrive for the load.",
        ],
      },
      {
        h: "Practical details for a local business",
        list: [
          "A service area section for the Winston-Salem and Triad region and regional lanes.",
          "Sections for shipper and broker feedback.",
          "A skip-to-content link and clear structure so the site is easier to use with a keyboard or screen reader.",
          "Phone and quote buttons repeated where a visitor is most likely to act.",
        ],
      },
    ],
  },
];

export const getCaseStudy = (slug: string) => CASE_STUDIES.find((c) => c.slug === slug);
