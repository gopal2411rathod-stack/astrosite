import { servicePages, solutionPages, industryPages } from "./catalog";
export const serviceNavigation = [
  {
    id: "odoo",
    title: "Odoo services",
    icon: "erp",
    description: "ERP, customization & connected operations",
    intro: "From first implementation to the next stage of your Odoo platform.",
    groups: [
      {
        title: "Strategy & ERP delivery",
        slugs: [
          "odoo-consulting-services",
          "odoo-development",
          "odoo-erp-development",
          "odoo-implementation-services",
          "hire-odoo-developer",
        ],
      },
      {
        title: "Customization & digital experiences",
        slugs: [
          "odoo-customization-services",
          "odoo-custom-app-development",
          "odoo-theme-development-services",
          "odoo-website-development",
          "odoo-ecommerce-development",
          "odoo-mobile-app-development",
        ],
      },
      {
        title: "Integrations & platform engineering",
        slugs: [
          "odoo-multi-platform-integration",
          "odoo-api-development",
          "odoo-payment-method-development",
          "odoo-shipping-method-development",
          "odoo-saas-development",
          "odoo-hosting-deployment",
        ],
      },
      {
        title: "Upgrades, adoption & support",
        slugs: [
          "odoo-migration-services",
          "odoo-version-upgrade",
          "odoo-performance-optimization",
          "odoo-training-services",
          "odoo-support-maintenance-services",
        ],
      },
    ],
  },
  {
    id: "ai",
    title: "AI & automation",
    icon: "ai",
    description: "Intelligent applications & useful automation",
    intro:
      "Bring intelligence to your information, applications and everyday workflows.",
    groups: [
      {
        title: "AI & machine learning",
        slugs: [
          "ai-chatbots",
          "generative-ai",
          "machine-learning",
          "computer-vision",
          "nlp-solutions",
        ],
      },
      {
        title: "Business automation",
        slugs: ["ai-automation", "workflow-automation"],
      },
    ],
  },
  {
    id: "software",
    title: "Software & commerce",
    icon: "code",
    description: "Web, applications & business platforms",
    intro:
      "Build the customer experiences and operational tools your business needs.",
    groups: [
      {
        title: "Software & business platforms",
        slugs: [
          "custom-software-development",
          "ecommerce-development",
          "marketplace-development",
          "erp-crm-development",
        ],
      },
      {
        title: "Frontend experiences",
        slugs: [
          "react-development",
          "next-js-development",
          "custom-website-development",
          "cms-development",
        ],
      },
      {
        title: "Backend & API engineering",
        slugs: [
          "laravel-development",
          "php-development",
          "node-js-development",
          "api-development",
        ],
      },
    ],
  },
  {
    id: "cloud",
    title: "Cloud & DevOps",
    icon: "cloud",
    description: "Infrastructure, deployment & reliability",
    intro:
      "Create a practical foundation for release, recovery and future growth.",
    groups: [
      {
        title: "Cloud platforms",
        slugs: ["aws", "microsoft-azure", "google-cloud"],
      },
      {
        title: "Delivery & infrastructure",
        slugs: ["cloud-devops", "devops", "kubernetes", "docker"],
      },
    ],
  },
  {
    id: "growth",
    title: "Digital growth",
    icon: "chart",
    description: "Search, marketing & conversion",
    intro:
      "Connect useful content, relevant acquisition and measurable customer journeys.",
    groups: [
      {
        title: "Search & content strategy",
        slugs: [
          "digital-marketing-services",
          "search-engine-optimization",
          "seo",
          "specialized-ecommerce-seo",
          "content-marketing",
        ],
      },
      {
        title: "Paid media & measurement",
        slugs: [
          "paid-advertising",
          "google-ads",
          "conversion-rate-optimization",
          "analytics",
        ],
      },
      {
        title: "Brand & customer engagement",
        slugs: [
          "social-media-marketing",
          "brand-management",
          "influencer-marketing",
          "email-marketing",
        ],
      },
    ],
  },
];
export function serviceBySlug(slug: string) {
  const page = servicePages.find((p) => p.slug === slug);
  if (!page) throw new Error("Unregistered service in navigation: " + slug);
  return page;
}
export const solutionNavigation = [
  {
    title: "Commerce & customer experience",
    icon: "cart",
    slugs: [
      "b2b-commerce-platform",
      "multi-vendor-marketplace",
      "customer-portal",
    ],
  },
  {
    title: "Operations & automation",
    icon: "layers",
    slugs: [
      "inventory-pos-system",
      "erp-integration",
      "ai-business-automation",
    ],
  },
  {
    title: "Hegrix solutions",
    icon: "erp",
    slugs: ["hegrix-retail360", "real-estate-software-solutions"],
  },
];
export const industryNavigation = [
  {
    title: "Commerce & production",
    icon: "factory",
    slugs: ["manufacturing", "retail", "diamond-jewelry"],
  },
  {
    title: "Mobility & supply chain",
    icon: "truck",
    slugs: ["automobile", "automotive", "logistics"],
  },
  {
    title: "People & places",
    icon: "building",
    slugs: ["real-estate", "healthcare", "education", "travel-hospitality"],
  },
  {
    title: "Business & creative",
    icon: "chart",
    slugs: ["finance", "media-entertainment", "advertising"],
  },
];
export const solutionBySlug = (slug: string) => {
  const page = solutionPages.find((p) => p.slug === slug);
  if (!page) throw new Error("Unregistered solution: " + slug);
  return page;
};
export const industryBySlug = (slug: string) => {
  const page = industryPages.find((p) => p.slug === slug);
  if (!page) throw new Error("Unregistered industry: " + slug);
  return page;
};
export const solutionHref = (slug: string) =>
  ["hegrix-retail360", "real-estate-software-solutions"].includes(slug)
    ? "/" + slug + "/"
    : "/solutions/" + slug + "/";
