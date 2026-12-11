export const modules = [
  {
    icon: "scan",
    name: "Point of sale",
    description: "Keep checkout and customer service moving.",
    items: [
      "Barcode checkout and receipts",
      "Payment and shift management",
      "Returns, exchanges and refunds",
    ],
  },
  {
    icon: "package",
    name: "Inventory",
    description: "See what you have and where it is.",
    items: [
      "Stock by store and warehouse",
      "Transfers and cycle counts",
      "Reorder rules and low-stock alerts",
    ],
  },
  {
    icon: "building",
    name: "Warehouse",
    description: "Coordinate stock from receipt to dispatch.",
    items: [
      "Multiple warehouses and locations",
      "Receiving, picking and dispatch",
      "Stock movement and traceability",
    ],
  },
  {
    icon: "globe",
    name: "Omnichannel commerce",
    description: "Bring store and online orders into one workflow.",
    items: [
      "Product and variant mapping",
      "Order and stock synchronization",
      "Order status and returns",
    ],
  },
  {
    icon: "chat",
    name: "Customer management",
    description: "Give your team context for every conversation.",
    items: [
      "Customer profiles and purchase history",
      "Segmentation and preferences",
      "Follow-ups and service history",
    ],
  },
  {
    icon: "check",
    name: "Loyalty & promotions",
    description: "Give shoppers a reason to return.",
    items: [
      "Points, rewards and tiers",
      "Coupons and gift cards",
      "Promotion rules and redemption",
    ],
  },
  {
    icon: "truck",
    name: "Purchasing",
    description: "Replenish with a clearer view of demand.",
    items: [
      "Vendor records and price lists",
      "RFQs and purchase orders",
      "Replenishment and goods receipt",
    ],
  },
  {
    icon: "finance",
    name: "Accounting & finance",
    description: "Connect sales and payments with finance.",
    items: [
      "Cashier closing and reconciliation",
      "Payables and receivables",
      "Tax configuration and profit reporting",
    ],
  },
  {
    icon: "chart",
    name: "Business intelligence",
    description: "Give managers a shared view of performance.",
    items: [
      "Sales by store, category and product",
      "Margins and average basket value",
      "Stock turnover and slow movers",
    ],
  },
];

export const industries = [
  {
    icon: "layers",
    name: "Fashion & apparel",
    description:
      "Track sizes, colors and seasonal collections across stores. Plan promotions and handle exchanges with stock visibility.",
    href: "/industries/retail/",
  },
  {
    icon: "cart",
    name: "Grocery & supermarkets",
    description:
      "Plan high-volume checkout, barcode and scale workflows, and batch and expiry tracking where supported.",
  },
  {
    icon: "phone",
    name: "Electronics",
    description:
      "Scope serial tracking, warranties, repairs, returns and replacements.",
  },
  {
    icon: "building",
    name: "Furniture & home",
    description:
      "Coordinate warehouse fulfillment, scheduled deliveries, deposits and partial payments.",
  },
  {
    icon: "health",
    name: "Pharmacy",
    description:
      "Discuss batch tracking, expiry dates, access controls and local regulatory requirements.",
    href: "/industries/healthcare/",
  },
  {
    icon: "scan",
    name: "Jewelry",
    description:
      "Scope weight and purity attributes, high-value stock controls and movement history.",
    href: "/industries/diamond-jewelry/",
  },
  {
    icon: "truck",
    name: "Wholesale & franchise",
    description:
      "Plan purchasing, stock distribution and branch-level reporting across locations.",
  },
];

export const storeCounts = ["1", "2–5", "6–20", "21–50", "51+"];

export const faq = [
  [
    "What is Retail360?",
    "Retail360 is Hegrix’s Odoo-based approach to connecting retail POS, inventory, warehouses, eCommerce, customers and finance in one implementation.",
  ],
  [
    "Which types of retailers can use it?",
    "The discovery process covers single-store retailers and multi-location teams across apparel, grocery, electronics, furniture, pharmacy, jewelry, wholesale and franchises.",
  ],
  [
    "Can multiple stores be managed centrally?",
    "We scope how stores share the product catalog, stock visibility and reports, along with the permissions and processes each location needs.",
  ],
  [
    "Does Retail360 support offline POS?",
    "Bring your connectivity requirements to the demo. Hegrix can review the checkout setup and test what stays available offline, when transactions sync and how exceptions are handled.",
  ],
  [
    "Which scanners, printers and other hardware are supported?",
    "Provide your device models and interfaces so Hegrix can check compatibility with the checkout environment and test the proposed setup.",
  ],
  [
    "Can it connect to Shopify or WooCommerce?",
    "Hegrix can assess your storefront, connector and API access during discovery. Confirm the catalog, order, inventory and return workflows before committing to a connector.",
  ],
  [
    "Can inventory be transferred between stores?",
    "Store-to-store transfers can be scoped with dispatch, receipt, approval and stock adjustment rules for your business.",
  ],
  [
    "Does it support multiple warehouses?",
    "Warehouse planning can cover multiple locations, with separate stock balances, receiving, picking and transfer workflows.",
  ],
  [
    "Can we migrate existing product and customer data?",
    "Migration planning starts with your exports. We review field mapping, duplicate records and opening balances before agreeing on test and production imports.",
  ],
  [
    "How are GST and local tax handled?",
    "Hegrix can review registration, invoicing and reporting needs for your jurisdiction. Confirm the configured workflows with your finance team before go-live.",
  ],
  [
    "How long does implementation take?",
    "The schedule depends on the number of stores, modules, data quality, integrations and rollout plan. Discovery establishes the estimate.",
  ],
  [
    "How is the platform priced?",
    "Request a scoped estimate covering modules, users, deployment, integrations and implementation services.",
  ],
  [
    "What training and support are provided?",
    "Staff training, launch support and ongoing support are discussed during scoping. Confirm the coverage, channels and service levels for your rollout.",
  ],
  [
    "Can Retail360 be customized?",
    "Hegrix can assess workflow, reporting and integration changes and discuss what can be configured and what requires custom development.",
  ],
];
export type RetailPageSlug =
  | "product"
  | "features"
  | "industries"
  | "integrations"
  | "resources"
  | "contact";

interface RetailPage {
  slug: RetailPageSlug;
  label: string;
  heading: string;
  description: string;
  icon: string;
  links?: readonly (readonly [string, string])[];
}

export const retail360Base = "/hegrix-retail360/";
export const retailPageHref = (slug: RetailPageSlug) =>
  `${retail360Base}${slug}/`;
export const retailDemoHref = retailPageHref("contact") + "#demo";

export const retailPages: readonly RetailPage[] = [
  {
    slug: "product",
    label: "Product",
    icon: "layers",
    heading: "One platform for your retail operations.",
    description:
      "Follow an order from checkout to stock, finance and multi-store reporting.",
    links: [["analytics", "See the reporting dashboard"]],
  },
  {
    slug: "features",
    label: "Features",
    icon: "erp",
    heading: "Retail360 features and modules.",
    description:
      "Explore the tools for POS, inventory, warehouse, commerce, loyalty, purchasing and finance.",
  },
  {
    slug: "industries",
    label: "Industries",
    icon: "building",
    heading: "Retail360 for your industry.",
    description:
      "Find workflows for fashion, grocery, electronics, furniture, pharmacy, jewelry and wholesale.",
    links: [["scenario", "Read the apparel scenario"]],
  },
  {
    slug: "integrations",
    label: "Integrations",
    icon: "globe",
    heading: "Retail360 integrations and deployment.",
    description:
      "See how Hegrix scopes connections to storefronts, payments, accounting, shipping and hardware.",
  },
  {
    slug: "resources",
    label: "Resources",
    icon: "browser",
    heading: "Plan your Retail360 rollout.",
    description:
      "See the implementation process and get answers about migration, training and support.",
    links: [
      ["implementation", "Implementation steps"],
      ["faq", "Frequently asked questions"],
    ],
  },
  {
    slug: "contact",
    label: "Contact",
    icon: "chat",
    heading: "Request a Retail360 demo.",
    description:
      "Talk to Hegrix about your stores, workflows and the systems you use today.",
  },
];
