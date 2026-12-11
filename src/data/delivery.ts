import { servicePages } from "./catalog";
export type Capability = { title: string; text: string };
export function category(slug: string) {
  if (/odoo|erp-crm/.test(slug)) return "erp";
  if (/ai-|generative|machine-learning|computer-vision|nlp|workflow/.test(slug))
    return "ai";
  if (/aws|azure|google-cloud|devops|kubernetes|docker/.test(slug))
    return "cloud";
  if (
    /marketing|seo|search-engine|advertising|google-ads|brand|influencer|analytics|conversion/.test(
      slug,
    )
  )
    return "growth";
  return "software";
}
export const categoryNames: Record<string, string> = {
  erp: "Odoo & enterprise ERP",
  ai: "AI & business automation",
  cloud: "Cloud & DevOps",
  growth: "Digital growth & analytics",
  software: "Software & commerce engineering",
};
export const capabilities: Record<string, Capability[]> = {
  erp: [
    {
      title: "Process and module design",
      text: "Map sales, purchasing, inventory, accounting and approval workflows. Separate standard configuration from custom development before implementation.",
    },
    {
      title: "Custom modules and interfaces",
      text: "Extend Python models, QWeb reports, permissions and portals around agreed requirements. Document extensions so upgrades remain manageable.",
    },
    {
      title: "Migration and integration",
      text: "Map legacy fields, rehearse imports and reconcile records. Connect commerce, finance and logistics through tested API contracts and recovery rules.",
    },
    {
      title: "Adoption and support",
      text: "Validate with your users, plan cutover and train administrators. Agree on maintenance, upgrade responsibilities and support scope.",
    },
  ],
  ai: [
    {
      title: "Use-case discovery",
      text: "Identify repetitive tasks with accessible data and a measurable baseline. Assess whether rules, search or machine learning is the appropriate tool.",
    },
    {
      title: "Knowledge and document workflows",
      text: "Scope document extraction, grounded knowledge retrieval and assistants with source visibility, validation and escalation to a person.",
    },
    {
      title: "System integration",
      text: "Connect AI workflows to ERP, CRM and business applications using scoped access, audit trails and explicit approval boundaries.",
    },
    {
      title: "Evaluation and monitoring",
      text: "Test representative examples for accuracy, cost and latency. Review data handling, failure cases and human oversight before wider rollout.",
    },
  ],
  cloud: [
    {
      title: "Architecture and migration",
      text: "Assess workloads, data residency, access and resilience needs. Plan environments and migration checkpoints around your operational requirements.",
    },
    {
      title: "Delivery pipelines",
      text: "Version infrastructure and automate builds, checks and deployments. Define rollback procedures and environment-specific configuration.",
    },
    {
      title: "Containers and scaling",
      text: "Package applications consistently and choose orchestration only when workload complexity warrants it. Test scaling and resource limits.",
    },
    {
      title: "Observability and recovery",
      text: "Configure logs, alerts and backups with agreed retention. Rehearse recovery and establish support responsibilities and incident procedures.",
    },
  ],
  growth: [
    {
      title: "Baseline and research",
      text: "Review search demand, customer intent, existing acquisition and conversion paths. Define measurable business goals before selecting channels.",
    },
    {
      title: "Content and experience",
      text: "Align landing pages and messaging with visitor needs. Improve navigation, accessibility, useful content and appropriate internal links.",
    },
    {
      title: "Measurement and delivery",
      text: "Configure consent-aware events and attribution, then coordinate campaigns or content releases with clear ownership and review checkpoints.",
    },
    {
      title: "Review and iterate",
      text: "Use observed engagement and qualified inquiries to prioritize improvements. Report limitations and avoid promises of guaranteed rankings or returns.",
    },
  ],
  software: [
    {
      title: "Product discovery",
      text: "Define users, important tasks and acceptance criteria. Prioritize a useful first release with a clear integration and data model.",
    },
    {
      title: "Interface and application development",
      text: "Create accessible interfaces, role-based workflows and maintainable APIs. Choose technologies based on your team and workload.",
    },
    {
      title: "Commerce and integrations",
      text: "Connect account pricing, ordering, payments, customer portals and back-office systems where relevant to your project.",
    },
    {
      title: "Quality and handover",
      text: "Test business scenarios, permissions and performance. Plan deployment, documentation, training and ongoing maintenance.",
    },
  ],
};
export function relatedServices(slug: string) {
  return servicePages
    .filter(
      (p) =>
        p.slug !== slug &&
        p.slug !== "seo" &&
        category(p.slug) === category(slug),
    )
    .slice(0, 3);
}
export const solutionFeatures: Record<string, Capability[]> = {
  "b2b-commerce-platform": [
    {
      title: "Account-based purchasing",
      text: "Customer-specific catalogs, contract prices, quote requests and buying approvals.",
    },
    {
      title: "Repeat ordering",
      text: "Saved orders, bulk entry, order status and invoice access for business buyers.",
    },
    {
      title: "Back-office connection",
      text: "Stock, tax, fulfillment and credit controls connected to your ERP.",
    },
  ],
  "multi-vendor-marketplace": [
    {
      title: "Vendor operations",
      text: "Onboarding, catalog approval, access boundaries and vendor dashboards.",
    },
    {
      title: "Order coordination",
      text: "Split fulfillment, order updates, returns and settlement workflow design.",
    },
    {
      title: "Marketplace governance",
      text: "Commission rules, moderation and reporting scoped to your business model.",
    },
  ],
  "inventory-pos-system": [
    {
      title: "Store workflows",
      text: "Point of sale, returns, barcode scanning and staff permissions.",
    },
    {
      title: "Inventory control",
      text: "Receipts, transfers, stock counts and replenishment across locations.",
    },
    {
      title: "Connected reporting",
      text: "Link sales, purchasing, stock and finance for a shared operating view.",
    },
  ],
  "customer-portal": [
    {
      title: "Secure self-service",
      text: "Role-based access to orders, invoices, documents and service requests.",
    },
    {
      title: "Customer communication",
      text: "Track requests, approvals and updates with a clear history.",
    },
    {
      title: "Business integrations",
      text: "Bring relevant ERP and CRM information into the customer experience.",
    },
  ],
  "erp-integration": [
    {
      title: "Data ownership",
      text: "Define the system of record for customers, products, prices and transactions.",
    },
    {
      title: "Reliable synchronization",
      text: "Map APIs, validation rules, retries, reconciliation and failure alerts.",
    },
    {
      title: "Operational visibility",
      text: "Give teams a traceable view of integration status and data exceptions.",
    },
  ],
  "ai-business-automation": [
    {
      title: "Document processing",
      text: "Extract and validate invoice or order information, with exception review.",
    },
    {
      title: "Approval routing",
      text: "Coordinate decisions and tasks across departments using explicit rules.",
    },
    {
      title: "Knowledge assistants",
      text: "Ground answers in authorized information and escalate uncertain requests.",
    },
  ],
  "hegrix-retail360": [
    {
      title: "Sales and point of sale",
      text: "Plan store checkout, product catalogs, customer records and returns together.",
    },
    {
      title: "Inventory and purchasing",
      text: "Connect stock visibility, purchase orders, warehouse transfers and replenishment.",
    },
    {
      title: "Commerce and finance",
      text: "Scope eCommerce, CRM, accounting and reporting around your Odoo implementation.",
    },
  ],
  "real-estate-software-solutions": [
    {
      title: "Property and lead management",
      text: "Manage listings, inquiries, viewing requests and sales follow-ups.",
    },
    {
      title: "Contracts and rental workflows",
      text: "Coordinate documents, lease dates, approvals and payment records.",
    },
    {
      title: "Customer and management portals",
      text: "Scope role-based access, property reporting and CRM integrations.",
    },
  ],
};
export const industryFeatures: Record<string, Capability[]> = {
  retail: solutionFeatures["hegrix-retail360"],
  manufacturing: [
    {
      title: "Production planning",
      text: "Bills of materials, work orders, routing and material requirements.",
    },
    {
      title: "Procurement and inventory",
      text: "Supplier workflows, warehouse movements, lot tracking and replenishment.",
    },
    {
      title: "Quality and reporting",
      text: "Inspection checkpoints, production exceptions and operational dashboards.",
    },
  ],
  healthcare: [
    {
      title: "Patient and staff workflows",
      text: "Appointment requests, operational scheduling and authorized portal access.",
    },
    {
      title: "Documents and inventory",
      text: "Controlled document workflows, medical supply visibility and audit records.",
    },
    {
      title: "Privacy by design",
      text: "Scope access, retention and hosting with your regulatory requirements and qualified advisors.",
    },
  ],
  finance: [
    {
      title: "Approval and reconciliation",
      text: "Payment approvals, exception routing and transaction reconciliation.",
    },
    {
      title: "Client portals",
      text: "Controlled document exchange, request tracking and communication.",
    },
    {
      title: "Audit and reporting",
      text: "Permissions, traceable actions and reporting aligned to your policies.",
    },
  ],
  education: [
    {
      title: "Admissions and enrollment",
      text: "Application intake, document checks and applicant communication.",
    },
    {
      title: "Student and staff portals",
      text: "Role-based access to schedules, resources and administrative requests.",
    },
    {
      title: "Institution operations",
      text: "Coordinate fees, approvals, records and operational reporting.",
    },
  ],
  "diamond-jewelry": [
    {
      title: "Inventory and traceability",
      text: "Track individual pieces, lots, attributes, certificates and stock movements.",
    },
    {
      title: "Sales and manufacturing",
      text: "Coordinate quotations, custom orders, material planning and fulfillment.",
    },
    {
      title: "Commerce and CRM",
      text: "Connect product catalogs, customer preferences and accounting workflows.",
    },
  ],
  "travel-hospitality": [
    {
      title: "Booking and guest journeys",
      text: "Plan reservation requests, guest records and customer communication.",
    },
    {
      title: "Property operations",
      text: "Coordinate front desk, housekeeping, service requests and operational reporting.",
    },
    {
      title: "Distribution integrations",
      text: "Assess booking channel, payment and finance APIs before defining supported connections.",
    },
  ],
};
