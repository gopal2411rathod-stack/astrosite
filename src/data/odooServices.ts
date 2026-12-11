export const additionalOdooServices = [
  {
    slug: "odoo-erp-development",
    title: "Odoo ERP Development",
    description:
      "Develop an Odoo ERP architecture that connects sales, purchasing, inventory and finance with the business rules your operation needs.",
    keyword: "Odoo ERP development company",
  },
  {
    slug: "odoo-ecommerce-development",
    title: "Odoo eCommerce Development",
    description:
      "Build Odoo storefronts with connected product catalogs, customer pricing, checkout, inventory and order fulfillment workflows.",
    keyword: "Odoo ecommerce development",
  },
  {
    slug: "odoo-website-development",
    title: "Odoo Website Development",
    description:
      "Create accessible Odoo websites with reusable content sections, lead capture, customer journeys and connections to CRM.",
    keyword: "Odoo website development services",
  },
  {
    slug: "odoo-api-development",
    title: "Odoo API Development",
    description:
      "Design Odoo APIs and connectors with scoped access, validated data contracts, synchronization rules and traceable error handling.",
    keyword: "Odoo API development services",
  },
  {
    slug: "odoo-version-upgrade",
    title: "Odoo Version Upgrade",
    description:
      "Plan an Odoo version upgrade with module compatibility checks, staging rehearsals, regression testing and a controlled cutover.",
    keyword: "Odoo version upgrade services",
  },
  {
    slug: "odoo-training-services",
    title: "Odoo Training Services",
    description:
      "Prepare Odoo users and administrators with role-based workflow training, practice scenarios, operating guides and adoption support.",
    keyword: "Odoo training services",
  },
  {
    slug: "odoo-hosting-deployment",
    title: "Odoo Hosting & Deployment",
    description:
      "Plan Odoo hosting, environment configuration, deployment pipelines, backup verification and operational handover for your workload.",
    keyword: "Odoo hosting and deployment services",
  },
  {
    slug: "odoo-performance-optimization",
    title: "Odoo Performance Optimization",
    description:
      "Investigate slow Odoo workflows, database queries and background jobs, then validate targeted improvements against measured baselines.",
    keyword: "Odoo performance optimization services",
  },
];
export const additionalOdooFocus: Record<string, string[]> = {
  "odoo-erp-development": [
    "ERP architecture|Define company structure, business entities, module boundaries and the system of record for operational data.",
    "Cross-department workflows|Connect quotations, procurement, stock movements, invoicing and reporting with explicit approval rules.",
    "Maintainable extensions|Document custom modules, permissions and integration contracts, then test end-to-end business scenarios.",
  ],
  "odoo-ecommerce-development": [
    "Catalog and customer pricing|Model variants, product information, availability and account-specific pricing around your buyers.",
    "Checkout and fulfillment|Scope shipping, payments, tax, returns and order communication using the capabilities of selected providers.",
    "Connected operations|Validate stock reservations, order synchronization, invoicing and customer records across storefront and back office.",
  ],
  "odoo-website-development": [
    "Content and navigation|Map page structure, editorial workflows and reusable content blocks to your customer journeys.",
    "Accessible brand experience|Implement responsive layouts, usable forms and consistent visual patterns in the selected Odoo website architecture.",
    "CRM and discoverability|Connect inquiry capture to CRM, and validate metadata, internal links, redirects and mobile behavior.",
  ],
  "odoo-api-development": [
    "API contract and authorization|Define resources, field validation, authentication and role boundaries for each integration consumer.",
    "Synchronization and recovery|Specify retries, idempotency, change tracking, reconciliation and exception escalation before connecting systems.",
    "Integration handover|Document request examples, supported operations, version assumptions and operational monitoring responsibilities.",
  ],
  "odoo-version-upgrade": [
    "Compatibility inventory|Review the current version, custom modules, third-party apps and integration assumptions before choosing an upgrade path.",
    "Staging rehearsal|Run the upgrade on a staging copy, reconcile records and validate critical workflows with your users.",
    "Cutover and recovery|Agree on a launch window, backup verification, rollback criteria and post-upgrade checks before production changes.",
  ],
  "odoo-training-services": [
    "Role-based learning|Design practical sessions for the sales, purchasing, warehouse, finance and administrative roles in your implementation.",
    "Practice and documentation|Use a suitable training environment, realistic tasks and concise operating guides so users can practice safely.",
    "Adoption review|Collect questions, identify process confusion and agree on follow-up sessions and internal support responsibilities.",
  ],
  "odoo-hosting-deployment": [
    "Hosting suitability|Compare Odoo deployment options against version support, custom modules, data residency and operational requirements.",
    "Environment and releases|Separate development, staging and production configuration, manage secrets and document deployment procedures.",
    "Operational readiness|Verify backups, logs and recovery procedures, and agree on monitoring and maintenance ownership without unsupported uptime guarantees.",
  ],
  "odoo-performance-optimization": [
    "Measured diagnosis|Profile slow views, reports, queries, integrations and scheduled jobs using representative workloads.",
    "Targeted remediation|Review custom code, indexes, configuration and job behavior to address the identified bottleneck.",
    "Before-and-after validation|Repeat the same scenarios, compare latency and resource usage, and document remaining constraints without promising fixed speed gains.",
  ],
};
export const additionalOdooFaq: Record<
  string,
  { title: string; text: string }[]
> = {
  "odoo-erp-development": [
    {
      title: "How is ERP development different from Odoo implementation?",
      text: "Implementation configures and rolls out an ERP. ERP development extends data models and business workflows when standard modules do not meet the requirements. Discovery determines which changes need configuration and which need custom code.",
    },
  ],
  "odoo-ecommerce-development": [
    {
      title: "Can an Odoo store share stock and orders with the ERP?",
      text: "Odoo commerce can use the same underlying business records as inventory and sales. We validate reservation, pricing, payment and fulfillment behavior against your selected modules and integrations.",
    },
  ],
  "odoo-website-development": [
    {
      title: "Can our current website content be moved into Odoo?",
      text: "Yes, subject to the source format and target layout. We inventory the pages, map reusable content, preserve useful URLs or plan redirects, and validate the resulting forms and links.",
    },
  ],
  "odoo-api-development": [
    {
      title: "Can Odoo APIs connect to an existing CRM or commerce platform?",
      text: "Yes, where the systems expose suitable APIs and access is available. We first confirm authentication, data ownership, supported operations, frequency and recovery requirements.",
    },
  ],
  "odoo-version-upgrade": [
    {
      title: "How does an upgrade differ from an ERP migration?",
      text: "An upgrade moves an existing Odoo installation to a newer version. A broader migration may move data from another platform or redesign the operating model. Both require rehearsals and reconciliation, but compatibility work differs.",
    },
  ],
  "odoo-training-services": [
    {
      title: "Can training use our actual business workflows?",
      text: "Yes. Sessions can use agreed role-based scenarios in a suitable training environment. Sensitive data should be removed or access-controlled, and production changes should follow your approval process.",
    },
  ],
  "odoo-hosting-deployment": [
    {
      title: "Which hosting option should we choose for Odoo?",
      text: "The choice depends on custom modules, integrations, version support, data requirements and your capacity to operate the system. We assess these constraints before recommending a hosted or self-managed environment.",
    },
  ],
  "odoo-performance-optimization": [
    {
      title: "Can you guarantee a specific performance improvement?",
      text: "No fixed improvement is promised before diagnosis. We establish a baseline, identify bottlenecks, apply scoped changes and report the results of repeatable tests.",
    },
  ],
};
