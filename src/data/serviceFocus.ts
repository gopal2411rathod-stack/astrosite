import { additionalOdooFocus } from "./odooServices";
// Specific implementation concerns for each retained commercial search intent.
export const serviceFocus: Record<string, string[]> = {
  ...additionalOdooFocus,
  seo: [
    "Search visibility diagnosis|Review index coverage, crawl behavior and search intent to identify the issues limiting your existing website.",
    "Prioritized audit roadmap|Separate technical fixes, content gaps and measurement work into an actionable plan with clear ownership.",
    "Strategy and handover|Explain findings, define review checkpoints and track implementation progress without guaranteed ranking claims.",
  ],
  "odoo-development": [
    "Custom business modules|Model your entities, permissions and business rules in Python, with interfaces that fit daily operational tasks.",
    "Reports and portals|Scope QWeb documents, dashboards and secure self-service views against actual reporting and customer needs.",
    "Upgrade-aware extensions|Review module dependencies and test supported upgrade paths instead of modifying core behavior without a maintenance plan.",
  ],
  "odoo-consulting-services": [
    "Workflow assessment|Map current processes, stakeholders and reporting requirements to distinguish business problems from software configuration issues.",
    "Edition and module fit|Compare standard Odoo modules, licensing and required extensions before committing to a delivery roadmap.",
    "Implementation roadmap|Define milestones, data ownership, migration risks and acceptance criteria that your team can review.",
  ],
  "hire-odoo-developer": [
    "Skills and scope alignment|Discuss the Odoo version, module dependencies, integration stack and engineering responsibilities before assigning development work.",
    "Working with your team|Agree on code review, repository access, communication, sprint priorities and escalation paths.",
    "Continuity and documentation|Document customizations, test scenarios and handover requirements so your team can maintain the implementation.",
  ],
  "odoo-implementation-services": [
    "Module configuration|Map sales, purchasing, accounting and inventory processes to standard Odoo configuration before specifying custom modules.",
    "Data and cutover|Clean records, rehearse migration and reconcile balances and stock before an agreed launch window.",
    "User acceptance|Validate end-to-end business scenarios, train key users and document the support and adoption plan.",
  ],
  "odoo-migration-services": [
    "Compatibility review|Inventory custom modules, integrations and data models before selecting a target Odoo version.",
    "Migration rehearsal|Run transformations in staging, reconcile record counts and financial totals, and resolve exceptions before cutover.",
    "Recovery planning|Agree on backup verification, a rollback window and post-launch checks with the system owners.",
  ],
  "odoo-customization-services": [
    "Business rule extensions|Tailor approvals, computed fields, access rules and workflow transitions against documented requirements.",
    "Usability and documents|Adapt forms, portal views, dashboards and QWeb reports around the tasks your users perform.",
    "Regression and upgrades|Test custom behavior with standard module flows and document dependencies for future maintenance.",
  ],
  "odoo-custom-app-development": [
    "Module specification|Define the application data model, permissions and workflow boundaries before implementing the module.",
    "Odoo-native behavior|Integrate views, scheduled jobs, messaging and business rules with the modules your operation uses.",
    "Release packaging|Prepare installation steps, configuration, test data and upgrade considerations for your deployment environment.",
  ],
  "odoo-theme-development-services": [
    "Commerce and content layouts|Create responsive Odoo website sections, product pages and navigation around your content and buyer journeys.",
    "Brand consistency|Apply accessible typography, colors and reusable interface patterns within the selected Odoo theme structure.",
    "Compatibility checks|Review checkout, portal and content editing behavior across the target Odoo version and devices.",
  ],
  "odoo-multi-platform-integration": [
    "System-of-record mapping|Define ownership of customers, products, inventory and transactions before building API connections.",
    "Synchronization behavior|Agree on schedules, webhooks, validation, idempotency and exception handling for each connected platform.",
    "Monitoring and reconciliation|Make failed sync jobs visible and provide a way to reconcile records without creating duplicates.",
  ],
  "odoo-payment-method-development": [
    "Gateway suitability|Review supported countries, currencies, settlement behavior and the payment provider documentation.",
    "Payment lifecycle|Scope authorization, capture, refund and webhook flows with transaction matching in Odoo.",
    "Sandbox validation|Test failure states, repeated notifications and reconciliation using the provider sandbox before production.",
  ],
  "odoo-shipping-method-development": [
    "Carrier API fit|Assess carrier coverage, credentials and available rate, label and tracking interfaces.",
    "Order fulfillment|Map package data, service selection, shipment creation and tracking updates to warehouse workflows.",
    "Exception handling|Test address errors, unavailable rates, canceled labels and duplicate requests before rollout.",
  ],
  "odoo-saas-development": [
    "Tenant architecture|Define tenant isolation, configuration boundaries and data separation around the proposed business model.",
    "Subscriptions and onboarding|Plan provisioning, billing integration, entitlements and administrative workflows.",
    "Operations model|Document backup, upgrade, monitoring and support responsibilities across customer environments.",
  ],
  "odoo-mobile-app-development": [
    "Mobile task design|Prioritize the field, inventory or customer tasks that need a mobile interface.",
    "Odoo connectivity|Scope authenticated API access, permissions, synchronization and behavior when connectivity is interrupted.",
    "Device validation|Test supported screen sizes, operating systems and deployment requirements before release.",
  ],
  "odoo-support-maintenance-services": [
    "System review|Inventory versions, custom modules, hosting and integration dependencies before defining maintenance responsibilities.",
    "Issue and release handling|Agree on severity levels, communication, staging validation and production deployment procedures.",
    "Ongoing improvement|Prioritize bug fixes, upgrades, performance work and user requests within the agreed support scope.",
  ],
  "ai-chatbots": [
    "Grounded knowledge|Define approved sources, access rules and retrieval behavior so answers can be checked against business information.",
    "Escalation and handoff|Route uncertain or sensitive requests to a person and prevent unsupported actions.",
    "Evaluation and feedback|Test representative questions for usefulness, refusal behavior, privacy and cost before wider use.",
  ],
  "generative-ai": [
    "Task and model fit|Compare generation, retrieval and deterministic approaches against your workflow and data constraints.",
    "Application safeguards|Define prompts, source grounding, output validation and approval steps around consequential actions.",
    "Quality measurement|Evaluate realistic examples for factual reliability, latency and cost, with a review process for failures.",
  ],
  "machine-learning": [
    "Data readiness|Assess labels, coverage, missing values and permission to use the proposed training data.",
    "Model evaluation|Choose a baseline and meaningful validation split before comparing predictive models.",
    "Deployment lifecycle|Plan inference, monitoring, drift review and retraining responsibilities alongside the application integration.",
  ],
  "computer-vision": [
    "Image and task definition|Scope detection, classification or inspection using representative images from the intended operating environment.",
    "Annotation and evaluation|Define labeling rules and measure performance on separate examples, including difficult lighting and edge cases.",
    "Operational integration|Plan camera inputs, exception review, processing latency and retention of image data.",
  ],
  "nlp-solutions": [
    "Language workflow mapping|Define classification, extraction or search tasks and the languages and document formats involved.",
    "Evaluation examples|Build representative test sets for ambiguity, domain vocabulary and sensitive information.",
    "Integration and review|Return structured outputs with confidence checks and a route for human correction.",
  ],
  "workflow-automation": [
    "Process rules|Map triggers, approvals, deadlines and exceptions with the team that owns the workflow.",
    "Connected actions|Integrate existing applications with scoped access and clear audit records.",
    "Recovery and ownership|Define retry behavior, alerts and a responsible person for unresolved exceptions.",
  ],
  aws: [
    "Workload architecture|Scope AWS compute, networking, storage and identity around application needs and operational constraints.",
    "Migration and deployment|Plan environment setup, infrastructure configuration, test releases and recovery checkpoints.",
    "Cost and observability|Configure logs, budgets and backup policies with agreed ownership and review procedures.",
  ],
  "microsoft-azure": [
    "Azure architecture|Review subscription organization, identity, networking and application hosting requirements.",
    "Delivery and integration|Plan deployment pipelines, environment configuration and connections to existing Microsoft services.",
    "Operational readiness|Document monitoring, backup, access review and recovery responsibilities.",
  ],
  "google-cloud": [
    "Platform fit|Map application, data and integration requirements to appropriate Google Cloud services.",
    "Environments and delivery|Configure identity boundaries, networking, deployment automation and environment-specific settings.",
    "Monitoring and costs|Agree on logs, alerts, budgets, retention and recovery checks before wider rollout.",
  ],
  devops: [
    "Delivery assessment|Review the path from code change to production and identify manual steps and release risks.",
    "Pipeline implementation|Automate builds, tests and deployment gates with clear secret and environment handling.",
    "Operational handover|Document rollback, alerts, incident response and the responsibilities of application and platform teams.",
  ],
  kubernetes: [
    "Orchestration suitability|Assess whether workload size and team capacity justify Kubernetes operational complexity.",
    "Cluster and workload design|Scope namespaces, resource limits, secrets, ingress and deployment strategies.",
    "Production operations|Plan upgrades, monitoring, backup and recovery tests for the agreed cluster environment.",
  ],
  docker: [
    "Application packaging|Create repeatable container builds with clear dependencies and environment configuration.",
    "Local and delivery workflows|Align development containers and CI builds to reduce environment differences.",
    "Runtime readiness|Review image updates, non-root execution, health checks and persistent data handling.",
  ],
  "digital-marketing-services": [
    "Audience and channel fit|Map buying intent, content gaps and the channels relevant to your customers.",
    "Campaign coordination|Align content, landing pages, email and paid activity around a defined offer.",
    "Qualified inquiry measurement|Review consent-aware attribution and business outcomes rather than relying only on traffic volume.",
  ],
  "search-engine-optimization": [
    "Technical discovery|Review crawl access, canonical URLs, rendering, indexing signals and internal navigation.",
    "Intent and content mapping|Assign customer questions and commercial search intent to relevant, useful pages.",
    "Ongoing evaluation|Monitor Search Console and inquiry quality to prioritize changes without promising rankings.",
  ],
  "paid-advertising": [
    "Campaign structure|Align targeting, creative and landing pages with specific products or services.",
    "Conversion measurement|Define qualified conversion events and consent requirements before campaign activation.",
    "Budget review|Agree on spend limits, reporting and optimization decisions using observed results.",
  ],
  "google-ads": [
    "Search intent alignment|Separate relevant commercial queries, exclusions and landing page needs.",
    "Account and event setup|Review campaign structure, access, conversion definitions and consent-aware tagging.",
    "Performance review|Assess search terms, lead quality and spend against your business priorities.",
  ],
  "social-media-marketing": [
    "Audience and editorial planning|Define relevant channels, content themes and a sustainable publishing workflow.",
    "Creative and landing journeys|Connect platform content with clear next steps and useful destination pages.",
    "Reporting and iteration|Review engagement, qualified visits and inquiries with explicit attribution limitations.",
  ],
  "specialized-ecommerce-seo": [
    "Catalog architecture|Review product, category, faceted navigation and pagination behavior for crawl and intent alignment.",
    "Product information|Improve titles, descriptions, image alternatives and relevant structured data using actual product facts.",
    "Merchandising and measurement|Connect internal links and seasonal content with search demand and useful conversion reporting.",
  ],
  "email-marketing": [
    "Permission and audience planning|Review subscriber sources, preferences and segmentation before designing campaigns.",
    "Lifecycle journeys|Scope onboarding, follow-up and retention messages with clear triggers and exit conditions.",
    "Testing and reporting|Validate templates, links, deliverability signals and meaningful conversion events.",
  ],
  "content-marketing": [
    "Customer question research|Identify the decisions, comparisons and implementation questions buyers need answered.",
    "Editorial delivery|Create useful briefs and review technical claims, examples and source attribution.",
    "Distribution and improvement|Connect resources through internal links and assess engagement and inquiry relevance.",
  ],
  "conversion-rate-optimization": [
    "Journey diagnosis|Review acquisition intent, page clarity, form friction and available user evidence.",
    "Experiment planning|Prioritize testable hypotheses with meaningful conversion metrics and sufficient traffic.",
    "Implementation and review|Ship accessible changes, check event instrumentation and interpret results with uncertainty.",
  ],
  "brand-management": [
    "Brand foundations|Clarify positioning, customer needs, voice and the facts that support your claims.",
    "Experience consistency|Apply coherent messaging and visual rules across priority customer touchpoints.",
    "Governance|Document reusable assets, review responsibilities and publication standards.",
  ],
  "influencer-marketing": [
    "Partner relevance|Assess audience fit, channel context and the objectives of a proposed collaboration.",
    "Campaign scope|Agree on deliverables, review, disclosure responsibilities and destination journeys.",
    "Result evaluation|Review documented campaign activity and conversion signals without invented reach or outcomes.",
  ],
  analytics: [
    "Measurement design|Define business questions and event names before adding tracking scripts.",
    "Consent and data quality|Review privacy choices, duplicate events and the exclusion of personal information from analytics.",
    "Reporting and decisions|Connect acquisition and conversion views to practical improvement priorities.",
  ],
  "react-development": [
    "Interface architecture|Define component boundaries, state ownership and accessible interaction patterns.",
    "Application integration|Connect APIs, authentication and error handling with typed contracts.",
    "Delivery quality|Test important user journeys, bundle costs and responsive behavior before release.",
  ],
  "next-js-development": [
    "Rendering strategy|Choose static, server or interactive rendering according to content freshness and user needs.",
    "Application boundaries|Define routes, data access, authentication and caching behavior.",
    "Launch checks|Validate metadata, performance, error states and deployment configuration.",
  ],
  "laravel-development": [
    "Business application design|Map domain models, authorization, queues and administrative workflows.",
    "API and integration delivery|Scope validation, background jobs and connections with existing business systems.",
    "Operations planning|Define testing, migration, deployment and application maintenance procedures.",
  ],
  "php-development": [
    "Existing system assessment|Review the PHP version, framework, dependencies and hosting constraints.",
    "Feature and API implementation|Build validated server-side workflows with clear authorization and integration boundaries.",
    "Maintenance readiness|Test regressions and document environment requirements, upgrades and release procedures.",
  ],
  "node-js-development": [
    "Backend design|Define service boundaries, API contracts and data ownership.",
    "Asynchronous workflows|Scope queues, webhooks and external calls with timeout, retry and idempotency rules.",
    "Operational quality|Test permissions, resource limits, logging and deployment behavior.",
  ],
  "custom-website-development": [
    "Content and user journeys|Plan page structure around customer questions, important tasks and conversion paths.",
    "Responsive implementation|Build semantic, accessible layouts and reusable brand components.",
    "Search and delivery|Validate metadata, internal links, forms and performance in the deployment environment.",
  ],
  "cms-development": [
    "Content modeling|Define reusable content types, editorial roles and publication workflows.",
    "Authoring experience|Create clear fields, previews and media guidance for the people maintaining the site.",
    "Publishing architecture|Plan rendering, caching, redirects and integration with the chosen CMS.",
  ],
  "api-development": [
    "Contract design|Specify resources, validation, authentication and versioning around consumer needs.",
    "Reliability and security|Define access boundaries, pagination, limits, idempotency and failure responses.",
    "Developer handover|Provide documented examples, test coverage and deployment configuration.",
  ],
  "custom-software-development": [
    "Workflow-led product design|Define the operational problem, user roles and acceptance criteria for a useful first release.",
    "Enterprise platform engineering|Scope portals, business rules, data models and integration boundaries around your operation.",
    "Maintainable delivery|Plan testing, documentation, migration and ownership alongside implementation.",
  ],
  "ecommerce-development": [
    "Buyer and catalog design|Scope product variants, search, account access and checkout around how your customers purchase.",
    "Commerce integrations|Connect payments, tax, inventory and fulfillment using documented provider capabilities.",
    "Storefront readiness|Validate mobile purchasing, content, metadata and failure paths before launch.",
  ],
  "marketplace-development": [
    "Business model and vendor flow|Define seller onboarding, catalog approval and buyer interactions.",
    "Order and settlement rules|Scope split orders, commissions, refunds and payouts with the chosen payment provider.",
    "Platform governance|Plan moderation, access controls, reporting and operational support.",
  ],
  "erp-crm-development": [
    "Shared customer records|Define ownership and lifecycle stages across sales, service and finance.",
    "Operational workflows|Connect quotes, orders, invoices and follow-ups with clear permissions.",
    "Migration and adoption|Reconcile existing records, train users and document integrations and support.",
  ],
  "ai-automation": [
    "Workflow prioritization|Identify document, knowledge or coordination tasks with measurable manual effort and accessible data.",
    "Controlled AI integration|Scope retrieval, extraction or assistants with approved actions and human review.",
    "Evaluation and rollout|Test representative cases and compare quality, latency and operating cost before expanding.",
  ],
  "cloud-devops": [
    "Platform assessment|Review application workloads, deployment friction, access and recovery requirements.",
    "Automated delivery|Scope infrastructure, CI/CD pipelines and deployment gates around your team.",
    "Operations and resilience|Configure monitoring, backup checks and incident responsibilities without unsupported uptime promises.",
  ],
};
