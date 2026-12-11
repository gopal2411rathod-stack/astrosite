export const services = [
  {
    title: "Odoo ERP Development",
    icon: "erp",
    slug: "odoo/",
    text: "Bring sales, inventory, purchasing, and accounting into one system with Odoo implementation and custom modules.",
    preview: {
      title: "Inventory transfers",
      rows: [
        ["Warehouse transfer", "Ready"],
        ["Stock replenishment", "In progress"],
      ],
    },
  },
  {
    title: "Custom Software Development",
    icon: "code",
    slug: "custom-software-development/",
    text: "Build internal tools, customer portals, and SaaS platforms around the way your teams and customers work.",
    preview: {
      title: "Customer portal",
      rows: [
        ["New quote request", "Received"],
        ["Account approval", "In review"],
      ],
    },
  },
  {
    title: "Web Development",
    icon: "browser",
    slug: "custom-website-development/",
    text: "Create fast, accessible websites and web applications that connect people to the information and tools they need.",
    preview: {
      title: "Web storefront",
      rows: [
        ["Product catalog", "Live"],
        ["Checkout", "Connected"],
      ],
    },
  },
  {
    title: "Mobile App Development",
    icon: "phone",
    slug: "odoo-mobile-app-development/",
    text: "Give field teams and customers mobile access to orders, inventory, and service workflows connected to Odoo.",
    preview: {
      title: "Field service",
      rows: [
        ["Site visit", "Assigned"],
        ["Parts availability", "Synced"],
      ],
    },
  },
  {
    title: "Cloud Solutions & DevOps",
    icon: "cloud",
    slug: "cloud-devops/",
    text: "Plan cloud infrastructure, automate deployments, and set up monitoring so your team can operate with confidence.",
    preview: {
      title: "Deployment pipeline",
      rows: [
        ["Build & test", "Passed"],
        ["Production release", "Deployed"],
      ],
    },
  },
  {
    title: "AI & Intelligent Automation",
    icon: "ai",
    slug: "ai-automation/",
    text: "Extract data from documents, route approvals, and surface exceptions for human review.",
  },
];

export const industries = [
  [
    "Manufacturing",
    "Production planning, materials, and stock.",
    "manufacturing",
  ],
  [
    "Retail & eCommerce",
    "Storefronts, point of sale, and inventory.",
    "retail",
  ],
  ["Healthcare", "Appointments and operational workflows.", "healthcare"],
  [
    "Logistics & Supply Chain",
    "Warehouse, fulfillment, and carrier integrations.",
    "logistics",
  ],
  ["Real Estate", "Listings, lead assignments, and follow-up.", "real-estate"],
  ["Finance", "Approval workflows, reporting, and client portals.", "finance"],
];

export const strengths = [
  [
    "Business-first thinking",
    "Define the workflow and how you will measure improvement.",
    "chart",
  ],
  [
    "Skilled engineering team",
    "Bring product design, software, ERP, and cloud expertise together.",
    "code",
  ],
  [
    "Tailored digital solutions",
    "Build around your users, data, and existing systems.",
    "erp",
  ],
  [
    "Scalable architecture",
    "Plan for new integrations, teams, and transaction volume.",
    "layers",
  ],
  [
    "Transparent communication",
    "Review working software and decisions as the project progresses.",
    "chat",
  ],
  [
    "Reliable long-term support",
    "Plan training, handover, maintenance, and post-launch improvements.",
    "check",
  ],
];

export const steps = [
  ["Discover", "Map the workflow, goals, and constraints.", "search"],
  ["Strategize", "Agree on architecture, integrations, and scope.", "layers"],
  ["Design", "Prototype key tasks and review them with users.", "browser"],
  ["Develop", "Build and connect the agreed functionality.", "code"],
  ["Test", "Validate real scenarios, roles, and exceptions.", "check"],
  ["Deploy", "Migrate data, train users, and support rollout.", "cloud"],
  ["Support", "Review usage and plan the next improvements.", "chat"],
];

// Add client-approved quotes and attribution here.
export const clientTestimonials: readonly {
  quote: string;
  name: string;
  company: string;
  role?: string;
  logo?: string;
  portrait?: string;
}[] = [];

export const demoTestimonials: typeof clientTestimonials = [
  {
    quote:
      "We needed one place to see what was selling and what was still in stock. The new Odoo workflow gave our store and warehouse teams the same view, and the hands-on training helped everyone get comfortable before launch.",
    name: "Maya Ellis",
    role: "Retail Operations Lead",
    company: "Sample retail company",
  },
  {
    quote:
      "The biggest improvement was giving our buyers a way to place repeat orders themselves. We reviewed the portal with a few customers early on and used their feedback to simplify account pricing and checkout.",
    name: "Daniel Hart",
    role: "Commerce Director",
    company: "Sample wholesale distributor",
  },
  {
    quote:
      "Invoice processing was a good first use for AI. The workflow pulls out the details we need and flags anything that doesn’t match the purchase order, so our finance team can focus on the exceptions.",
    name: "Anika Rao",
    role: "Finance Manager",
    company: "Sample logistics company",
  },
  {
    quote:
      "Our field staff needed a mobile app they could use during a site visit. Starting with the job checklist and parts lookup gave us something our team could test in the field before we expanded the scope.",
    name: "Jordan Lee",
    role: "Field Service Manager",
    company: "Sample equipment supplier",
  },
  {
    quote:
      "We wanted to make releases more predictable. The team walked us through the deployment and rollback steps and left our engineers with a release process they could run independently.",
    name: "Sofia Chen",
    role: "Engineering Lead",
    company: "Sample software company",
  },
  {
    quote:
      "Property enquiries used to come in through several channels. The new portal brings them into the same queue, where agents can see who owns each follow-up and what still needs a response.",
    name: "Omar Bennett",
    role: "Sales Operations Lead",
    company: "Sample property agency",
  },
];
