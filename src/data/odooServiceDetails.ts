type Topic = { title: string; text: string };

export interface OdooServiceDetail {
  heading?: string;
  title?: string;
  description: string;
  overview: string;
  scope: [string, string][];
  delivery: [string, string][];
  example: string;
  faq: [string, string][];
  related: string[];
  references?: { title: string; href: string }[];
}

export const odooServiceDetails: Partial<Record<string, OdooServiceDetail>> = {
  "odoo-consulting-services": {
    title: "Odoo Consulting Services for ERP Planning",
    description: "Work with Hegrix Odoo consultants to assess ERP fit, compare apps and hosting, map data and integrations, and define a phased rollout or improvement roadmap.",
    overview: "Hegrix Technologies helps you decide where Odoo fits, what to tackle first and which assumptions need testing. We assess your workflows, data and systems, then turn the findings into a roadmap for a first rollout or an existing deployment.",
    scope: [
      ["Workflow and fit-gap analysis", "Trace representative transactions with the people who do the work. Assess standard Odoo behavior, configuration, process changes and any gaps that may need development."],
      ["Module, edition and hosting selection", "Map apps to workflows and compare Community and Enterprise, hosting options and subscription constraints. Check localization and confirm whether required addons can run in the target environment."],
      ["Integration and data readiness", "Identify the systems that own product, customer, order and financial records. Review sample exports, external identifiers, data quality and options for interfaces with retained systems."],
      ["Existing Odoo assessment", "Review installed apps, approvals, permissions, addons and workarounds. Separate problems that need configuration or training from issues that call for a deeper technical investigation."],
      ["Business case and project assumptions", "Document expected outcomes, scope constraints and factors that affect budget. Agree on measures your team can track, such as duplicate order entry or unresolved stock discrepancies."],
      ["Phased ERP roadmap", "Define the pilot, the dependencies that can block it, what can follow later and which business owners must approve each phase."],
    ],
    delivery: [
      ["Agree on the decisions to make", "Identify the business objective, decision-makers and systems in scope. Choose the questions that must be answered before buying, rolling out or expanding Odoo."],
      ["Map workflows and exceptions", "Trace ordinary transactions and exceptions with process owners. Capture where information changes hands, who approves it and which reports teams rely on."],
      ["Test fit against Odoo", "Walk through representative records in a suitable sandbox or demonstration environment. Record which requirements fit, which can be configured and which require further validation."],
      ["Compare options and dependencies", "Assess app, edition, hosting, integration and data choices. Assign an owner and a validation step to every decision that could affect go-live."],
      ["Prioritize the rollout or improvements", "Select a pilot, define success and agree which changes can wait. Identify the records, interfaces and business approvals needed for that first phase."],
      ["Hand over the assessment", "Review the fit-gap findings and roadmap with stakeholders. Document assumptions, unresolved questions and the next actions for the team that will implement the plan."],
    ],
    example: "A distributor using spreadsheets and a separate ledger could pilot quote-to-dispatch in one warehouse. The assessment would test partial deliveries and returns, verify how invoices reach the existing ledger and assign ownership for stock and financial records before recommending any wider rollout.",
    faq: [
      ["When should we hire an Odoo consultant?", "Bring in a consultant when you need to validate module fit, estimate the scope of a rollout, choose hosting or diagnose an existing workflow. An assessment is most useful while those decisions are still open."],
      ["What is an Odoo fit-gap analysis?", "It compares the business processes you need with what Odoo can support in the intended edition and environment. Each finding records a recommended approach, its owner and a test or decision needed to move forward."],
      ["Can we start consulting before choosing an edition?", "Yes. Start with workflows, required features, integrations and user roles. Use them to compare Community and Enterprise and confirm licensing and hosting constraints."],
      ["Do you advise on existing Odoo deployments?", "Yes. Bring examples of friction, such as repeated imports, failed order syncs or unclear approvals. The review checks configuration, process ownership and available evidence before recommending the next action."],
      ["How much do Odoo consulting services cost?", "The fee depends on workshop scope, stakeholder count, technical review and whether a prototype is needed. Compare that assessment fee separately from implementation, software licensing, hosting and support."],
      ["How long does an Odoo assessment take?", "The schedule depends on how many workflows need review, stakeholder availability, access to sample records and the depth of validation. Agree on those inputs and the required outputs before setting a delivery date."],
      ["How is consulting different from Odoo implementation?", "Consulting helps you choose what to build and how to phase the work. Implementation configures or extends the apps, migrates data, tests workflows, trains users and launches the agreed scope."],
      ["Can we keep our current accounting or store platform?", "Possibly. The assessment checks the available interfaces, record ownership and how both systems handle exceptions. A prototype can validate critical exchanges before committing to the integration."],
      ["What should we bring to a discovery session?", "Bring a workflow example, current systems, a list of pain points, sample reports and a sanitized data export if available. Include a business owner who can explain exceptions and confirm priorities."],
      ["Can our internal team use the roadmap?", "Yes. Agree on the handover format up front. The roadmap can include app choices, assumptions, decision owners, release dependencies and acceptance criteria for an internal or external delivery team."],
    ],
    related: ["odoo-implementation-services", "odoo-hosting-deployment", "odoo-customization-services"],
  },
  "odoo-development": {
    description: "Build custom Odoo modules, portals, reports and business workflows with Hegrix. Scope development, testing and upgrade dependencies around your Odoo setup.",
    overview: "Odoo development extends an existing Odoo installation with capabilities such as new module logic, approval flows and customer portals. Hegrix reviews the standard apps first, then designs the extension around your Odoo version, hosting model and security requirements.",
    scope: [
      ["Modules and business logic", "Extend models, validation rules and scheduled actions through addons. Specify how the code behaves for routine work and exceptions such as incomplete records or overlapping approvals."],
      ["Portals, reports and interfaces", "Build views, printable outputs and portal actions around the tasks each role performs. Check what internal, portal and public users can see and change."],
      ["Tests and maintainable extensions", "Document addon dependencies and cover important business rules with automated tests where practical. Record version-specific behavior and deployment steps for the team maintaining the code."],
    ],
    delivery: [
      ["Review the current setup", "Identify installed modules, base version and code that already touches the workflow. Confirm whether the hosting environment can run the proposed addon."],
      ["Demo a working increment", "Implement a representative scenario in a development environment and review it with a process owner before expanding the scope."],
      ["Release from staging", "Check access rules and existing workflows against representative records, then agree on deployment and rollback steps."],
    ],
    example: "A wholesaler could add a credit review queue that sends high-risk orders to finance, stores the reviewer’s decision and releases approved orders back into fulfillment.",
    faq: [
      ["When do we need custom Odoo development?", "Consider development when a business rule or interface cannot be supported cleanly with available configuration. Examples include multi-step eligibility logic and custom portal actions."],
      ["Can Hegrix extend our existing Odoo modules?", "Yes. Start with an inventory of addons and a review of the modules involved. The work depends on source access, compatibility and the current quality of the code."],
      ["How is Odoo development priced?", "Effort depends on workflow complexity, affected modules, version and hosting constraints, and the coverage needed for testing and rollout."],
    ],
    related: ["odoo-customization-services", "odoo-custom-app-development", "odoo-erp-development"],
  },
  "odoo-erp-development": {
    description: "Engineer Odoo ERP workflows across sales, purchasing, inventory and finance. Hegrix designs the data, controls and modules that connect each department.",
    overview: "Hegrix develops Odoo ERP workflows that span multiple departments. We define how transactions move between sales, procurement, inventory and finance, then build the extensions and controls needed to keep each handoff auditable.",
    scope: [
      ["Order-to-cash and procure-to-pay", "Map quotations, sales orders, stock moves and customer invoices alongside purchase orders, receipts and vendor bills. Decide when documents should be generated and who can correct them."],
      ["Shared records and company boundaries", "Plan product, vendor and customer masters, units of measure and ownership by company or warehouse. Validate company-specific access and intercompany transactions when they are in scope."],
      ["Management reporting and controls", "Define margin, inventory and order status from agreed source records. Include approval thresholds, exception queues and reconciliation checks where decisions cross departments."],
    ],
    delivery: [
      ["Trace an entire transaction", "Walk an actual order through fulfillment and posting, then repeat with a cancellation, backorder or return."],
      ["Build the smallest complete flow", "Configure native modules first and add extensions where needed. Run the pilot with realistic records and user permissions."],
      ["Reconcile decisions and totals", "Have operations and finance compare sales, stock and accounting outcomes against expected results before release."],
    ],
    example: "A multi-warehouse distributor could route a sales order to an eligible warehouse, purchase the shortage and make partial shipments visible to customer service and finance.",
    faq: [
      ["How is Odoo ERP development different from implementation?", "ERP development builds or extends the logic connecting departments. Implementation covers the wider rollout, including configuration, data loading, training and go-live. A rollout can include both."],
      ["Can we keep our accounting platform?", "Yes, if the integration can preserve the required financial controls. Specify which system owns invoices, taxes, payments and adjustments, and how the teams reconcile records."],
      ["What makes an ERP development project larger?", "Multiple companies, warehouse rules, accounting localizations, historical data requirements and cross-system dependencies all increase the design and acceptance effort."],
    ],
    related: ["odoo-development", "odoo-implementation-services", "odoo-multi-platform-integration"],
  },
  "odoo-implementation-services": {
    title: "Odoo Implementation Services for ERP Rollouts",
    description: "Implement Odoo ERP with Hegrix. Plan your rollout, configure apps, migrate and reconcile data, train users and rehearse a controlled cutover before go-live.",
    overview: "Hegrix Technologies helps you roll out Odoo ERP across sales, purchasing, inventory and finance. We configure the apps, prepare your data and rehearse critical workflows with your team before go-live.",
    scope: [
      ["Requirements and ERP planning", "Interview process owners, trace representative transactions and run a fit-gap assessment. Agree on apps, edition, hosting, release boundaries and acceptance criteria."],
      ["ERP setup and configuration", "Set up companies, warehouses, approval paths, document sequences and role-based access. Confirm accounting and localization choices with the finance team."],
      ["Customization and integration", "Scope gaps that require custom development. For retained systems, identify who owns shared records, when they synchronize and who resolves failed exchanges."],
      ["Data migration and reconciliation", "Map customers, products and other master data, then agree on open orders, opening balances and history. Validate a trial load against agreed source counts and totals."],
      ["Testing and training", "Have users test workflows and exceptions with their own roles. Use the same scenarios to train users and document the steps administrators need to support them."],
      ["Deployment and go-live support", "Rehearse the production cutover, agree on decision owners and launch checks, and triage early issues with the people accountable for each workflow."],
    ],
    delivery: [
      ["Discover how work moves", "Walk through quotes, purchase orders, stock movements and invoices with process owners. Capture exception paths such as partial deliveries and returns."],
      ["Design the first release", "Confirm app dependencies, edition and hosting, system ownership and pilot boundaries. Assign business owners to the decisions and agree on what each must approve."],
      ["Configure and demonstrate", "Set up a test environment and demonstrate complete transactions with realistic records. Build agreed extensions and interfaces after validating the standard workflow."],
      ["Rehearse data migration", "Clean and load records in dependency order. Use stable source identifiers to retain relationships, investigate rejected rows and reconcile closing and opening positions where applicable."],
      ["Test and train by role", "Have buyers, warehouse staff and finance users test their own tasks, including exceptions and access restrictions. Record defects and launch blockers, then train users on approved workflows."],
      ["Cut over and verify", "Confirm the freeze, final extraction and rehearsal timings. Load the approved data set and check balances, open items, integration queues and critical transactions before releasing access."],
      ["Stabilize and hand over", "Triage early issues, resolve launch blockers and hand over operating guides, monitoring responsibilities and a backlog for the next release."],
    ],
    example: "A wholesale distributor could pilot Sales, Inventory and Invoicing in one warehouse. The acceptance test follows a quote through stock reservation, partial shipment, a backorder and invoicing. The team reconciles stock by location and confirms how credit notes and returns will be handled before adding another warehouse.",
    faq: [
      ["How long does an Odoo implementation take?", "The schedule depends on the first release scope, data readiness, integrations and the time available for business testing. Set a target after reviewing a representative workflow and completing a migration rehearsal before committing to a cutover date."],
      ["How much does Odoo implementation cost?", "Project fees depend on configuration, migration, development, integration, training and rollout effort. Request a scope-based estimate that lists software subscriptions, hosting and ongoing support separately."],
      ["Which Odoo modules should we implement first?", "Start with the smallest set that completes an essential business process. A distributor may prioritize Sales, Purchase and Inventory, then add accounting or connect the existing ledger once the financial handoff is defined."],
      ["Can we implement Odoo in phases?", "Yes. Roll out by workflow, site or company when it is clear where shared records are maintained during the transition. Define a reconciliation procedure for each handoff between Odoo and existing systems."],
      ["How do Odoo implementation and customization differ?", "Implementation prepares Odoo for operational use through app configuration, data migration, testing, training and launch. Customization adapts specific fields, reports, screens or business rules and can form part of a rollout."],
      ["What data should we migrate to Odoo?", "Prioritize active master records, open transactions and balances needed on day one. Decide which older records to import and how users will access archived data, then confirm counts and totals after a trial load."],
      ["Can we keep our current accounting or eCommerce software?", "Yes, when the systems expose the required interfaces. Identify the source of truth for orders, products, stock, invoices and payments, and test reconciliation and recovery from failed updates."],
      ["How do we choose an Odoo implementation company?", "Ask the Odoo implementation partner or consultancy to demonstrate one of your workflows and explain its assumptions. Review who owns migration, user testing and cutover, and ask how licensing, change requests and support will be handled."],
      ["What should we prepare before an implementation kickoff?", "Bring a current workflow, sample data exports, a list of connected systems and named process owners. List the transactions and reports your team needs on the first day of operation."],
      ["What happens after Odoo goes live?", "The project team verifies critical workflows, triages incidents and hands over operating documentation and support ownership. Agree on the stabilization window and escalation route before launch."],
    ],
    related: ["odoo-consulting-services", "odoo-migration-services", "odoo-training-services"],
  },
  "hire-odoo-developer": {
    heading: "Hire an Odoo Developer",
    title: "Hire an Odoo Developer for Modules & Integrations",
    description: "Work with a Hegrix Odoo developer for addons, workflow fixes and integrations. Define the backlog, review process, access and delivery milestones.",
    overview: "Hire an Odoo developer through Hegrix when your team has a backlog that needs hands-on work in Odoo. Start with a defined module, integration or defect, then agree who owns requirements, reviews, deployment and ongoing maintenance.",
    scope: [
      ["Addons and inherited modules", "Review existing Python models, XML views and access rules before changing them. Scope new business logic with the person who owns the process."],
      ["Integrations and production fixes", "Investigate failures with redacted request samples and reproducible steps. Implement a fix in staging and verify error handling, permissions and dependent workflows."],
      ["Working with your repository and team", "Agree on branch rules, review expectations, documentation and test data. Keep requirements, decisions and release notes accessible to the team taking ownership."],
    ],
    delivery: [
      ["Match skills to a first task", "Share the Odoo version, addon list and expected result. Identify whether the work is primarily backend, website, integration or troubleshooting."],
      ["Start with a reviewable milestone", "Agree on access, communication and acceptance criteria, then deliver a change your team can review and test."],
      ["Agree on ongoing ownership", "Review the result and document release steps, known dependencies and who maintains the change after handover."],
    ],
    example: "An internal ERP team could give a developer a backlog of invoice report fixes and carrier integration defects, releasing changes through its existing pull-request and staging process.",
    faq: [
      ["Can an Odoo developer work with our in-house team?", "Yes. Agree on how work is assigned, who reviews code, which environment is used for testing and who approves releases before work begins."],
      ["Can we start with one issue or a small project?", "Yes. A reproducible defect or a well-scoped feature can serve as the first milestone. Provide the expected result and known dependencies for an estimate."],
      ["What determines the cost of hiring an Odoo developer?", "The skills needed, amount of work, availability expectations and condition of the existing code affect pricing. Review whether the backlog or the required availability should drive the engagement."],
    ],
    related: ["odoo-development", "odoo-api-development", "odoo-support-maintenance-services"],
  },
  "odoo-customization-services": {
    description: "Customize Odoo fields, reports, approvals, and business rules with Hegrix. Compare Odoo Studio and custom modules, then request a scoped estimate.",
    overview: "Hegrix customizes Odoo Sales, Purchase, Inventory, and other apps around the way your team works. We review your Odoo version, hosting, and existing changes before choosing standard settings, Odoo Studio, or a custom module.",
    scope: [
      ["Fields, forms and approvals", "Change what users capture or review in apps such as Sales, Purchase and Inventory. Define when fields are required, who can approve and how exceptions are escalated."],
      ["Reports and documents", "Adapt quotations, invoices and operational reports to include required fields, grouping and language. Validate output for different companies, users and transaction types."],
      ["Inventory and fulfillment", "Adjust how warehouse users capture lot or serial details, handle partial shipments, or flag orders that need review before dispatch. Test transfers and returns alongside the normal delivery flow."],
      ["Existing customizations", "Audit inherited views, Studio changes and installed third-party addons before extending them. Identify overlapping rules, dependencies and any changes that need to be carried forward during an upgrade."],
      ["Permissions and upgrade impact", "Check server-side permissions for sensitive actions and keep an inventory of custom fields, views and dependencies. Agree on who owns future updates."],
    ],
    delivery: [
      ["Document the changed behavior", "Show the existing workflow, the desired outcome and examples of exceptions to the rule."],
      ["Choose the extension method", "Try configuration first, then assess Studio or a version-controlled addon against complexity, hosting and maintainability."],
      ["Test by role", "Run acceptance scenarios using the permissions of real users, including attempted access by the wrong role and unexpected workflow states."],
      ["Release and hand over", "Agree on a deployment window and rollback plan. Document changed behavior, dependencies and acceptance scenarios. For custom code, hand over the module source and deployment instructions."],
    ],
    example: "Consider a purchasing team that requires a second approval above a threshold that varies by company. A buyer submits the order, an authorized approver reviews it, and Odoo records the decision before confirmation. In staging, we would test values below and at the threshold, edits to an approved order, and attempts to confirm from an unauthorized account. That test set helps determine whether standard approvals cover the requirement or a custom rule is needed.",
    references: [
      { title: "Odoo Studio documentation", href: "https://www.odoo.com/documentation/19.0/applications/studio.html" },
      { title: "Odoo hosting and plan details", href: "https://www.odoo.com/pricing" },
    ],
    faq: [
      ["When should we use Odoo Studio?", "Where Studio is available, consider it for fields, views and supported automations. Requirements involving reusable business logic, external interfaces or complex validations may call for a custom addon."],
      ["Where can we run a custom Python addon?", "Evaluate Odoo.sh or self-hosting for custom Python code. For Odoo Online, check whether supported configuration or Studio can meet the requirement."],
      ["Will customization affect a future upgrade?", "It can. Track inherited views, model changes and dependencies, then test them in a copy of the target version. The impact depends on how the changes were implemented."],
      ["Can you customize an Odoo system that is already live?", "Yes. Start by reviewing installed modules, existing Studio changes and a sample workflow. Reproduce the workflow in staging and run acceptance checks there before scheduling a production release."],
      ["What should I share for a customization estimate?", "Share your Odoo version and edition, hosting type, affected apps, an example transaction, and the expected behavior. Screenshots and examples of exceptions help define the scope and test cases."],
    ],
    related: ["odoo-development", "odoo-custom-app-development", "odoo-version-upgrade"],
  },
  "odoo-custom-app-development": {
    description: "Develop a standalone Odoo addon with its own records, workflows, permissions and reports. Hegrix scopes the app, tests and release for your Odoo version.",
    overview: "Hegrix builds custom Odoo apps when a business process needs its own records, states and user interface. The app lives within your Odoo environment and can use existing contacts, products or transactions where the scope calls for it.",
    scope: [
      ["Data model and workflow", "Design records, relationships, status transitions and validation rules. Define which system owns each record and when an activity or related document is created."],
      ["User experience and access", "Build menus, list and form views, reports and role-based actions. Specify what each group can read, create, update or delete."],
      ["Packaging and lifecycle", "Declare dependencies and test installation, updates and any required data changes. Document the module configuration and maintenance path."],
    ],
    delivery: [
      ["Define an end-to-end scenario", "Capture the inputs, expected records and business outcome of a representative case."],
      ["Build and test an installable addon", "Implement models, views and security in a test database. Check valid transitions, unauthorized actions and interactions with existing modules."],
      ["Release with module documentation", "Record dependencies, user workflows and deployment steps. Verify install or update behavior in the target environment."],
    ],
    example: "A service company could build an equipment inspection app with checklists, photo attachments, review status and corrective work linked to customer records.",
    faq: [
      ["When is a custom Odoo app a good fit?", "Choose a dedicated app when the workflow needs its own records, permissions or lifecycle. A small change to an existing Sales or Inventory form usually fits a customization engagement."],
      ["Can a custom app use existing Odoo records?", "Yes. A module can link to customers, products, invoices or other installed models. Declare dependencies and test how the links behave when records are archived or access changes."],
      ["How is an Odoo app estimate prepared?", "The main inputs are screens, states, roles, dependencies, reports and integration points. A walkthrough of one complete scenario helps identify what belongs in the first release."],
    ],
    related: ["odoo-customization-services", "odoo-development", "odoo-hosting-deployment"],
  },
  "odoo-theme-development-services": {
    description: "Build a responsive Odoo website or eCommerce theme with reusable snippets, consistent templates and a clear handover for editors and maintainers.",
    overview: "Hegrix develops Odoo themes for websites, stores and portals that need a consistent visual system. We translate brand and content requirements into reusable templates and editable components, then test the layouts in the Odoo version that will run them.",
    scope: [
      ["Templates and design tokens", "Define typography, spacing and navigation, then apply them to the agreed page types. Test representative content lengths, product images and form states."],
      ["Editable website snippets", "Create reusable blocks for sections such as product highlights or FAQs. Define which styling choices editors can safely change in the website builder."],
      ["Accessibility and theme performance", "Check keyboard navigation, contrast and mobile layouts. Review asset size, image behavior and compatibility with installed website and shop modules."],
    ],
    delivery: [
      ["Audit the active theme and templates", "Identify which existing website, shop or portal views the new theme will inherit and which content needs cleanup."],
      ["Build and validate shared components", "Test a representative set of pages, including error states and long content, at mobile and desktop widths."],
      ["Train editors and document changes", "Show how to use snippets safely and document inherited templates, dependencies and release steps."],
    ],
    example: "An Odoo store could introduce a new product page template with responsive specification tables and an editor-managed delivery information block.",
    faq: [
      ["Does theme development include a complete Odoo website?", "Theme work covers presentation and reusable components. Scope page content, information architecture, lead capture, redirects and domain launch through website development."],
      ["Can editors change pages after launch?", "Yes, for the blocks and controls exposed in the website builder. Confirm which sections must remain editable and test those tasks during handover."],
      ["Can a theme be reused after an Odoo upgrade?", "It depends on inherited templates, styles and scripts. Test the theme on the target version and update any components that rely on changed markup or assets."],
    ],
    related: ["odoo-website-development", "odoo-ecommerce-development", "odoo-version-upgrade"],
  },
  "odoo-website-development": {
    description: "Build or migrate an Odoo website with editable pages, CRM lead capture, responsive layouts and a launch plan for redirects, metadata and indexing.",
    overview: "Hegrix develops Odoo websites for teams that want to publish content and route enquiries into their business workflow. The scope can cover site structure, reusable content blocks, accessible forms and migration from an existing website.",
    scope: [
      ["Page architecture and editor workflows", "Plan navigation and page types, then build reusable sections for services, resources and contact pages. Set ownership and editing permissions."],
      ["Enquiry forms and CRM handoff", "Decide which fields to collect, where enquiries go and what confirmation visitors receive. Test assignment rules, notifications and failed submissions."],
      ["Website migration and technical SEO", "Inventory existing URLs and map them to the relevant new pages. Verify redirect behavior, titles, descriptions, canonical URLs, sitemap entries and staging index controls before launch."],
    ],
    delivery: [
      ["Inventory the site and enquiry paths", "Identify priority pages, incoming links and forms. Agree on which content should be migrated, merged or retired."],
      ["Build and test page types", "Review templates with real content and test keyboard use, mobile layout and form delivery into CRM."],
      ["Launch and verify discovery", "Check production redirects, sitemap, canonical paths and robots settings. Verify working forms after the domain switch."],
    ],
    example: "A B2B manufacturer could move its service pages into Odoo Website and route quote requests to the relevant sales team based on the product family selected.",
    faq: [
      ["Can we move our existing website into Odoo?", "Yes. Scope page inventory, media, redirects and forms separately. A migration may require rebuilding page layouts inside Odoo and preserving destination URLs that visitors already use."],
      ["Can an Odoo website send leads to Odoo CRM?", "Yes, with appropriate apps and form configuration. Test which form submissions create leads, how they are assigned and what happens when data is incomplete."],
      ["What affects the cost of an Odoo website?", "Page and template count, content migration, languages, redirects, forms and editor controls all affect scope. Agree on which content the project team will provide."],
    ],
    related: ["odoo-theme-development-services", "odoo-ecommerce-development", "odoo-multi-platform-integration"],
  },
  "odoo-ecommerce-development": {
    description: "Build an Odoo eCommerce store with connected products, pricing, checkout, inventory and fulfillment. Hegrix tests how orders move from cart to dispatch.",
    overview: "Hegrix builds Odoo eCommerce stores around the full order lifecycle. We scope storefront and checkout behavior together with the staff workflows for inventory, payment, fulfillment and returns.",
    scope: [
      ["Catalog, variants and pricing", "Design categories, attributes and SKU rules. Where applicable, configure pricelists by market or customer group and check how those prices appear on the product page and in the cart."],
      ["Checkout, payment and delivery", "Set shipping methods, payment providers and confirmation behavior for the target markets. Test expired carts, declined payments, out-of-stock products and missing shipping rates."],
      ["Inventory, fulfillment and returns", "Decide where available stock comes from and when it is reserved. Trace confirmed orders through picking, partial shipments, returns and credit or refund handling."],
    ],
    delivery: [
      ["Map the buying and fulfillment journeys", "Use representative products, delivery zones and customer groups to define pricing, availability and checkout requirements."],
      ["Configure the store and test edge cases", "Run sandbox orders with realistic catalog data and verify the resulting Odoo sales, stock and payment records."],
      ["Launch with trading checks", "Verify production provider settings, URL redirects where applicable and storefront access. Confirm how staff will monitor and resolve early order exceptions."],
    ],
    example: "A wholesaler could assign approved trade buyers their own pricelists, show availability from an agreed warehouse and send confirmed orders into its regular picking process.",
    faq: [
      ["Can an Odoo store share stock and orders with Odoo ERP?", "Yes. Odoo eCommerce can work with the same product and sales records as the ERP. Which quantities customers see and when stock is reserved depend on the inventory configuration and connected systems."],
      ["Can Odoo support B2B customer pricing?", "Odoo pricelists can support customer-specific pricing scenarios. Validate account assignment, currency, tax treatment, minimum quantities and access before publishing the store."],
      ["Can we migrate an existing online store?", "Yes. Review product variants, customer data, order history, URLs and payment dependencies. Decide which records need to move and which can remain available in an archive."],
    ],
    related: ["odoo-website-development", "odoo-payment-method-development", "odoo-shipping-method-development"],
    references: [{ title: "Odoo eCommerce pricelists", href: "https://www.odoo.com/documentation/19.0/applications/websites/ecommerce/configuration/prices.html" }],
  },
  "odoo-mobile-app-development": {
    description: "Build Odoo-connected mobile apps for field service, warehouse scanning and customer workflows. Scope devices, offline behavior, sync and permissions.",
    overview: "Hegrix develops mobile experiences connected to Odoo for work such as scanning stock, completing field jobs and submitting customer requests. We compare the standard Odoo experience with a tailored app based on device features, connectivity and who needs access.",
    scope: [
      ["Task-focused mobile screens", "Design around actions users need on site, such as scanning a barcode, attaching a photo or signing off a job. Use role-specific permissions and validate against actual devices."],
      ["Offline capture and synchronization", "Decide which records are available offline, what devices may store and how queued updates are replayed. Define conflict rules when the same record changes in Odoo."],
      ["API, authentication and device rollout", "Plan sessions, access revocation and file uploads. Verify app behavior across supported devices and agree how updates reach users."],
    ],
    delivery: [
      ["Observe the workflow on location", "Identify device constraints, scanning needs, interruptions and places with unreliable connectivity."],
      ["Pilot on real devices", "Measure whether users can complete the task with sample records. Test reconnects, duplicate submissions, large uploads and expired credentials."],
      ["Roll out and monitor sync", "Document installation and support steps, then set up a way to review failed or conflicting updates."],
    ],
    example: "A field technician could record meter readings and photos while offline and submit the job report to Odoo after reconnecting, with failed uploads kept visible for retry.",
    faq: [
      ["Do we need a custom app if Odoo already has mobile access?", "Try the standard mobile experience with representative users first. A tailored app may fit workflows that need device-specific behavior, a simplified interface or offline data capture."],
      ["Can an Odoo-connected app work offline?", "Yes, if offline support is designed for the selected actions. Define local storage, stale data handling, synchronization and conflict resolution as part of the scope."],
      ["What changes the cost of mobile development?", "Platform count, device and scanner support, offline requirements, authentication and the number of Odoo actions affect the estimate."],
    ],
    related: ["odoo-api-development", "odoo-custom-app-development", "odoo-multi-platform-integration"],
  },
  "odoo-multi-platform-integration": {
    description: "Connect Odoo with CRM, eCommerce, marketplaces, accounting and other systems. Hegrix defines record ownership, sync rules and reconciliation.",
    overview: "Hegrix integrates Odoo with the other platforms your business uses. For each shared record, we define where it originates, what can change it and how teams detect and resolve inconsistencies when an exchange fails.",
    scope: [
      ["Record ownership and mapping", "Assign an authoritative source for contacts, SKUs, stock, orders and financial records. Map statuses, currencies and units, and define how existing records are matched."],
      ["Synchronization design", "Choose scheduled batches or event-driven updates according to latency and volume. Define deduplication, retry rules and what happens when events arrive out of order."],
      ["Monitoring and reconciliation", "Record failed exchanges with traceable identifiers. Add exception review and reconciliation for records such as inventory balances, invoices and marketplace orders."],
    ],
    delivery: [
      ["Map platforms and transaction flows", "Gather example payloads, API limits and credentials for test environments. Identify which interfaces block other workflows."],
      ["Build and test the connector", "Validate creation, updates and cancellation, then simulate repeats, timeouts and rejected records."],
      ["Reconcile and hand over", "Compare totals and sample records across platforms. Document alerting, replay steps and owners for each interface."],
    ],
    example: "A retailer could send marketplace orders to Odoo while publishing available stock back to the storefront. Reconciliation would flag cancelled orders or stock changes that failed to sync.",
    faq: [
      ["Can Odoo integrate with our existing commerce or CRM system?", "It depends on API access and the objects and actions the other platform exposes. Review sample records and checkout or sales exceptions before committing to the connector."],
      ["Should we sync Odoo data in real time?", "Use event-based updates when the business needs a quick response, such as stock availability at checkout. Batch sync can suit reporting or other workflows that tolerate delay."],
      ["Can we avoid duplicate records during retries?", "Stable external identifiers, idempotent processing and reconciliation help prevent duplicate transactions and surface records that need manual review."],
    ],
    related: ["odoo-api-development", "odoo-erp-development", "odoo-ecommerce-development"],
  },
  "odoo-api-development": {
    description: "Develop Odoo APIs and connectors with version-aware endpoints, scoped credentials, validated payloads, retries and integration documentation.",
    overview: "Hegrix designs Odoo API integrations for applications that need to read or update ERP records. We define the supported operations, data contract and access rules, then test how the interface behaves when a request is invalid, duplicate or interrupted.",
    scope: [
      ["API selection and version compatibility", "Review the deployed Odoo version and hosting before choosing an interface. Odoo 19 introduced JSON-2, while older deployments may expose XML-RPC or JSON-RPC."],
      ["Data contract and access control", "Define models, fields, validation and error responses. Use a dedicated integration user where appropriate, with the minimum access needed for the job."],
      ["Retries, monitoring and handover", "Document timeouts and retryable errors. Use stable external IDs or idempotency controls for writes, and provide example requests and a way to investigate failures."],
    ],
    delivery: [
      ["Confirm API availability", "Check the subscription, endpoints, expected traffic and permissions. On Odoo Online, Odoo documents external API access for its Custom plan."],
      ["Test the contract in a sandbox", "Cover valid and malformed payloads, expired credentials, retry behavior and repeated writes."],
      ["Release with integration documentation", "Provide example requests, field mappings, credential rotation steps and a process for monitoring failed exchanges."],
    ],
    example: "A service portal could submit approved requests to Odoo through a scoped account. An external request ID would let the integration identify an existing record if the portal needed to retry.",
    faq: [
      ["What is the Odoo JSON-2 API?", "JSON-2 is an external API introduced in Odoo 19. It exposes selected model methods over HTTP and applies Odoo access rights, record rules and field permissions."],
      ["Can one Odoo API design work on every version?", "Check interface availability and behavior for each target version and hosting setup. For an older connector, inventory existing RPC calls and test their replacements before upgrading."],
      ["When is a custom endpoint useful?", "Consider a custom endpoint when an integration needs a stable workflow-level operation or a narrower data contract than the available methods expose. Confirm custom code is supported on the host."],
    ],
    related: ["odoo-multi-platform-integration", "odoo-version-upgrade", "odoo-hosting-deployment"],
    references: [
      { title: "Odoo 19 external JSON-2 API", href: "https://www.odoo.com/documentation/19.0/developer/reference/external_api.html" },
      { title: "Odoo 19 external RPC API", href: "https://www.odoo.com/documentation/19.0/developer/reference/external_rpc_api.html" },
    ],
  },
  "odoo-payment-method-development": {
    heading: "Odoo Payment Gateway Integration",
    description: "Integrate a payment gateway with Odoo checkout or invoicing. Hegrix tests payment flows, provider callbacks, refunds and settlement reconciliation.",
    overview: "Hegrix integrates payment providers with Odoo for checkout, customer portals and invoice payment workflows. We check existing provider support, then scope any configuration or custom connector required for your markets and transaction types.",
    scope: [
      ["Provider fit and payment flow", "Confirm supported currencies, payment methods and authorization or capture behavior. Choose the appropriate hosted or embedded flow with your payment provider."],
      ["Transaction states and callbacks", "Map provider events to Odoo transaction states and validate callback authenticity. Handle duplicate and delayed notifications so a single payment is recorded once."],
      ["Refunds and reconciliation", "Scope full and partial refunds where supported. Tie provider transaction references to invoices and settlement reports, and define how staff review unmatched payments."],
    ],
    delivery: [
      ["Review provider and business requirements", "Gather provider documentation, sandbox access and accepted currencies. Define the expected response for declines, cancellation and delayed confirmation."],
      ["Run sandbox transaction scenarios", "Test successful and failed payments, duplicate callbacks, refunds and reconciliation using provider sandbox credentials."],
      ["Verify the live configuration", "Confirm production credentials and callback endpoints. Agree on how staff investigate transaction exceptions and escalate provider issues."],
    ],
    example: "A B2B portal could let customers pay posted invoices through a provider’s hosted checkout and match completed payments back to the invoice using its transaction reference.",
    faq: [
      ["Can Hegrix connect a gateway that Odoo does not include?", "Potentially. Review the gateway API, callback security, sandbox access and the hosting environment’s ability to run custom modules before confirming feasibility."],
      ["Can we support refunds and partial captures?", "These flows depend on the provider and the integration scope. Verify each required operation in a sandbox and agree how the resulting records should be reconciled."],
      ["What do you need to estimate a payment integration?", "Share the provider name, Odoo version, checkout or invoice flow, currencies and required transaction types. Redacted examples are sufficient for initial review."],
    ],
    related: ["odoo-ecommerce-development", "odoo-api-development", "odoo-multi-platform-integration"],
  },
  "odoo-shipping-method-development": {
    heading: "Odoo Shipping & Carrier Integration",
    description: "Connect Odoo to shipping carriers for rates, labels and tracking. Hegrix tests packaging rules, split shipments and delivery exceptions.",
    overview: "Hegrix connects Odoo order and warehouse workflows to carrier or shipping-platform APIs. We determine when a rate is requested, how labels are generated and how staff handle tracking, cancellations and failed carrier requests.",
    scope: [
      ["Rates and packaging", "Map service levels, origins, delivery zones, dimensions and weights. Define how to handle unavailable rates or missing package data during checkout or fulfillment."],
      ["Labels and tracking", "Connect confirmed shipments to label requests and tracking updates. Plan behavior for duplicate requests, voids, multi-package orders and split shipments."],
      ["Warehouse exception handling", "Give staff a way to correct addresses, retry failed requests and reconcile shipments with carrier records. Include returns where supported and agreed."],
    ],
    delivery: [
      ["Review carrier coverage", "Confirm accounts, available services and sandbox access. Collect representative parcels, destinations and shipment exceptions."],
      ["Test from rate to delivery update", "Validate the selected rate, label contents and tracking reference. Repeat for failed labels, partial shipments and cancellations."],
      ["Pilot at a shipping station", "Check printer format, barcode readability and operator permissions. Document how to handle errors with the carrier or support team."],
    ],
    example: "A warehouse could request rates from two carriers, generate a label at packing and publish the tracking number to the order, with separate records for packages sent on different days.",
    faq: [
      ["Can Odoo connect to multiple shipping carriers?", "Yes, where the carriers or a shipping platform expose the required services. Define how to select a carrier and what happens when its rate or label service is unavailable."],
      ["Can the integration generate labels for split shipments?", "Yes, if the carrier interface and Odoo workflow support the required package or shipment records. Test how partial deliveries affect label creation, tracking and charges."],
      ["What determines the scope of a carrier connector?", "Carrier count, services, rate rules, packaging logic, label formats and special workflows such as returns or international shipments determine the integration effort."],
    ],
    related: ["odoo-ecommerce-development", "odoo-api-development", "odoo-erp-development"],
  },
  "odoo-saas-development": {
    description: "Design an Odoo-based SaaS platform with tenant provisioning, access boundaries, onboarding, subscriptions and a release plan for customer environments.",
    overview: "Hegrix develops Odoo-based SaaS platforms for teams offering a repeatable workflow to multiple customers. We define how customers are provisioned, how their records stay isolated and how the product handles billing, releases and account closure.",
    scope: [
      ["Tenant architecture and data isolation", "Compare database-per-tenant and shared deployments against isolation, customization and operational cost. Define administrative access, backup ownership and restore boundaries."],
      ["Onboarding and subscriptions", "Map provisioning, plan changes, access entitlements and account closure. Coordinate billing events with provisioning so failed or repeated events can be resolved."],
      ["Release operations", "Plan staged deployments and version compatibility across customer environments. Document backup, restore and support procedures for tenant-specific incidents."],
    ],
    delivery: [
      ["Define the tenant lifecycle", "Document customer roles, signup, billing, data export and offboarding. Confirm licensing and hosting requirements for the product model."],
      ["Build and test with sample tenants", "Exercise provisioning, authorization and billing events. Verify that each tenant can reach only the records and features it is entitled to use."],
      ["Pilot releases before onboarding", "Rehearse a deployment and restore, then confirm the support team can identify affected tenants and recover failed provisioning."],
    ],
    example: "A distributor network could provide each reseller with a provisioned catalog and order workspace while operating subscription and support workflows centrally.",
    faq: [
      ["Is Odoo multi-company the same as SaaS tenant isolation?", "Odoo multi-company organizes companies and access in one database. A SaaS design must separately evaluate contractual and operational isolation, including administrator access and tenant-level restore requirements."],
      ["Can Odoo be used for subscription billing?", "Odoo subscription capabilities may cover some recurring billing workflows. Confirm fit for the plan catalog, invoicing, payment retries and entitlement changes before integrating provisioning."],
      ["What drives the cost of an Odoo SaaS build?", "Tenant isolation, provisioning automation, billing behavior, customer-specific features and infrastructure operations are major scope drivers."],
    ],
    related: ["odoo-hosting-deployment", "odoo-custom-app-development", "odoo-api-development"],
  },
  "odoo-hosting-deployment": {
    description: "Compare Odoo Online, Odoo.sh and self-hosting. Hegrix plans environments, deployments, backup verification, monitoring and operational handover.",
    overview: "Hegrix helps teams select and deploy an Odoo hosting setup that fits their code, data and operational requirements. We compare Odoo Online, Odoo.sh and self-hosting, then define who owns deployments, backups and incident response.",
    scope: [
      ["Hosting selection", "Odoo Online suits deployments built around supported configuration and apps. Odoo.sh supports custom modules with managed development workflows. Self-hosting gives your team more infrastructure control and responsibility."],
      ["Environments and deployment", "Where relevant, set up development, staging and production. Define code promotion, secrets, environment-specific settings and checks before a release."],
      ["Recovery and monitoring", "Review backup and retention requirements for the database and associated files. Rehearse recovery and establish alerts that reach the person responsible for resolving them."],
    ],
    delivery: [
      ["Review the workload and constraints", "Inventory version, custom modules, integrations, data residency needs and expected usage. Agree on acceptable data loss and recovery time."],
      ["Prepare and rehearse deployment", "Test configuration, database restoration and representative traffic in the target setup."],
      ["Go live and transfer ownership", "Verify access, mail, scheduled jobs, backups and monitoring. Record deployment and incident procedures."],
    ],
    example: "A team running custom warehouse addons could move to a setup with a Git-based staging workflow and validate a database and filestore restore before using it for production.",
    faq: [
      ["Which Odoo hosting options support custom Python modules?", "Evaluate Odoo.sh and self-hosting for custom Python modules. If standard Odoo apps and configuration cover the requirements, include Odoo Online in the comparison."],
      ["What should an Odoo hosting backup include?", "For deployments you manage, account for both the database and its associated filestore, and document the code and configuration needed to restore a working environment. Verify recovery in a separate environment."],
      ["What affects hosting and deployment costs?", "Hosting plan, storage and traffic, custom modules, monitoring and the required backup or recovery arrangements affect the scope and recurring costs."],
    ],
    related: ["odoo-consulting-services", "odoo-version-upgrade", "odoo-support-maintenance-services"],
    references: [{ title: "Odoo hosting types", href: "https://www.odoo.com/documentation/19.0/administration/hosting.html" }],
  },
  "odoo-migration-services": {
    description: "Move data into Odoo from a legacy ERP or spreadsheets. Hegrix plans field mapping, trial loads, reconciliation and production cutover.",
    overview: "Hegrix migrates business records into Odoo from legacy ERP systems, spreadsheets and other applications. We agree what must be operational on day one, how source records map to Odoo and what evidence will show that the move succeeded.",
    scope: [
      ["Inventory and migration boundaries", "Agree what to move as master data, open transactions or historical records. Decide how users will access information that stays in the legacy archive."],
      ["Mapping and data quality", "Map source identifiers, fields and relationships to Odoo records. Address incomplete references, duplicate contacts and mismatched units before importing dependent data."],
      ["Financial and operational reconciliation", "Compare source and target counts and agreed balances. Have process owners validate open orders, warehouse quantities and accounting opening positions where relevant."],
    ],
    delivery: [
      ["Profile representative source exports", "Check data quality and relationships, then record the rules for cleaning and transforming the extracts."],
      ["Run trial imports and review exceptions", "Load a staging database in dependency order. Report rejected records and reconcile totals before repeating the load."],
      ["Cut over using a timed runbook", "Rehearse the freeze and final extraction. Assign owners for launch checks, unresolved records and the decision to proceed."],
    ],
    example: "A distributor moving from a legacy system could take active products, customers, stock balances and open sales orders into Odoo while retaining closed invoices in a searchable archive.",
    faq: [
      ["What data should we migrate into Odoo?", "Start with records needed to operate after go-live, such as active master data, open transactions and agreed opening balances. Decide how much history to import based on reporting, retention and practical access needs."],
      ["Can we migrate from spreadsheets or another ERP?", "Yes, if usable exports are available. The quality and consistency of the source data determine how much mapping, cleanup and validation is required."],
      ["How is migration effort estimated?", "Scope depends on data sources, record types, number of historical periods, cleanup work and reconciliation needs. A sample extract helps establish a realistic estimate."],
    ],
    related: ["odoo-implementation-services", "odoo-version-upgrade", "odoo-erp-development"],
  },
  "odoo-version-upgrade": {
    description: "Upgrade Odoo to a newer version with Hegrix. Review addon compatibility, rehearse on staging, test workflows and plan production cutover.",
    overview: "An Odoo version upgrade moves an existing Odoo database to a newer supported release. Hegrix assesses affected addons, configurations and integrations, then rehearses the upgrade and tests business workflows before production cutover.",
    scope: [
      ["Compatibility inventory", "List custom and third-party addons, Studio changes, inherited views, reports and connectors. Identify which components need updating, replacing or retirement."],
      ["Upgraded staging database", "Work with an upgraded test copy and compatible module code. Recheck critical workflows, permissions, stored values and the interfaces that rely on these records."],
      ["Production cutover and recovery", "Time the rehearsal and use it to plan the outage window, verification steps and recovery decisions. Account for any transactions that would need re-entry if production were restored."],
    ],
    delivery: [
      ["Choose a target version", "Review hosting, addon availability and upgrade path. Assign owners for dependencies and agree on tests that can block release."],
      ["Rehearse on representative data", "Run workflow, integration and reconciliation checks on an upgraded copy. Confirm whether payment, mail or scheduled jobs need sandbox configuration."],
      ["Run the approved cutover", "Follow the timed plan, verify production records and integrations, and track early defects against the tested baseline."],
    ],
    example: "A company upgrading several releases could adapt a custom approval addon and confirm that open purchase orders, warehouse receipts and vendor bills still follow their expected workflow.",
    faq: [
      ["How does an Odoo upgrade differ from a data migration?", "An upgrade moves an existing Odoo database to a newer version. A data migration may move selected records from another ERP or into a redesigned Odoo database."],
      ["Will our custom modules work on the target version?", "They need compatibility review. Modules can require updates to code, data or inherited views. Test the installed modules against the upgraded database before go-live."],
      ["How much downtime does an Odoo upgrade require?", "Database size, module changes, the upgrade method and validation steps all affect downtime. Time a representative rehearsal to set the production window."],
    ],
    related: ["odoo-migration-services", "odoo-hosting-deployment", "odoo-support-maintenance-services"],
    references: [{ title: "Odoo upgrade documentation", href: "https://www.odoo.com/documentation/19.0/administration/upgrade.html" }],
  },
  "odoo-performance-optimization": {
    description: "Diagnose slow Odoo pages, reports and scheduled jobs. Hegrix measures response times, investigates bottlenecks and validates targeted fixes.",
    overview: "Hegrix helps teams diagnose slow Odoo workflows by reproducing the issue and measuring where time is spent. We use those measurements to prioritize improvements to code, queries, job scheduling or infrastructure, then compare the result with the baseline.",
    scope: [
      ["Baseline and workload analysis", "Record the affected screens, users, record volumes and timing patterns. Reproduce the slowdown with a representative dataset and workload."],
      ["Application and database profiling", "Investigate repeated ORM queries, expensive computed fields, large reports and job overlap. Review database and host metrics alongside application measurements."],
      ["Validation after tuning", "Measure the same scenarios after changes. Confirm business results and permissions still hold, and record any infrastructure or scheduling adjustments."],
    ],
    delivery: [
      ["Capture reproducible examples", "Collect timestamps, affected actions, record counts and any helpful logs. Agree on response or throughput targets for the workflow."],
      ["Test changes individually", "Profile the costly path and test the smallest promising fix. Keep inputs comparable so you can attribute changes to the intervention."],
      ["Release and observe", "Check production metrics after rollout and document what improved, remaining bottlenecks and signs the problem might recur."],
    ],
    example: "A nightly inventory job could be profiled to see whether repeated reads or overlapping imports cause it to miss its window. A staged test could compare batched processing and a revised schedule.",
    faq: [
      ["Why is Odoo slow for only one report or one company?", "Data volume, record rules, report logic or query patterns can differ by workflow and company. Capture timing and record counts for a fast and slow example to narrow the cause."],
      ["Will a larger server fix slow Odoo performance?", "More capacity can help when the workload exhausts available resources. Profiling can reveal other causes, such as inefficient queries or overlapping jobs, that call for a different fix."],
      ["Can you estimate the improvement before making changes?", "Establish a baseline first. Repeating a representative workload after a staging change provides a measured estimate and reveals any tradeoffs."],
    ],
    related: ["odoo-support-maintenance-services", "odoo-hosting-deployment", "odoo-development"],
    references: [{ title: "Odoo development guide to profiling and performance", href: "https://www.odoo.com/documentation/19.0/developer/reference/backend/performance.html" }],
  },
  "odoo-training-services": {
    description: "Train Odoo users and admins through role-based sessions, sandbox exercises and operating guides for the workflows they perform after launch.",
    overview: "Hegrix provides Odoo training built around your configured workflows and user roles. Staff practice common tasks and exceptions using sample records, then receive guides they can refer to after go-live.",
    scope: [
      ["Training by role", "Plan separate scenarios for users who create orders, receive goods, reconcile accounts or administer access. Use the menus, fields and permissions they will see at work."],
      ["Hands-on sandbox exercises", "Practice completing a task and recovering from common issues such as an incorrect delivery quantity or a missing product record. Use training data that can safely be reset."],
      ["Guides and administrator handover", "Prepare quick-reference steps, escalation routes and relevant configuration notes. Equip nominated internal users to answer recurring questions."],
    ],
    delivery: [
      ["Assess roles and readiness", "List job tasks and identify where users struggle. Align on training goals, session format and who needs administrator guidance."],
      ["Practice on configured workflows", "Have users complete scenarios themselves, including an exception that requires another role or an escalation."],
      ["Check adoption and reinforce", "Review common mistakes and open questions. Update the operating guide and agree how users can get help after training."],
    ],
    example: "Warehouse staff could practice receiving a short delivery, creating a backorder and informing purchasing, while supervisors rehearse reviewing exceptions and inventory adjustments.",
    faq: [
      ["Can training use our actual Odoo configuration?", "Yes. A staging or training environment can reflect your modules and permissions with sanitized or sample records. Stable workflows make the exercises more relevant."],
      ["Can training be delivered after go-live?", "Yes. Use recurring support requests and observed process errors to prioritize refresher sessions for the roles that need help."],
      ["What determines Odoo training scope?", "Role count, workflow complexity, delivery format, language needs and the level of custom guides all affect the effort."],
    ],
    related: ["odoo-implementation-services", "odoo-support-maintenance-services", "odoo-consulting-services"],
  },
  "odoo-support-maintenance-services": {
    heading: "Odoo Support & Maintenance Services",
    title: "Odoo Support & Maintenance Services",
    description: "Get Odoo support for incidents, defects and routine maintenance. Hegrix defines escalation, release checks and ongoing ownership for your environment.",
    overview: "Hegrix supports live Odoo environments by triaging operational issues, investigating defects and planning maintenance. We agree which apps, custom modules and integrations are covered, how issues are prioritized and who can approve production changes.",
    scope: [
      ["Incident triage and diagnosis", "Capture how to reproduce the issue, the affected users and the business impact. Identify whether it comes from configuration, code, data, infrastructure or a third-party system."],
      ["Fixes and maintenance releases", "Test changes in staging and document the expected effects, dependencies and release steps. Coordinate deployments around your business calendar."],
      ["Recurring issue review", "Track defects and workarounds to identify patterns such as failed sync jobs or permission gaps. Turn recurring issues into a prioritized improvement backlog."],
    ],
    delivery: [
      ["Review the environment", "Inventory the version, apps, custom code, integrations and deployment process. Agree on coverage, access and escalation routes."],
      ["Triage and verify issues", "Confirm severity and reproduction steps. Validate the repair with a business user or a representative test before deployment."],
      ["Report changes and open risks", "Document releases, remaining dependencies and issues that need an upgrade or a separate development project."],
    ],
    example: "If invoice sending fails after an integration credential changes, support could trace failed jobs, restore the connection and check which documents need a controlled retry.",
    faq: [
      ["Can Hegrix take over an Odoo setup built by another team?", "Yes, subject to an assessment. Repository and staging access, addon dependencies and existing support obligations help determine what can be maintained and where remediation is needed."],
      ["What response times are available for Odoo support?", "Response targets and coverage hours are agreed in the engagement. Share your business hours, critical workflows and incident severity expectations when scoping coverage."],
      ["Can support include enhancements and upgrades?", "Small changes can be included where agreed. Larger upgrades, migrations and new modules typically need their own scope, tests and release plan."],
    ],
    related: ["odoo-performance-optimization", "odoo-version-upgrade", "hire-odoo-developer"],
  },
};

export const toTopics = (items: [string, string][]): Topic[] =>
  items.map(([title, text]) => ({ title, text }));
