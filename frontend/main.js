/* ════════════════════════════════════════════════════════
   DATA — All Strategies (33 total across 8 categories)
════════════════════════════════════════════════════════ */
const strategies = [

  /* ── ZERO DOWNTIME ── */
  {
    id:'bluegreen', icon:'🔵', title:'Blue / Green',
    color:'#00d9ff', glow:'rgba(0,217,255,0.18)',
    category:'zero-downtime', catLabel:'Zero Downtime',
    risk:'Low', riskClass:'badge-low',
    desc:'Run two identical production environments. Switch traffic from old (blue) to new (green) in milliseconds.',
    stats:[{label:'Downtime',value:'~0s'},{label:'Rollback',value:'<1 min'},{label:'Complexity',value:'Medium'}],
    how:['Maintain two identical production environments (blue & green)','Deploy new version to the idle environment','Run smoke tests on idle environment','Switch load balancer to point to new environment','Keep old environment warm for instant rollback'],
    when:['Zero-downtime releases are non-negotiable','You have budget for duplicate infrastructure','Fast rollback capability is critical','Stateless apps with external databases'],
    pros:['Near-zero downtime during deployments','Instant rollback by redirecting traffic back','Real production environment testing before switch','Clear separation between versions'],
    cons:['Doubles infrastructure cost during deployment','DB schema migrations need careful handling','Stateful sessions disrupted on switch','Requires sophisticated load balancer config'],
    tools:['AWS Elastic Beanstalk','Azure Deployment Slots','NGINX / HAProxy','Kubernetes dual Deployments'],
    downtime:'~0s', rollback:'Instant', complexity:'Medium', bestFor:'Production-critical apps',
  },
  {
    id:'canary', icon:'🐦', title:'Canary Release',
    color:'#f59e0b', glow:'rgba(245,158,11,0.18)',
    category:'zero-downtime', catLabel:'Zero Downtime',
    risk:'Low', riskClass:'badge-low',
    desc:'Gradually roll out changes to a small subset of users before full deployment to catch bugs early.',
    stats:[{label:'Downtime',value:'~0s'},{label:'Rollback',value:'1–5 min'},{label:'Complexity',value:'High'}],
    how:['Deploy new version to ~5% of servers','Route a small traffic slice to new version','Monitor error rates, latency, and KPIs','Incrementally increase traffic if metrics pass','Roll back instantly or promote to 100%'],
    when:['Real-world validation before full rollout','High-traffic apps where bugs affect millions','A/B testing or feature experimentation','You have observability tooling in place'],
    pros:['Real prod traffic validates new code','Limits blast radius of bugs to small %','Enables data-driven promotion decisions','Works beautifully with feature flags'],
    cons:['Requires robust monitoring and alerting','Managing multiple live versions is complex','Longer deployment cycles by design','Inconsistent UX during rollout period'],
    tools:['Argo Rollouts','Flagger','LaunchDarkly','AWS CodeDeploy','Istio / Linkerd'],
    downtime:'~0s', rollback:'1–5 min', complexity:'High', bestFor:'High-traffic, data-driven teams',
  },
  {
    id:'rolling', icon:'🔄', title:'Rolling Update',
    color:'#7c3aed', glow:'rgba(124,58,237,0.2)',
    category:'zero-downtime', catLabel:'Zero Downtime',
    risk:'Med', riskClass:'badge-med',
    desc:'Replace running instances one at a time, keeping the application continuously available throughout.',
    stats:[{label:'Downtime',value:'None'},{label:'Rollback',value:'5–15 min'},{label:'Complexity',value:'Low'}],
    how:['Pull one instance from load balancer pool','Deploy new version to that instance','Run health checks to confirm it\'s healthy','Return instance to pool, repeat for next','Continue until all instances are updated'],
    when:['Running multiple instances behind a LB','Limited infrastructure budget','Can tolerate brief mixed-version windows','Kubernetes or managed cloud deployments'],
    pros:['Zero extra infrastructure cost','Built natively into Kubernetes','Gradual rollout reduces big-bang risk','Easy surge/unavailable config knobs'],
    cons:['Two versions run simultaneously during rollout','Rollback = another full rolling update','DB migrations must be backward-compatible','Slower than blue/green for full deploy'],
    tools:['Kubernetes RollingUpdate','AWS ECS rolling update','Helm','Docker Swarm'],
    downtime:'None', rollback:'5–15 min', complexity:'Low', bestFor:'Kubernetes / containerized apps',
  },

  /* ── RELEASE CONTROL ── */
  {
    id:'feature-flags', icon:'🚩', title:'Feature Flags',
    color:'#10b981', glow:'rgba(16,185,129,0.18)',
    category:'release-control', catLabel:'Release Control',
    risk:'Low', riskClass:'badge-low',
    desc:'Deploy code continuously but control feature visibility independently of releases — kill switch in production.',
    stats:[{label:'Downtime',value:'None'},{label:'Rollback',value:'Seconds'},{label:'Complexity',value:'Medium'}],
    how:['Wrap new features in conditional flag checks','Deploy code to production with flags OFF','Enable flags for internal users / beta testers','Gradually enable for broader user segments','Disable flag instantly if issues arise'],
    when:['Continuous deployment with controlled releases','A/B testing and experimentation culture','Trunk-based development workflows','Need to decouple deploy from release'],
    pros:['Rollback is a flag toggle — no redeploy','Enables dark launching and beta programs','Decouples deployment from feature release','Targeted rollout by user segment'],
    cons:['Flag debt accumulates if not cleaned up','Adds conditional logic throughout codebase','Requires a flag management system','Testing all flag combinations is complex'],
    tools:['LaunchDarkly','Unleash (open-source)','AWS AppConfig','Split.io','Flagsmith'],
    downtime:'None', rollback:'Seconds', complexity:'Medium', bestFor:'Continuous delivery teams',
  },
  {
    id:'gitops', icon:'⚙️', title:'GitOps',
    color:'#f472b6', glow:'rgba(244,114,182,0.18)',
    category:'release-control', catLabel:'Release Control',
    risk:'Low', riskClass:'badge-low',
    desc:'Git becomes the single source of truth for infrastructure and deployment state — every change is a PR.',
    stats:[{label:'Downtime',value:'Varies'},{label:'Rollback',value:'git revert'},{label:'Complexity',value:'Medium'}],
    how:['All desired state (infra + config) lives in Git','GitOps operator watches the repo for changes','On merge to main, operator reconciles live state','Drift between desired/actual is auto-corrected','Rollback = git revert the offending commit'],
    when:['Kubernetes-based infrastructure','Team wants auditability and compliance','Multiple environments managed from one repo','Want to eliminate manual kubectl changes'],
    pros:['Full audit trail via Git history','Declarative desired state — no manual ops','Rollback is just a git revert','Works across multiple clusters'],
    cons:['Learning curve for teams new to IaC','Secrets management requires extra tooling','Pull-based model can have reconciliation lag','Debugging operator issues adds complexity'],
    tools:['ArgoCD','Flux CD','Weave GitOps','Jenkins X'],
    downtime:'Varies', rollback:'git revert', complexity:'Medium', bestFor:'Platform / DevOps teams',
  },

  /* ── INFRASTRUCTURE ── */
  {
    id:'immutable', icon:'🧊', title:'Immutable Infrastructure',
    color:'#a78bfa', glow:'rgba(167,139,250,0.2)',
    category:'infrastructure', catLabel:'Infrastructure',
    risk:'Low', riskClass:'badge-low',
    desc:'Never patch servers in-place — replace them entirely with fresh, fully-tested images on every release.',
    stats:[{label:'Downtime',value:'Minimal'},{label:'Rollback',value:'3–10 min'},{label:'Complexity',value:'High'}],
    how:['Build new server image (AMI/Docker) per release','All config and deps are baked into the image','Replace old instances with new images via deploy strategy','Destroy old instances after health checks pass','Previous image artifact enables clean rollback'],
    when:['Security and compliance require zero drift','You have mature CI/CD pipelines','Cloud-native teams using IaC extensively','Eliminating config drift is a priority'],
    pros:['Eliminates configuration drift permanently','Every deployment tested from a clean slate','Identical environments across dev/staging/prod','Strong security posture — no persistent state'],
    cons:['Slower deployments due to image baking','Requires full IaC maturity','Stateful data must be externalized','Higher complexity in toolchain'],
    tools:['Packer (HashiCorp)','Terraform / Pulumi','AWS AMIs','Docker + ECR','Ansible'],
    downtime:'Minimal', rollback:'3–10 min', complexity:'High', bestFor:'Security-first, compliance teams',
  },

  /* ── CLOUD NATIVE ── */
  {
    id:'serverless', icon:'⚡', title:'Serverless Deployment',
    color:'#ff6b35', glow:'rgba(255,107,53,0.2)',
    category:'cloud-native', catLabel:'Cloud Native',
    risk:'Low', riskClass:'badge-low',
    desc:'Deploy functions, not servers. Instantly scale from zero to millions of requests with zero infrastructure management.',
    stats:[{label:'Downtime',value:'~0s'},{label:'Rollback',value:'Instant'},{label:'Complexity',value:'Low'}],
    how:['Package application logic as discrete functions','Deploy to serverless runtime (Lambda, Cloud Run)','Platform handles all scaling and provisioning','Traffic routing via API Gateway or DNS','Version aliases enable instant traffic shifting'],
    when:['Event-driven or API-first workloads','Unpredictable or spiky traffic patterns','Small teams wanting zero ops overhead','Cost-optimization (pay per invocation)'],
    pros:['Zero infrastructure management overhead','Auto-scales from 0 to ∞ instantaneously','Pay only for actual compute used','Built-in high availability and redundancy'],
    cons:['Cold starts add latency on first invocations','Vendor lock-in is a real consideration','Not suitable for long-running processes','Local development and debugging is harder'],
    tools:['AWS Lambda','Google Cloud Run','Vercel / Netlify','Azure Functions','Cloudflare Workers'],
    downtime:'~0s', rollback:'Instant', complexity:'Low', bestFor:'Event-driven & API workloads',
  },
  {
    id:'edge', icon:'🌐', title:'Edge Deployment',
    color:'#06d6a0', glow:'rgba(6,214,160,0.2)',
    category:'cloud-native', catLabel:'Cloud Native',
    risk:'Low', riskClass:'badge-low',
    desc:'Push your entire application to 300+ global edge nodes — serving users from milliseconds away, anywhere on Earth.',
    stats:[{label:'Downtime',value:'~0s'},{label:'Rollback',value:'<30s'},{label:'Complexity',value:'Medium'}],
    how:['Build edge-compatible application bundle','Deploy to CDN edge network globally','Platform replicates across all PoP locations','Requests served from nearest geographic node','Atomic deploys ensure consistency worldwide'],
    when:['Global user base needing <50ms latency','Static or JAMstack-style applications','CDN-first performance architecture','High-throughput read-heavy workloads'],
    pros:['Ultra-low latency for global users','Built-in DDoS mitigation at the edge','No origin server bottleneck','Instant global cache invalidation on deploy'],
    cons:['Complex state management at the edge','Not all compute tasks suit edge runtime','Debugging across 300+ nodes is challenging','Database consistency at edge is still hard'],
    tools:['Cloudflare Pages / Workers','Vercel Edge Network','AWS CloudFront + Lambda@Edge','Fastly Compute@Edge','Deno Deploy'],
    downtime:'~0s', rollback:'<30s', complexity:'Medium', bestFor:'Global, latency-sensitive apps',
  },
  {
    id:'multiregion', icon:'🗺️', title:'Multi-Region Active-Active',
    color:'#e040fb', glow:'rgba(224,64,251,0.2)',
    category:'cloud-native', catLabel:'Cloud Native',
    risk:'Med', riskClass:'badge-med',
    desc:'Run your application simultaneously across multiple geographic regions — the highest tier of availability architecture.',
    stats:[{label:'Downtime',value:'<1s'},{label:'Rollback',value:'2–5 min'},{label:'Complexity',value:'Very High'}],
    how:['Deploy identical app stack to 3+ regions','Global load balancer routes by proximity','Data layer uses multi-region replication','Health checks auto-failover on region outage','Canary deploys region-by-region during rollouts'],
    when:['SLA requires 99.99%+ uptime','Users distributed across multiple continents','Regulatory requirements for data residency','Disaster recovery is a business requirement'],
    pros:['Survives full regional cloud outages','Sub-second global failover','Optimal latency for all geographic users','Compliance with data residency regulations'],
    cons:['Extremely complex data consistency layer','2–3x infrastructure cost baseline','Requires senior distributed systems expertise','Cross-region latency affects write performance'],
    tools:['AWS Global Accelerator + Route 53','Google Cloud Spanner','CockroachDB','Cloudflare Load Balancing','Consul Connect'],
    downtime:'<1s', rollback:'2–5 min', complexity:'Very High', bestFor:'Mission-critical global SaaS',
  },

  /* ── FRONTEND ── */
  {
    id:'microfrontends', icon:'🧩', title:'Micro-Frontends',
    color:'#38bdf8', glow:'rgba(56,189,248,0.2)',
    category:'frontend', catLabel:'Frontend',
    risk:'Med', riskClass:'badge-med',
    desc:'Split a large frontend monolith into independently deployable, team-owned UI slices that compose into one seamless app.',
    stats:[{label:'Team Scale',value:'Large'},{label:'Independence',value:'High'},{label:'Complexity',value:'High'}],
    how:['Define vertical slices of the UI by business domain','Each team owns and deploys their slice independently','Use a shell/host app to compose all micro-frontends','Share design system via a versioned component library','Establish cross-slice communication contracts (events/props)'],
    when:['Multiple teams working on a single large frontend','Separate release cycles per product area are needed','Teams want full-stack ownership of their domain','Codebase has grown too large for one team to own'],
    pros:['Independent deployments per team, zero coordination','Isolated failures — one MFE bug can\'t crash others','Teams pick their own tech stack per slice','Incremental migration from legacy monolith is possible'],
    cons:['Bundle size bloat if dependencies not shared carefully','Cross-MFE state and routing can become complex','UX consistency requires a strong design system','Testing end-to-end across MFE boundaries is hard'],
    tools:['Module Federation (Webpack 5)','Single-SPA','Nx Monorepo','Bit.dev','Piral'],
    downtime:'None', rollback:'Per-slice', complexity:'High', bestFor:'Large multi-team product orgs',
  },
  {
    id:'ssr-ssg', icon:'⚡', title:'SSR & SSG',
    color:'#818cf8', glow:'rgba(129,140,248,0.2)',
    category:'frontend', catLabel:'Frontend',
    risk:'Low', riskClass:'badge-low',
    desc:'Render HTML on the server or at build time — delivering near-instant pages and perfect SEO out of the box.',
    stats:[{label:'SEO',value:'Excellent'},{label:'TTFB',value:'Fast'},{label:'Complexity',value:'Medium'}],
    how:['Choose SSG for static content (blogs, docs, marketing)','Choose SSR for dynamic, user-specific pages','Run getStaticProps / getServerSideProps at the right level','Use ISR (Incremental Static Regeneration) for hybrid cases','Deploy to CDN for static, edge for SSR'],
    when:['SEO is critical to the business','First Contentful Paint must be <1s','Content changes infrequently (SSG) or per-request (SSR)','Reducing client-side JavaScript is a priority'],
    pros:['HTML is ready on first byte — no JS needed for paint','Search engines index content without JS execution','Dramatically reduces Time to Interactive on slow devices','Core Web Vitals (LCP, FID) score improves significantly'],
    cons:['SSR adds server cost and latency vs pure client-side','SSG build times grow with page count (thousands of pages)','ISR cache invalidation logic can become tricky','Data freshness vs performance tradeoff requires tuning'],
    tools:['Next.js','Nuxt.js','Astro','SvelteKit','Gatsby'],
    downtime:'None', rollback:'Redeploy', complexity:'Medium', bestFor:'Marketing, e-commerce, content sites',
  },
  {
    id:'pwa', icon:'📱', title:'Progressive Web App',
    color:'#34d399', glow:'rgba(52,211,153,0.2)',
    category:'frontend', catLabel:'Frontend',
    risk:'Low', riskClass:'badge-low',
    desc:'Build a web app that installs on the home screen, works offline, sends push notifications — indistinguishable from native.',
    stats:[{label:'Offline',value:'Yes'},{label:'Install',value:'Yes'},{label:'Complexity',value:'Medium'}],
    how:['Create a Web App Manifest for metadata and icons','Register a Service Worker to intercept network requests','Implement a caching strategy (Cache-First, Network-First)','Enable background sync for offline data queuing','Handle push notification subscription and display'],
    when:['Target audience has unreliable or metered connections','Native app distribution overhead is not justified','Cross-platform mobile support is needed on a budget','User engagement via push notifications is a goal'],
    pros:['Offline functionality dramatically improves resilience','No app store approval — deploy instantly to all platforms','Native app install experience on Android and iOS','Significantly lower data usage with smart caching'],
    cons:['iOS PWA support still has limitations (Safari gaps)','Complex caching strategies can cause stale data bugs','Push notification deliverability lower than native apps','Service worker debugging is notoriously tricky'],
    tools:['Workbox','Vite PWA Plugin','Next-PWA','CacheStorage API','Web Push Protocol'],
    downtime:'None', rollback:'Service Worker versioning', complexity:'Medium', bestFor:'Mobile-first web apps',
  },
  {
    id:'component-driven', icon:'🎨', title:'Component-Driven Design',
    color:'#fb923c', glow:'rgba(251,146,60,0.2)',
    category:'frontend', catLabel:'Frontend',
    risk:'Low', riskClass:'badge-low',
    desc:'Build UIs bottom-up from isolated, reusable components — design and test each piece in isolation before composing pages.',
    stats:[{label:'Reusability',value:'High'},{label:'Test Speed',value:'Fast'},{label:'Complexity',value:'Low'}],
    how:['Define atomic components (Button, Input, Badge) first','Build molecules from atoms (Form, Card, Nav item)','Compose organisms from molecules (Header, DataTable)','Document every component in an isolated storybook','Share via a private npm registry or package manager'],
    when:['Multiple products or pages share UI patterns','Design and engineering need a shared component language','You want to unit-test UI in complete isolation','Building or adopting a company-wide design system'],
    pros:['Radically reduces UI duplication across the codebase','Visual regression testing is trivially isolated','Onboarding new engineers with a clear component catalog','Design tokens enforced consistently via a single source'],
    cons:['Initial investment in component architecture is high','Abstraction premature for very small projects','Versioning shared library causes upgrade coordination','Prop API design mistakes are costly to fix retroactively'],
    tools:['Storybook','Chromatic','Bit.dev','Radix UI','shadcn/ui'],
    downtime:'None', rollback:'Library version pin', complexity:'Low', bestFor:'Multi-product design systems',
  },
  {
    id:'perf-budget', icon:'📊', title:'Performance Budgets',
    color:'#f87171', glow:'rgba(248,113,113,0.2)',
    category:'frontend', catLabel:'Frontend',
    risk:'Low', riskClass:'badge-low',
    desc:'Set hard limits on bundle size, load time, and Core Web Vitals — block builds that violate your performance contract.',
    stats:[{label:'LCP Target',value:'<2.5s'},{label:'TTI Target',value:'<3.8s'},{label:'Complexity',value:'Low'}],
    how:['Define budgets for JS bundle, CSS, images, fonts','Integrate budget checks into CI/CD pipeline','Fail builds automatically if budgets are exceeded','Use real user monitoring to track field data (CrUX)','Review and tighten budgets every quarter'],
    when:['Page load time directly impacts conversion or retention','A growing team tends to add dependencies carelessly','Your Core Web Vitals score affects SEO ranking','You need objective performance accountability in PRs'],
    pros:['Performance regressions are caught before production','Shared team contract around acceptable performance','Forces intentional decision-making about third-party scripts','LCP and CLS improvements directly boost Google rankings'],
    cons:['Budgets can feel arbitrary without real user data','Aggressive budgets slow down feature development','Image-heavy content sites face constant budget pressure','Requires ongoing maintenance as pages and flows evolve'],
    tools:['Lighthouse CI','Bundlesize','Size-Limit','WebPageTest','Core Web Vitals (CrUX)'],
    downtime:'None', rollback:'Remove offending asset', complexity:'Low', bestFor:'Conversion-critical, SEO-driven apps',
  },

  /* ── BACKEND ── */
  {
    id:'rest-api', icon:'🔌', title:'REST API Design',
    color:'#2dd4bf', glow:'rgba(45,212,191,0.2)',
    category:'backend', catLabel:'Backend',
    risk:'Low', riskClass:'badge-low',
    desc:'Design resource-oriented HTTP APIs with consistent conventions, versioning, and clear contract boundaries from day one.',
    stats:[{label:'Standard',value:'HTTP/REST'},{label:'Caching',value:'Native'},{label:'Complexity',value:'Low'}],
    how:['Model resources as nouns, not verbs (/users not /getUser)','Use HTTP verbs correctly (GET, POST, PUT, PATCH, DELETE)','Version the API in the URL or header (/v1/users)','Return consistent error shapes with RFC 7807 Problem Details','Document with OpenAPI 3.x and generate SDKs automatically'],
    when:['Building any HTTP API consumed by multiple clients','Public or partner APIs that need a stable contract','Teams want a well-understood, cacheable interface','You need automatic SDK generation and documentation'],
    pros:['HTTP caching works natively — ETags, Cache-Control','Stateless design simplifies scaling and load balancing','Universal tooling support across every language and framework','Easy to reason about and debug with any HTTP client'],
    cons:['Over-fetching and under-fetching without careful design','Multiple round trips for related resources (N+1 problems)','Versioning strategy becomes complex as API grows','No built-in real-time or streaming support'],
    tools:['OpenAPI / Swagger','FastAPI','Express.js','Hono','Scalar (docs)'],
    downtime:'None', rollback:'Version pin', complexity:'Low', bestFor:'Public APIs, microservices, mobile backends',
  },
  {
    id:'graphql', icon:'◈', title:'GraphQL API',
    color:'#e879f9', glow:'rgba(232,121,249,0.2)',
    category:'backend', catLabel:'Backend',
    risk:'Med', riskClass:'badge-med',
    desc:'Let clients ask for exactly the data they need — one flexible endpoint eliminates over-fetching and frontend/backend coupling.',
    stats:[{label:'Flexibility',value:'Max'},{label:'Round trips',value:'1'},{label:'Complexity',value:'High'}],
    how:['Define a strongly typed schema as the API contract','Implement resolvers that map schema fields to data sources','Use DataLoader to batch and cache DB calls per request','Expose subscriptions over WebSocket for real-time data','Implement persisted queries for production query allowlisting'],
    when:['Frontend teams want full control over data shapes','Mobile clients need bandwidth-optimized responses','Aggregating data from multiple backend services','Rapid product iteration with evolving data requirements'],
    pros:['Single endpoint replaces dozens of REST endpoints','Strongly typed schema serves as living documentation','Eliminates over-fetching — clients get exactly what they ask for','Introspection enables powerful developer tooling (GraphiQL)'],
    cons:['N+1 query problem requires DataLoader to solve','Caching is more complex than HTTP REST caching','Schema design mistakes are expensive to fix later','Rate limiting and query complexity analysis add overhead'],
    tools:['Apollo Server','GraphQL Yoga','Pothos','Prisma','GraphQL Code Generator'],
    downtime:'None', rollback:'Schema version', complexity:'High', bestFor:'Product APIs with multiple frontend clients',
  },
  {
    id:'microservices', icon:'🔬', title:'Microservices',
    color:'#60a5fa', glow:'rgba(96,165,250,0.2)',
    category:'backend', catLabel:'Backend',
    risk:'High', riskClass:'badge-high',
    desc:'Decompose a monolith into small, independently deployable services — each owning its own data and business capability.',
    stats:[{label:'Scale',value:'Per-service'},{label:'Independence',value:'High'},{label:'Complexity',value:'Very High'}],
    how:['Identify service boundaries using domain-driven design','Each service owns its data store — no shared databases','Services communicate via HTTP APIs or async message queues','Deploy and scale each service independently on Kubernetes','Use a service mesh for observability, mTLS, and traffic control'],
    when:['Multiple teams need independent deploy pipelines','Different services have radically different scaling needs','Codebase has grown too large for a single team','Fault isolation between business capabilities is required'],
    pros:['Services can be scaled, deployed, and updated independently','Technology diversity — pick the right tool for each service','Failures are isolated to individual service boundaries','Teams have clear ownership with minimal coordination overhead'],
    cons:['Distributed systems complexity: network failures, latency','Data consistency across services requires careful design','Observability requires distributed tracing (Jaeger, Zipkin)','Local development of many services together is painful'],
    tools:['Kubernetes','Istio / Linkerd','gRPC','RabbitMQ / Kafka','Jaeger'],
    downtime:'Per-service', rollback:'Per-service', complexity:'Very High', bestFor:'Large orgs with multiple autonomous teams',
  },
  {
    id:'event-driven', icon:'📡', title:'Event-Driven Architecture',
    color:'#4ade80', glow:'rgba(74,222,128,0.2)',
    category:'backend', catLabel:'Backend',
    risk:'Med', riskClass:'badge-med',
    desc:'Decouple services with asynchronous events — producers publish facts, consumers react independently with zero coupling.',
    stats:[{label:'Coupling',value:'Minimal'},{label:'Scalability',value:'High'},{label:'Complexity',value:'High'}],
    how:['Define a canonical event schema and versioning strategy','Producers publish domain events to a message broker','Consumers subscribe to relevant event topics or queues','Implement idempotent consumers to handle duplicate delivery','Use dead-letter queues for failed message processing'],
    when:['Multiple services need to react to the same business event','You want to eliminate synchronous service-to-service coupling','Audit trails and event replay capability are required','Workloads are bursty and need queue-based buffering'],
    pros:['Services are completely decoupled from each other','Natural audit log — event stream is the system of record','Handles traffic spikes gracefully via message buffering','New consumers can subscribe without changing producers'],
    cons:['Eventual consistency is hard to reason about for developers','Debugging asynchronous flows requires distributed tracing','Event schema evolution requires backward compatibility','Message ordering guarantees vary by broker technology'],
    tools:['Apache Kafka','RabbitMQ','AWS SQS / SNS','NATS','Confluent Schema Registry'],
    downtime:'None', rollback:'Replay from event log', complexity:'High', bestFor:'Distributed systems, audit-heavy domains',
  },
  {
    id:'bff', icon:'🪞', title:'Backend for Frontend (BFF)',
    color:'#facc15', glow:'rgba(250,204,21,0.2)',
    category:'backend', catLabel:'Backend',
    risk:'Low', riskClass:'badge-low',
    desc:'Build a dedicated backend layer for each client type — your mobile app and web app get tailored APIs perfectly fit to their needs.',
    stats:[{label:'Coupling',value:'Low'},{label:'UX fit',value:'Excellent'},{label:'Complexity',value:'Medium'}],
    how:['Identify distinct client types (web, mobile, third-party)','Build a BFF service per client that orchestrates upstream APIs','BFF aggregates, transforms, and filters data for its client','Client teams own and evolve their BFF independently','BFFs communicate with shared downstream microservices'],
    when:['Mobile and web clients have very different data needs','Reducing round trips and over-fetching for mobile is critical','Teams are split by client platform (web team, mobile team)','You want to decouple frontend development from backend APIs'],
    pros:['Frontend teams control their own backend contract','Client-specific optimizations (payload size, shape) are easy','Upstream microservices stay generic and clean','Client teams can move independently at their own pace'],
    cons:['Code duplication across BFFs if not managed carefully','Extra network hop adds latency vs direct service calls','Each BFF becomes another service to maintain and deploy','Risk of BFF becoming a "fat" orchestration monolith'],
    tools:['Express.js / Fastify','GraphQL (per-client schema)','tRPC','Apollo Router','Nginx (aggregation proxy)'],
    downtime:'None', rollback:'BFF version rollback', complexity:'Medium', bestFor:'Multi-platform products (web + mobile)',
  },

  /* ── DATABASE ── */
  {
    id:'read-replicas', icon:'📑', title:'Read Replicas',
    color:'#38bdf8', glow:'rgba(56,189,248,0.2)',
    category:'database', catLabel:'Database',
    risk:'Low', riskClass:'badge-low',
    desc:'Distribute read traffic across multiple database copies — offload analytics and reporting from your primary write database.',
    stats:[{label:'Read Scale',value:'Linear'},{label:'Write',value:'Primary only'},{label:'Complexity',value:'Low'}],
    how:['Enable streaming replication from primary to replica nodes','Route all SELECT queries to read replicas via connection pooler','Direct INSERT/UPDATE/DELETE exclusively to the primary','Monitor replica lag — alert when lag exceeds your tolerance','Scale out read replicas on demand under read-heavy load'],
    when:['Read traffic vastly exceeds write traffic (>80% reads)','Reporting/analytics queries are impacting production OLTP','You need geographic read routing for latency reduction','Primary database CPU is saturated by read-heavy workloads'],
    pros:['Linearly scale read throughput by adding more replicas','Reporting and analytics queries can\'t degrade production writes','Geographic replicas reduce read latency for global users','Simple to implement — most cloud DBs support it natively'],
    cons:['Replication lag means reads may see slightly stale data','Application logic must distinguish read vs write connections','Primary remains the write bottleneck — no write scale-out','Failover to a replica as new primary requires careful planning'],
    tools:['PostgreSQL Streaming Replication','MySQL InnoDB Replication','AWS RDS Read Replicas','PgBouncer','Vitess'],
    downtime:'None', rollback:'Switch connection string', complexity:'Low', bestFor:'Read-heavy OLTP applications',
  },
  {
    id:'caching', icon:'⚡', title:'Caching Strategy',
    color:'#f59e0b', glow:'rgba(245,158,11,0.2)',
    category:'database', catLabel:'Database',
    risk:'Med', riskClass:'badge-med',
    desc:'Store frequently-read data in memory — reduce database load by orders of magnitude with a smart cache-aside or write-through strategy.',
    stats:[{label:'Latency',value:'<1ms'},{label:'DB offload',value:'~90%'},{label:'Complexity',value:'Medium'}],
    how:['Choose a cache strategy: Cache-Aside, Write-Through, or Write-Behind','On cache miss: fetch from DB, populate cache with TTL','Invalidate or update cache entries on data writes','Set appropriate TTLs — balance freshness vs hit rate','Monitor hit rate, eviction rate, and memory utilization'],
    when:['Same data is fetched repeatedly in a short window','Database response times are causing user-facing latency','You need to handle 10x traffic spikes without scaling DB','API responses for popular endpoints are deterministic'],
    pros:['Microsecond response times for cache hits vs milliseconds for DB','Dramatically reduces database CPU, IOPS, and connection count','Handles thundering herd problems with request coalescing','Horizontal scale of cache is cheap compared to database scale'],
    cons:['Cache invalidation is famously one of the hardest problems in CS','Stale reads are possible if invalidation is missed or delayed','Cache stampede on expiry of hot keys requires mitigation','In-memory — cache is lost on restart unless persistence is enabled'],
    tools:['Redis','Memcached','Upstash','Dragonfly','Varnish (HTTP cache)'],
    downtime:'None', rollback:'Flush cache', complexity:'Medium', bestFor:'High-read API backends, session stores',
  },
  {
    id:'sharding', icon:'🔀', title:'Database Sharding',
    color:'#c084fc', glow:'rgba(192,132,252,0.2)',
    category:'database', catLabel:'Database',
    risk:'High', riskClass:'badge-high',
    desc:'Horizontally partition data across multiple database nodes — each shard owns a subset of rows, distributing both storage and load.',
    stats:[{label:'Write Scale',value:'Linear'},{label:'Rollback',value:'Very Hard'},{label:'Complexity',value:'Very High'}],
    how:['Choose a shard key that distributes data evenly (e.g., user_id)','Implement a routing layer that maps shard key → DB node','Migrate existing data into shards with zero-downtime strategy','Handle cross-shard queries with scatter-gather or denormalization','Monitor shard hotspots and re-balance as data grows'],
    when:['Single-node DB performance ceiling is reached','Write throughput exceeds what one primary can handle','Dataset is too large to fit on a single node cost-effectively','Regulatory requirements mandate data isolation by tenant/region'],
    pros:['Virtually unlimited write scale — add nodes as data grows','Storage and memory are distributed — no single node bottleneck','Fault isolation — one shard failure doesn\'t take down all data','Geographic sharding can place user data in their region'],
    cons:['Cross-shard JOINs are expensive or impossible','Schema changes must be applied to all shards simultaneously','Rebalancing shards as data grows is operationally complex','Application code must understand sharding logic or use a proxy'],
    tools:['Vitess','CockroachDB (auto-sharding)','AWS Aurora Sharding','MongoDB Atlas Sharding','Citus (PostgreSQL)'],
    downtime:'Migration window', rollback:'Extremely difficult', complexity:'Very High', bestFor:'Hyper-scale multi-tenant SaaS',
  },
  {
    id:'db-migrations', icon:'🔧', title:'Zero-Downtime DB Migrations',
    color:'#34d399', glow:'rgba(52,211,153,0.2)',
    category:'database', catLabel:'Database',
    risk:'Med', riskClass:'badge-med',
    desc:'Evolve your database schema without taking the application offline — use expand-contract patterns and backward-compatible changes.',
    stats:[{label:'Downtime',value:'Zero'},{label:'Risk',value:'Medium'},{label:'Complexity',value:'Medium'}],
    how:['Expand: add new column/table without removing old ones yet','Deploy app code that writes to both old and new columns','Backfill existing rows with a batched background migration','Contract: remove the old column once all code uses the new one','Version migrations in code with rollback scripts for every change'],
    when:['Any schema change on a live production database','Tables have millions of rows — full table locks are unacceptable','Multiple app versions run simultaneously during rolling deploys','Rollback of schema changes must be possible without data loss'],
    pros:['Application stays live — users never see downtime or errors','Decouples schema evolution from application code deploys','Old and new app versions can coexist safely during rollouts','Backfill migrations run in the background at controlled pace'],
    cons:['Multi-step process is slower than a simple ALTER TABLE','Backward compatibility constraints require careful planning','Intermediate states can be confusing for developers','Requires discipline — teams must not skip steps'],
    tools:['Flyway','Liquibase','Prisma Migrate','Atlas','gh-ost (GitHub)'],
    downtime:'Zero', rollback:'Rollback script', complexity:'Medium', bestFor:'Any production database change',
  },
  {
    id:'polyglot', icon:'🗄️', title:'Polyglot Persistence',
    color:'#fb7185', glow:'rgba(251,113,133,0.2)',
    category:'database', catLabel:'Database',
    risk:'Med', riskClass:'badge-med',
    desc:'Use the right database type for each job — relational for transactions, document for flexible schemas, graph for relationships, vector for AI.',
    stats:[{label:'Fit',value:'Per-domain'},{label:'Flexibility',value:'High'},{label:'Complexity',value:'High'}],
    how:['Map each data domain to its optimal storage type','Use RDBMS for financial data requiring ACID transactions','Use document stores for flexible, user-generated content','Use Redis for ephemeral sessions, rate limits, pub-sub','Use vector DB for semantic search and AI embedding storage'],
    when:['Single database type is a poor fit for multiple data patterns','You\'re adopting AI features requiring vector similarity search','Different teams own different data domains independently','Performance requirements vary wildly across data access patterns'],
    pros:['Each data domain uses its most performant and fitting store','Teams can independently choose the best tool for their needs','Vector search enables semantic AI features natively','Reduces impedance mismatch between data shape and storage model'],
    cons:['Multiple databases increase operational and monitoring overhead','Transactions across different stores require application-level sagas','Team expertise must cover multiple database technologies','Data consistency across stores needs careful choreography'],
    tools:['PostgreSQL','MongoDB','Redis','Pinecone / pgvector','Neo4j'],
    downtime:'None', rollback:'Per-store strategy', complexity:'High', bestFor:'AI-native apps, diverse data domains',
  },

  /* ── ARCHITECTURE ── */
  {
    id:'event-sourcing', icon:'📜', title:'Event Sourcing',
    color:'#818cf8', glow:'rgba(129,140,248,0.2)',
    category:'architecture', catLabel:'Architecture',
    risk:'High', riskClass:'badge-high',
    desc:'Store the full history of state changes as an immutable event log — current state is derived by replaying events, not stored directly.',
    stats:[{label:'Audit Log',value:'Built-in'},{label:'Rollback',value:'Replay'},{label:'Complexity',value:'Very High'}],
    how:['Model every state change as an immutable domain event','Persist events to an append-only event store (never update/delete)','Derive current state by replaying the event sequence','Build read-side projections (materialized views) from events','Use snapshots to avoid replaying the entire history on load'],
    when:['Full audit history is a regulatory or business requirement','You need the ability to replay history to fix projection bugs','Domain logic is naturally expressed as a series of events','Building a CQRS system where read and write models differ'],
    pros:['Complete audit trail of every state change built-in','Time-travel debugging — inspect system state at any point in time','Replay events to rebuild read models or fix past processing bugs','Natural fit for event-driven and reactive architectures'],
    cons:['Event schema evolution is difficult and must be versioned','Querying current state requires projections or snapshots','Developer mindset shift away from CRUD is challenging','Eventual consistency between write store and read projections'],
    tools:['EventStoreDB','Axon Framework','Marten (PostgreSQL)','Kafka (as event store)','Sequelize'],
    downtime:'None', rollback:'Replay with corrected handler', complexity:'Very High', bestFor:'Finance, compliance, audit-heavy domains',
  },
  {
    id:'circuit-breaker', icon:'🔌', title:'Circuit Breaker',
    color:'#f97316', glow:'rgba(249,115,22,0.2)',
    category:'architecture', catLabel:'Architecture',
    risk:'Low', riskClass:'badge-low',
    desc:'Wrap downstream service calls with a circuit breaker — fail fast when dependencies are unhealthy, prevent cascade failures.',
    stats:[{label:'Resilience',value:'High'},{label:'Recovery',value:'Auto'},{label:'Complexity',value:'Medium'}],
    how:['Wrap all outbound service calls in a circuit breaker wrapper','Track failure rate in a rolling time window per dependency','Open the circuit when failure rate exceeds threshold (e.g., 50%)','Return fallback response immediately when circuit is open','Half-open: probe with a single request to test recovery'],
    when:['Your service depends on external APIs or microservices','Downstream failures should not cascade into full outages','You need graceful degradation with fallback behavior','Load on a struggling downstream should be reduced, not amplified'],
    pros:['Prevents cascade failures from taking down your entire system','Reduces load on struggling downstream services automatically','Fast failure — users get immediate errors vs hanging requests','Automatic recovery testing without operator intervention'],
    cons:['Fallback logic for every downstream call must be designed','Threshold tuning requires production traffic data to calibrate','Open circuits can hide real downstream degradation from monitoring','Adds code complexity around every service boundary'],
    tools:['Resilience4j','Hystrix (Netflix OSS)','Polly (.NET)','Istio (service mesh)','Envoy proxy'],
    downtime:'None', rollback:'Adjust thresholds', complexity:'Medium', bestFor:'Distributed systems, API-dependent services',
  },
  {
    id:'saga', icon:'🔗', title:'Saga Pattern',
    color:'#22d3ee', glow:'rgba(34,211,238,0.2)',
    category:'architecture', catLabel:'Architecture',
    risk:'High', riskClass:'badge-high',
    desc:'Manage distributed transactions across microservices without a 2PC lock — use compensating transactions to roll back on failure.',
    stats:[{label:'Consistency',value:'Eventual'},{label:'Coupling',value:'Low'},{label:'Complexity',value:'Very High'}],
    how:['Break a distributed transaction into a sequence of local transactions','Use choreography (events) or orchestration (central coordinator)','Each step publishes a success event triggering the next service','On failure, trigger compensating transactions in reverse order','Persist saga state to handle crashes and resume from last checkpoint'],
    when:['A business process spans multiple microservices and databases','ACID transactions across services are not possible','You need eventual consistency with clear rollback semantics','Long-running business workflows that can span minutes or hours'],
    pros:['Achieves consistency across services without distributed locks','Each service remains loosely coupled — no shared transactions','Compensating transactions provide explicit rollback semantics','Works asynchronously — long-running workflows are natural'],
    cons:['Compensating transactions must be idempotent and carefully designed','Debugging failed sagas across services requires full tracing','Intermediate inconsistent states are visible to other services','Orchestration-based sagas create a central orchestrator bottleneck'],
    tools:['Temporal.io','MassTransit','Conductor (Netflix)','Axon Framework','Apache Camel'],
    downtime:'None', rollback:'Compensating transactions', complexity:'Very High', bestFor:'Multi-service financial and order workflows',
  },
  {
    id:'strangler-fig', icon:'🌿', title:'Strangler Fig Migration',
    color:'#86efac', glow:'rgba(134,239,172,0.2)',
    category:'architecture', catLabel:'Architecture',
    risk:'Low', riskClass:'badge-low',
    desc:'Migrate a legacy monolith incrementally — grow the new system around the old one, gradually strangling it until nothing remains.',
    stats:[{label:'Risk',value:'Low'},{label:'Rollback',value:'Easy'},{label:'Complexity',value:'Medium'}],
    how:['Place a facade (proxy / API gateway) in front of the monolith','New features land in the new system only — never the monolith','Incrementally migrate existing capabilities to the new system','Re-route traffic for each migrated feature at the facade layer','Decommission monolith modules as they are fully replaced'],
    when:['You need to modernize a legacy system without a big-bang rewrite','The monolith cannot be taken offline for a cutover migration','Risk tolerance is low — incremental migration is required','Team needs to continue shipping features during the migration'],
    pros:['Zero-downtime migration — old and new run in parallel','Easy rollback — flip traffic back at the facade at any time','Team can build new system skills gradually while maintaining old','No "big bang" rewrite risk — value delivered continuously'],
    cons:['Maintaining two systems simultaneously increases overhead','Data synchronization between old and new is complex','Migration can stall if new system is never prioritized over features','Facade complexity grows as routing rules multiply'],
    tools:['NGINX / Envoy (facade proxy)','AWS API Gateway','Kong','Feature Flags (traffic routing)','Terraform (infra for new system)'],
    downtime:'None', rollback:'Facade traffic reroute', complexity:'Medium', bestFor:'Legacy system modernization projects',
  },
  {
    id:'hexagonal', icon:'⬡', title:'Hexagonal Architecture',
    color:'#a78bfa', glow:'rgba(167,139,250,0.2)',
    category:'architecture', catLabel:'Architecture',
    risk:'Low', riskClass:'badge-low',
    desc:'Isolate your core business logic from frameworks, databases, and external services — test domain logic without any infrastructure.',
    stats:[{label:'Testability',value:'Excellent'},{label:'Portability',value:'High'},{label:'Complexity',value:'Medium'}],
    how:['Define the domain core with pure business logic — no framework imports','Create input ports: interfaces the core exposes to the outside','Create output ports: interfaces the core requires from infrastructure','Implement adapters for each port (HTTP adapter, SQL adapter, etc.)','Swap any adapter for a test double in unit and integration tests'],
    when:['Business logic is complex and must be tested in complete isolation','You want to swap databases, frameworks, or transport layers freely','Domain-Driven Design is being applied to the codebase','Team struggles with tests that are tightly coupled to infrastructure'],
    pros:['Domain logic is 100% testable without starting a database or server','Technology decisions are fully deferred — swap adapters freely','Clean separation of concerns makes the codebase easy to navigate','Framework upgrades only affect adapter code, not domain code'],
    cons:['More files and abstractions than a simple layered architecture','Over-engineering risk for small, CRUD-dominated applications','Requires team discipline — easy to leak infrastructure concerns in','Learning curve for teams unfamiliar with ports-and-adapters thinking'],
    tools:['Domain-Driven Design patterns','Clean Architecture guidelines','NestJS (opinionated structure)','Onion Architecture pattern','Dependency injection containers'],
    downtime:'None', rollback:'N/A (design pattern)', complexity:'Medium', bestFor:'Complex domain logic, DDD projects',
  },
];

const checklist = [
  { title:'CI/CD Pipeline', items:['Automated tests run on every PR','Build artifacts are versioned and stored','Staging environment mirrors production','Deployment triggered automatically on merge'] },
  { title:'Monitoring & Alerts', items:['Error rate alerts configured','Latency / p99 dashboards exist','Deployment events annotated in dashboards','On-call runbooks are up to date'] },
  { title:'Rollback Readiness', items:['Rollback procedure is documented','Previous version artifact is retained','Database migrations are reversible','Rollback has been tested in staging'] },
  { title:'Frontend Health', items:['Core Web Vitals tracked in CI (LCP, CLS, FID)','Bundle size budget enforced on every PR','Lighthouse score above 90 in staging','Visual regression tests protect critical UI'] },
  { title:'Backend Health', items:['API contract tested with integration suite','Rate limiting and timeout policies in place','Dependency health checks exposed on /health endpoint','Circuit breakers configured for all downstream calls'] },
  { title:'Database Readiness', items:['Schema migration scripts tested on prod-size dataset','Slow query monitoring and alerts active','Read replica lag below acceptable threshold','Backup and point-in-time recovery verified'] },
  { title:'Security & Compliance', items:['Secrets injected at runtime (not baked in)','Dependencies scanned for CVEs in CI','Least-privilege IAM roles for deploy agents','Deployment audit log is retained'] },
];

/* ════════════════════════════════════════════════════════
   STATE
════════════════════════════════════════════════════════ */
let currentStrategy = null;
let activeFilter = 'all';
let activeCategory = 'all';
let searchQuery = '';
let favorites = [];
let checklistState = {};

/* ════════════════════════════════════════════════════════
   LOCAL STORAGE
════════════════════════════════════════════════════════ */
const ls = {
  get: (k, d) => { try { const v = localStorage.getItem(k); return v !== null ? JSON.parse(v) : d; } catch { return d; } },
  set: (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} },
};

/* ════════════════════════════════════════════════════════
   THREE.JS — OPTIMIZED 3D BACKGROUND
════════════════════════════════════════════════════════ */
function initThreeJS() {
  const canvas = document.getElementById('bg3d');
  if (!canvas || typeof THREE === 'undefined') return;

  // Skip on low-end devices
  if (navigator.hardwareConcurrency <= 2) { canvas.style.display='none'; return; }

  const W = window.innerWidth, H = window.innerHeight;
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: false });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
  renderer.setSize(W, H);
  renderer.setClearColor(0x000000, 0);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(60, W / H, 0.1, 200);
  camera.position.z = 40;

  const group = new THREE.Group();
  scene.add(group);

  const NODE_COUNT = 28;
  const nodes = [];

  const cyanCol   = new THREE.Color(0x00d9ff);
  const violetCol = new THREE.Color(0x7c3aed);
  const goldCol   = new THREE.Color(0xf0c040);

  for (let i = 0; i < NODE_COUNT; i++) {
    const r = Math.random() > 0.5 ? 0.09 : 0.06;
    const geo = new THREE.SphereGeometry(r, 6, 6);
    const col = Math.random() > 0.6 ? cyanCol : (Math.random() > 0.5 ? violetCol : goldCol);
    const mat = new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.6 });
    const mesh = new THREE.Mesh(geo, mat);
    const spread = 35;
    mesh.position.set(
      (Math.random() - 0.5) * spread,
      (Math.random() - 0.5) * spread * 0.7,
      (Math.random() - 0.5) * 18
    );
    group.add(mesh);
    nodes.push({
      mesh,
      ox: mesh.position.x, oy: mesh.position.y,
      speed: 0.3 + Math.random() * 0.5,
      phase: Math.random() * Math.PI * 2,
      pulsePhase: Math.random() * Math.PI * 2,
    });
  }

  const lineMat = new THREE.LineBasicMaterial({ color: 0x00d9ff, transparent: true, opacity: 0.06 });
  const CONNECT_DIST = 11;
  for (let i = 0; i < nodes.length; i++) {
    for (let j = i + 1; j < nodes.length; j++) {
      const d = nodes[i].mesh.position.distanceTo(nodes[j].mesh.position);
      if (d < CONNECT_DIST) {
        const geo = new THREE.BufferGeometry().setFromPoints([nodes[i].mesh.position.clone(), nodes[j].mesh.position.clone()]);
        const line = new THREE.Line(geo, lineMat.clone());
        line.material.opacity = 0.02 + (1 - d / CONNECT_DIST) * 0.07;
        group.add(line);
      }
    }
  }

  let mx = 0, my = 0;
  window.addEventListener('mousemove', (e) => {
    mx = (e.clientX / window.innerWidth  - 0.5) * 2;
    my = (e.clientY / window.innerHeight - 0.5) * 2;
  }, { passive: true });

  let lastTime = 0;
  function animate(t = 0) {
    requestAnimationFrame(animate);
    // Throttle to 30fps for performance
    if (t - lastTime < 33) return;
    lastTime = t;
    const time = t * 0.001;
    nodes.forEach(n => {
      n.mesh.position.x = n.ox + Math.sin(time * n.speed * 0.4 + n.phase) * 1.1;
      n.mesh.position.y = n.oy + Math.cos(time * n.speed * 0.3 + n.phase) * 0.8;
      n.mesh.material.opacity = 0.35 + 0.4 * (0.5 + 0.5 * Math.sin(time * 1.2 + n.pulsePhase));
    });
    group.rotation.y += (mx * 0.05 - group.rotation.y) * 0.03;
    group.rotation.x += (-my * 0.03 - group.rotation.x) * 0.03;
    group.rotation.z = Math.sin(time * 0.07) * 0.04;
    renderer.render(scene, camera);
  }
  animate();

  window.addEventListener('resize', () => {
    const w = window.innerWidth, h = window.innerHeight;
    renderer.setSize(w, h);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }, { passive: true });
}

/* ════════════════════════════════════════════════════════
   COUNTER ANIMATION
════════════════════════════════════════════════════════ */
function animateCounters() {
  document.querySelectorAll('.hm-num[data-target]').forEach(el => {
    const target = parseInt(el.dataset.target);
    const dur = 1400;
    const start = performance.now();
    function step(now) {
      const p = Math.min((now - start) / dur, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(eased * target);
      if (p < 1) requestAnimationFrame(step);
      else el.textContent = target;
    }
    requestAnimationFrame(step);
  });
}

/* ════════════════════════════════════════════════════════
   SCROLL REVEAL
════════════════════════════════════════════════════════ */
function initScrollReveal() {
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in-view'); io.unobserve(e.target); } });
  }, { threshold: 0.1 });
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));
}

/* ════════════════════════════════════════════════════════
   CARD 3D TILT
════════════════════════════════════════════════════════ */
function applyCardTilt(card) {
  card.addEventListener('mousemove', (e) => {
    const r = card.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width  - 0.5;
    const y = (e.clientY - r.top)  / r.height - 0.5;
    card.style.transform = `perspective(900px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg) translateZ(8px)`;
    card.style.setProperty('--mx', `${(x + 0.5) * 100}%`);
    card.style.setProperty('--my', `${(y + 0.5) * 100}%`);
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = 'perspective(900px) rotateY(0deg) rotateX(0deg) translateZ(0px)';
  });
}

/* ════════════════════════════════════════════════════════
   INIT
════════════════════════════════════════════════════════ */
document.addEventListener('DOMContentLoaded', () => {
  applyTheme(ls.get('dk_theme', 'dark'));

  initThreeJS();
  initScrollReveal();
  buildSkeleton();

  setTimeout(() => {
    document.getElementById('skeletonView').style.display = 'none';
    const main = document.getElementById('mainContent');
    main.style.display = 'block';
    renderCards();
    renderTable();
    renderChecklist();
    updateFavBadge();
    bindNavScroll();
    initScrollReveal();
    recentlyViewed = ls.get('dk_recently_viewed', []);
    renderRecentlyViewed();
    setTimeout(bootAuth, 100);
    setTimeout(initDeepLink, 200);
    initBackToTop();
  }, 650);

  const heroMetrics = document.querySelector('.hero-metrics');
  if (heroMetrics) {
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { animateCounters(); io.disconnect(); }
    }, { threshold: 0.5 });
    io.observe(heroMetrics);
  }
});

/* ════════════════════════════════════════════════════════
   SKELETON
════════════════════════════════════════════════════════ */
function buildSkeleton() {
  const grid = document.getElementById('skeletonGrid');
  for (let i = 0; i < 6; i++) {
    grid.innerHTML += `<div class="sk-card"><div class="sk-top"><div class="skeleton sk-icon"></div><div class="skeleton sk-badge"></div></div><div class="skeleton sk-t"></div><div class="skeleton sk-l1"></div><div class="skeleton sk-l2"></div></div>`;
  }
}

/* ════════════════════════════════════════════════════════
   RENDER CARDS
════════════════════════════════════════════════════════ */
function renderCards() {
  const grid = document.getElementById('strategyGrid');
  grid.innerHTML = '';
  strategies.forEach((s, i) => {
    const card = createCard(s, i);
    grid.appendChild(card);
    applyCardTilt(card);
  });
  applyFilters();
}

function createCard(s, i) {
  const saved = favorites.includes(s.id);
  const card  = document.createElement('div');
  card.className = 'strategy-card';
  card.id = `card-${s.id}`;
  card.style.cssText = `--card-color:${s.color};--card-glow:${s.glow};animation-delay:${i * 0.05}s`;

  card.innerHTML = `
    <div class="card-header">
      <div class="card-icon">${s.icon}</div>
      <div class="card-top-right">
        <button class="card-fav-btn ${saved ? 'saved' : ''}" id="fav-${s.id}"
          onclick="event.stopPropagation();toggleFavorite('${s.id}')" title="Save">
          ${saved ? '❤️' : '🤍'}
        </button>
        <span class="card-badge ${s.riskClass}">Risk: ${s.risk}</span>
      </div>
    </div>
    <div class="card-cat-tag">${s.catLabel}</div>
    <div class="card-title">${s.title}</div>
    <div class="card-desc">${s.desc}</div>`;

  card.addEventListener('click', () => openDetail(s, card));
  return card;
}

/* ════════════════════════════════════════════════════════
   SEARCH & FILTER
════════════════════════════════════════════════════════ */
function handleSearch(val) {
  searchQuery = val.trim().toLowerCase();
  document.getElementById('searchClearBtn').style.display = searchQuery ? 'block' : 'none';
  applyFilters();
}

function clearSearch() {
  searchQuery = '';
  const inp = document.getElementById('searchInput');
  if (inp) inp.value = '';
  document.getElementById('searchClearBtn').style.display = 'none';
  applyFilters();
}

function setFilter(filter, btn) {
  activeFilter = filter;
  document.querySelectorAll('.fpill').forEach(p => p.classList.remove('active'));
  if (btn) btn.classList.add('active');
  applyFilters();
}

function setCategory(cat, btn) {
  activeCategory = cat;
  document.querySelectorAll('.cat-tab').forEach(t => t.classList.remove('active'));
  if (btn) btn.classList.add('active');
  applyFilters();
}

function applyFilters() {
  let visible = 0;
  strategies.forEach(s => {
    const card = document.getElementById(`card-${s.id}`);
    if (!card) return;
    const q = searchQuery;
    const matchSearch = !q || s.title.toLowerCase().includes(q) || s.desc.toLowerCase().includes(q)
      || s.tools.some(t => t.toLowerCase().includes(q)) || s.catLabel.toLowerCase().includes(q)
      || s.how.some(h => h.toLowerCase().includes(q));
    const matchFilter = activeFilter === 'all' || (activeFilter === 'favorites' && favorites.includes(s.id)) || s.risk === activeFilter;
    const matchCat    = activeCategory === 'all' || s.category === activeCategory;

    if (matchSearch && matchFilter && matchCat) { card.classList.remove('hidden'); visible++; }
    else card.classList.add('hidden');
  });

  const info  = document.getElementById('searchInfo');
  const empty = document.getElementById('emptyState');

  if (searchQuery || activeFilter !== 'all' || activeCategory !== 'all') {
    const fLabel = activeFilter === 'favorites' ? 'Saved' : activeFilter !== 'all' ? `${activeFilter} Risk` : '';
    const cLabel = activeCategory !== 'all' ? activeCategory.replace(/-/g, ' ') : '';
    let msg = `Showing <strong>${visible}</strong> of <strong>${strategies.length}</strong> strategies`;
    if (searchQuery) msg += ` — "<strong>${esc(searchQuery)}</strong>"`;
    if (fLabel || cLabel) msg += ` — ${[fLabel, cLabel].filter(Boolean).join(', ')}`;
    info.innerHTML = `🔍 ${msg}`;
    info.style.display = 'flex';
  } else {
    info.style.display = 'none';
  }

  empty.style.display = visible === 0 ? 'block' : 'none';
}

const esc = s => s.replace(/[&<>"']/g, m => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));

/* ════════════════════════════════════════════════════════
   FAVORITES
════════════════════════════════════════════════════════ */
async function toggleFavorite(id) {
  const btn = document.getElementById(`fav-${id}`);

  if (!AuthAPI.isLoggedIn()) {
    showToast('🔒', 'Please log in to save favorites', 'warn');
    openAuthModal('login');
    return;
  }

  try {
    const saved = await FavoritesAPI.toggle(id);
    if (saved) {
      if (!favorites.includes(id)) favorites.push(id);
      if (btn) { btn.textContent = '❤️'; btn.classList.add('saved','pulse'); setTimeout(() => btn.classList.remove('pulse'), 400); }
      showToast('❤️', 'Strategy saved to favorites!', 'success');
    } else {
      favorites = favorites.filter(f => f !== id);
      if (btn) { btn.textContent = '🤍'; btn.classList.remove('saved'); }
      showToast('🤍', 'Removed from favorites', 'info');
    }
  } catch (err) {
    showToast('⚠️', 'Could not update favorite', 'warn');
  }

  updateFavBadge();
  updateDetailFavBtn();
  if (activeFilter === 'favorites') applyFilters();
}

function toggleFavoriteForCurrent() { if (currentStrategy) toggleFavorite(currentStrategy.id); }

function updateFavBadge() {
  const b = document.getElementById('favCount');
  if (!b) return;
  b.style.display = favorites.length ? 'flex' : 'none';
  b.textContent = favorites.length;
}

function updateDetailFavBtn() {
  if (!currentStrategy) return;
  const saved = favorites.includes(currentStrategy.id);
  const btn = document.getElementById('detailFavBtn');
  const lbl = document.getElementById('detailFavLabel');
  if (btn) btn.classList.toggle('saved', saved);
  if (lbl) lbl.textContent = saved ? 'Saved ❤️' : 'Save';
}

function goToFavorites() {
  setFilter('favorites', document.querySelector('[data-filter=favorites]'));
  const el = document.getElementById('strategies');
  if (el) el.scrollIntoView({ behavior: 'smooth' });
  const wrap = document.getElementById('searchBarWrap');
  wrap.classList.add('open');
}

/* ════════════════════════════════════════════════════════
   DETAIL PANEL
════════════════════════════════════════════════════════ */
function openDetail(s, cardEl) {
  currentStrategy = s;
  document.querySelectorAll('.strategy-card').forEach(c => c.classList.remove('active'));
  cardEl.classList.add('active');

  document.getElementById('detailCatTag').textContent = `// ${s.catLabel}`;
  const title = document.getElementById('detailTitle');
  title.textContent = `${s.icon} ${s.title}`;
  title.style.color = s.color;

  const glowBar = document.getElementById('detailGlowBar');
  if (glowBar) glowBar.style.background = `linear-gradient(90deg, transparent, ${s.color}, ${s.glow ? s.glow.replace(/0\.\d+\)/, '0.6)') : s.color}, transparent)`;

  document.getElementById('detailStats').innerHTML = s.stats.map(st => `
    <div class="stat-box">
      <div class="stat-label">${st.label}</div>
      <div class="stat-value" style="color:${s.color};text-shadow:0 0 16px ${s.glow}">${st.value}</div>
    </div>`).join('');

  renderList('detailHow',  s.how);
  renderList('detailWhen', s.when);
  renderList('detailPros', s.pros);
  renderList('detailCons', s.cons);

  document.getElementById('detailTools').innerHTML = s.tools.map(t => {
    const desc = toolDescriptions[t] || '';
    return `<span class="tool-chip"${desc ? ` data-tooltip="${desc}"` : ''}>${t}</span>`;
  }).join('');

  updateDetailFavBtn();

  const panel = document.getElementById('detailPanel');
  panel.classList.add('visible');
  setTimeout(() => panel.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 50);

  trackRecentlyViewed(s);
  updateURLHash(s.id);
}

function renderList(id, items) {
  document.getElementById(id).innerHTML = items.map(i => `<li>${i}</li>`).join('');
}

function closeDetail() {
  document.getElementById('detailPanel').classList.remove('visible');
  document.querySelectorAll('.strategy-card').forEach(c => c.classList.remove('active'));
  currentStrategy = null;
  updateURLHash(null);
}

/* ════════════════════════════════════════════════════════
   COMPARISON TABLE
════════════════════════════════════════════════════════ */
function renderTable() {
  const tbody = document.getElementById('comparisonTable');
  tbody.innerHTML = '';
  strategies.forEach(s => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td><span class="dot" style="background:${s.color};box-shadow:0 0 8px ${s.glow}"></span>${s.title}</td>
      <td style="font-family:'JetBrains Mono',monospace;font-size:.82rem">${s.downtime}</td>
      <td style="font-family:'JetBrains Mono',monospace;font-size:.82rem">${s.rollback}</td>
      <td style="font-family:'JetBrains Mono',monospace;font-size:.82rem">${s.complexity}</td>
      <td style="color:var(--text2);font-size:.82rem">${s.bestFor}</td>`;
    tbody.appendChild(tr);
  });
}

/* ════════════════════════════════════════════════════════
   CHECKLIST
════════════════════════════════════════════════════════ */
function renderChecklist() {
  const grid = document.getElementById('checklistGrid');
  grid.innerHTML = '';
  checklist.forEach(g => grid.appendChild(buildChecklistGroup(g)));
  updateOverall();
}

function buildChecklistGroup(group) {
  const div = document.createElement('div');
  div.className = 'checklist-group';
  const key = group.title.replace(/\s/g,'');

  div.innerHTML = `
    <h4>${group.title}</h4>
    ${group.items.map((item, i) => {
      const id = `chk-${key}-${i}`;
      const checked = checklistState[id] ? 'checked' : '';
      return `<div class="check-item">
        <input type="checkbox" id="${id}" ${checked} onchange="onCheck(this,'${key}',${group.items.length})">
        <label for="${id}">${item}</label>
      </div>`;
    }).join('')}
    <div class="progress-bar-wrap"><div class="progress-bar-fill" id="prog-${key}"></div></div>
    <div class="progress-label" id="lbl-${key}">0 / ${group.items.length}</div>`;

  setTimeout(() => refreshGroupProgress(key, group.items.length), 10);
  return div;
}

async function onCheck(cb, key, total) {
  checklistState[cb.id] = cb.checked;
  refreshGroupProgress(key, total);
  updateOverall();
  if (cb.checked) showToast('✅', 'Item completed!', 'success');

  if (AuthAPI.isLoggedIn()) {
    try {
      await ChecklistAPI.toggleItem(cb.id);
    } catch (err) {
      console.error('Checklist sync error:', err.message);
    }
  }
}

function refreshGroupProgress(key, total) {
  const grp = document.getElementById('prog-' + key)?.closest('.checklist-group');
  if (!grp) return;
  const done = grp.querySelectorAll('input:checked').length;
  const bar  = document.getElementById('prog-' + key);
  const lbl  = document.getElementById('lbl-' + key);
  if (bar) bar.style.width = (done / total * 100) + '%';
  if (lbl) lbl.textContent = `${done} / ${total} complete`;
}

function updateOverall() {
  const all  = document.querySelectorAll('#checklistGrid input[type=checkbox]');
  const done = document.querySelectorAll('#checklistGrid input[type=checkbox]:checked');
  const pct  = all.length ? Math.round(done.length / all.length * 100) : 0;
  const bar  = document.getElementById('overallProgress');
  const pctEl= document.getElementById('overallPct');
  if (bar)   bar.style.width = pct + '%';
  if (pctEl) pctEl.textContent = pct + '%';
}

/* ════════════════════════════════════════════════════════
   THEME
════════════════════════════════════════════════════════ */
function toggleTheme() {
  const cur = document.documentElement.getAttribute('data-theme') || 'dark';
  const next = cur === 'dark' ? 'light' : 'dark';
  applyTheme(next); ls.set('dk_theme', next);
  showToast(next === 'dark' ? '🌙' : '☀️', `Switched to ${next} mode`, 'info');
}
function applyTheme(t) {
  document.documentElement.setAttribute('data-theme', t);
  const icon = document.getElementById('themeIcon');
  if (icon) icon.textContent = t === 'dark' ? '🌙' : '☀️';
}

/* ════════════════════════════════════════════════════════
   SEARCH BAR
════════════════════════════════════════════════════════ */
function toggleSearch() {
  const w = document.getElementById('searchBarWrap');
  const open = w.classList.toggle('open');
  if (open) setTimeout(() => document.getElementById('searchInput').focus(), 350);
}

/* ════════════════════════════════════════════════════════
   MOBILE MENU
════════════════════════════════════════════════════════ */
function toggleMobileMenu() {
  const l = document.getElementById('navLinks');
  const b = document.getElementById('hamburger');
  const o = document.getElementById('navOverlay');
  const open = l.classList.toggle('open');
  b.classList.toggle('open', open);
  o.classList.toggle('visible', open);
  document.body.style.overflow = open ? 'hidden' : '';
}
function closeMobileMenu() {
  ['navLinks','hamburger'].forEach(id => document.getElementById(id)?.classList.remove('open'));
  document.getElementById('navOverlay')?.classList.remove('visible');
  document.body.style.overflow = '';
}

/* ════════════════════════════════════════════════════════
   NAVBAR SCROLL
════════════════════════════════════════════════════════ */
function bindNavScroll() {
  const nav = document.getElementById('navbar');
  window.addEventListener('scroll', () => nav.classList.toggle('scrolled', scrollY > 20), { passive: true });
}

function scrollToStrategies() {
  document.getElementById('strategies')?.scrollIntoView({ behavior: 'smooth' });
}

/* ════════════════════════════════════════════════════════
   TOAST
════════════════════════════════════════════════════════ */
function showToast(icon, msg, type = 'info') {
  const c = document.getElementById('toastContainer');
  const t = document.createElement('div');
  t.className = `toast toast-${type}`;
  t.innerHTML = `<span>${icon}</span><span>${msg}</span>`;
  c.appendChild(t);
  setTimeout(() => { t.classList.add('exiting'); setTimeout(() => t.remove(), 300); }, 3000);
}

/* ════════════════════════════════════════════════════════
   FEEDBACK MODAL
════════════════════════════════════════════════════════ */
function openFeedbackModal() {
  document.getElementById('feedbackModal').classList.add('open');
  document.body.style.overflow = 'hidden';
  setTimeout(() => document.getElementById('feedbackName').focus(), 200);
}
function closeFeedbackModal() {
  document.getElementById('feedbackModal').classList.remove('open');
  document.body.style.overflow = '';
  clearErrors();
}
function handleOverlayClick(e, id) { if (e.target.id === id) closeFeedbackModal(); }

function clearErrors() {
  [['feedbackName','nameErr'],['feedbackEmail','emailErr'],['feedbackMsg','msgErr']].forEach(([inp, err]) => {
    document.getElementById(inp)?.classList.remove('error');
    const e = document.getElementById(err); if (e) e.textContent = '';
  });
}

function submitFeedback() {
  clearErrors();
  const name  = document.getElementById('feedbackName').value.trim();
  const email = document.getElementById('feedbackEmail').value.trim();
  const msg   = document.getElementById('feedbackMsg').value.trim();
  let ok = true;
  const setErr = (inp, err, txt) => { document.getElementById(inp).classList.add('error'); document.getElementById(err).textContent = txt; ok = false; };
  if (!name  || name.length < 2)                     setErr('feedbackName', 'nameErr', 'Name must be at least 2 characters.');
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) setErr('feedbackEmail', 'emailErr', 'Please enter a valid email.');
  if (!msg   || msg.length < 10)                     setErr('feedbackMsg',  'msgErr',  'Message must be at least 10 characters.');
  if (!ok) { showToast('⚠️','Please fix the errors above','warn'); return; }
  const btn = document.getElementById('submitTxt');
  if (btn) btn.textContent = 'Sending…';
  setTimeout(() => {
    closeFeedbackModal();
    ['feedbackName','feedbackEmail','feedbackMsg'].forEach(id => { const el = document.getElementById(id); if (el) el.value = ''; });
    if (btn) btn.textContent = 'Send Message';
    showToast('🎉','Message sent! Thank you.','success');
  }, 900);
}

/* ════════════════════════════════════════════════════════
   KEYBOARD — only ESC
════════════════════════════════════════════════════════ */
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') { closeFeedbackModal(); closeDetail(); closeMobileMenu(); }
});

/* ════════════════════════════════════════════════════════
   BACK TO TOP
════════════════════════════════════════════════════════ */
function initBackToTop() {
  const btn = document.getElementById('backToTop');
  if (!btn) return;
  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', scrollY > 400);
  }, { passive: true });
}
function scrollToTop() { window.scrollTo({ top: 0, behavior: 'smooth' }); }

/* ════════════════════════════════════════════════════════
   DEEP LINKING
════════════════════════════════════════════════════════ */
function initDeepLink() {
  const hash = location.hash;
  if (hash && hash.startsWith('#strategy=')) {
    const id = hash.replace('#strategy=', '');
    const s  = strategies.find(s => s.id === id);
    if (s) {
      setTimeout(() => {
        const card = document.getElementById(`card-${s.id}`);
        if (card) { openDetail(s, card); card.scrollIntoView({ behavior: 'smooth', block: 'center' }); }
      }, 400);
    }
  }
}
function updateURLHash(id) {
  if (history.replaceState) history.replaceState(null, '', id ? `#strategy=${id}` : location.pathname);
}

/* ════════════════════════════════════════════════════════
   COPY STRATEGY LINK
════════════════════════════════════════════════════════ */
function copyStrategyLink() {
  if (!currentStrategy) return;
  const url = `${location.origin}${location.pathname}#strategy=${currentStrategy.id}`;
  navigator.clipboard?.writeText(url).then(() => {
    const btn = document.getElementById('detailCopyBtn');
    if (btn) { btn.classList.add('copied'); setTimeout(() => btn.classList.remove('copied'), 2000); }
    showToast('🔗', 'Link copied to clipboard!', 'success');
  }).catch(() => showToast('⚠️', 'Could not copy link', 'warn'));
}

/* ════════════════════════════════════════════════════════
   RECENTLY VIEWED
════════════════════════════════════════════════════════ */
let recentlyViewed = [];
function trackRecentlyViewed(s) {
  recentlyViewed = recentlyViewed.filter(id => id !== s.id);
  recentlyViewed.unshift(s.id);
  if (recentlyViewed.length > 5) recentlyViewed = recentlyViewed.slice(0, 5);
  ls.set('dk_recently_viewed', recentlyViewed);
  renderRecentlyViewed();
}
function renderRecentlyViewed() {
  const wrap  = document.getElementById('recentlyViewedWrap');
  const strip = document.getElementById('recentlyViewedStrip');
  if (!wrap || !strip) return;
  const items = recentlyViewed.map(id => strategies.find(s => s.id === id)).filter(Boolean);
  if (items.length < 2) { wrap.style.display = 'none'; return; }
  wrap.style.display = 'block';
  strip.innerHTML = items.map(s => `
    <button class="rv-pill" onclick="openDetail(strategies.find(x=>x.id==='${s.id}'),document.getElementById('card-${s.id}'))" style="--rv-color:${s.color}">
      <span class="rv-icon">${s.icon}</span><span class="rv-name">${s.title}</span>
    </button>`).join('');
}

/* ════════════════════════════════════════════════════════
   EXPORT CHECKLIST
════════════════════════════════════════════════════════ */
function exportChecklist() {
  const allBoxes  = document.querySelectorAll('#checklistGrid input[type=checkbox]');
  const doneBoxes = document.querySelectorAll('#checklistGrid input[type=checkbox]:checked');
  const pct = allBoxes.length ? Math.round(doneBoxes.length / allBoxes.length * 100) : 0;
  let lines = ['DeployKit — Deployment Readiness Checklist','='.repeat(44),
    `Generated: ${new Date().toLocaleDateString('en-US',{year:'numeric',month:'long',day:'numeric'})}`,
    `Overall Readiness: ${pct}% (${doneBoxes.length}/${allBoxes.length} items complete)`, ''];
  checklist.forEach(group => {
    lines.push(`\n── ${group.title} ──`);
    group.items.forEach((item, i) => {
      const id = `chk-${group.title.replace(/\s/g,'')}-${i}`;
      lines.push(`  ${checklistState[id] ? '✅' : '⬜'}  ${item}`);
    });
  });
  lines.push('\n' + '='.repeat(44), 'Generated by DeployKit');
  const blob = new Blob([lines.join('\n')], { type: 'text/plain' });
  const a = Object.assign(document.createElement('a'), { href: URL.createObjectURL(blob), download: 'deploykit-checklist.txt' });
  a.click(); URL.revokeObjectURL(a.href);
  showToast('📥', 'Checklist exported!', 'success');
}

/* ════════════════════════════════════════════════════════
   TOOL TOOLTIPS
════════════════════════════════════════════════════════ */
const toolDescriptions = {
  'AWS Elastic Beanstalk':'Managed PaaS for deploying apps on AWS with auto-scaling',
  'Azure Deployment Slots':'Swap staging↔production environments in Azure App Service',
  'NGINX / HAProxy':'High-performance load balancers for traffic routing',
  'Kubernetes dual Deployments':'Run two k8s Deployments and switch Service selector',
  'Argo Rollouts':'Progressive delivery for Kubernetes with canary & blue-green',
  'Flagger':'Automated canary deployments using service mesh metrics',
  'LaunchDarkly':'Feature flag platform with real-time targeting rules',
  'AWS CodeDeploy':'Automates deployments to EC2, Lambda & on-premise servers',
  'Istio / Linkerd':'Service mesh for traffic splitting, observability & mTLS',
  'Unleash (open-source)':'Self-hosted feature toggle system for any stack',
  'AWS AppConfig':'Feature flags & config management baked into AWS',
  'Split.io':'Feature flags with A/B testing & experiment analytics',
  'Flagsmith':'Open-source feature flags & remote config platform',
  'ArgoCD':'GitOps continuous delivery for Kubernetes',
  'Flux CD':'GitOps toolkit; reconciles Git state with Kubernetes clusters',
  'Packer (HashiCorp)':'Build identical machine images from a single JSON config',
  'Terraform / Pulumi':'Infrastructure-as-Code tools for immutable cloud resources',
  'AWS Lambda':'Serverless compute; runs code in response to events',
  'Google Cloud Run':'Fully managed container platform with auto-scaling to zero',
  'Vercel / Netlify':'Frontend cloud platforms with instant serverless deployments',
  'Cloudflare Workers':'V8-based serverless at the edge in 300+ global locations',
  'Module Federation (Webpack 5)':'Share code between separately deployed apps at runtime',
  'Single-SPA':'Framework for composing multiple JavaScript micro-frontends',
  'Next.js':'React framework with SSR, SSG, ISR and edge support',
  'Nuxt.js':'Vue.js framework with server-side rendering built in',
  'Astro':'Static site builder with zero JS by default, island architecture',
  'Workbox':'Google-maintained library for service worker caching strategies',
  'Storybook':'UI component explorer and living documentation tool',
  'Lighthouse CI':'Automated Lighthouse audits in your CI/CD pipeline',
  'OpenAPI / Swagger':'Standard for describing REST APIs with auto-generated docs',
  'FastAPI':'Modern Python web framework with automatic OpenAPI generation',
  'Apollo Server':'GraphQL server implementation for Node.js',
  'Pothos':'Code-first GraphQL schema builder for TypeScript',
  'Apache Kafka':'Distributed event streaming platform for high-throughput pipelines',
  'RabbitMQ':'Message broker supporting AMQP for reliable async communication',
  'Temporal.io':'Durable execution engine for long-running distributed workflows',
  'PostgreSQL Streaming Replication':'Built-in async replication for PostgreSQL primary/replica',
  'Redis':'In-memory data structure store used as cache, queue, and pub-sub',
  'Vitess':'Database clustering system for horizontal scaling of MySQL',
  'CockroachDB (auto-sharding)':'Distributed SQL that automatically shards and rebalances',
  'Flyway':'Version-controlled database migration tool for SQL scripts',
  'Prisma Migrate':'TypeScript ORM with declarative schema migrations',
  'Pinecone / pgvector':'Vector databases for storing and querying AI embeddings',
  'EventStoreDB':'Purpose-built database for event sourcing and CQRS',
  'Resilience4j':'Fault tolerance library for Java/Kotlin with circuit breaker',
  'Polly (.NET)':'Resilience and transient-fault-handling library for .NET',
  'Envoy proxy':'High-performance service proxy used in service meshes',
  'Conductor (Netflix)':'Microservices orchestration engine for complex workflows',
};

/* ════════════════════════════════════════════════════════
   GLOBAL EXPORTS
════════════════════════════════════════════════════════ */
Object.assign(window, {
  closeDetail, onCheck, updateOverall,
  toggleTheme, toggleSearch, handleSearch, clearSearch,
  setFilter, setCategory, toggleFavorite, toggleFavoriteForCurrent, goToFavorites,
  toggleMobileMenu, closeMobileMenu, scrollToStrategies,
  openFeedbackModal, closeFeedbackModal, handleOverlayClick, submitFeedback,
  scrollToTop, copyStrategyLink, exportChecklist, renderRecentlyViewed,
  openDetail,
});

/* ════════════════════════════════════════════════════════
   AUTH SYSTEM
════════════════════════════════════════════════════════ */
function getInitials(name) {
  return name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2);
}

async function bootAuth() {
  if (!AuthAPI.isLoggedIn()) return;
  const user = await AuthAPI.getMe();
  if (user) {
    applyLoggedIn(user);
    favorites      = await FavoritesAPI.getAll();
    checklistState = await ChecklistAPI.getAll();
    updateFavBadge();
    renderCards();
    renderChecklist();
  } else {
    applyLoggedOut();
  }
}

function applyLoggedIn(user) {
  document.getElementById('authGuest').style.display = 'none';
  document.getElementById('authUser').style.display  = 'block';
  document.getElementById('userInitials').textContent    = getInitials(user.name);
  document.getElementById('userDisplayName').textContent = user.name.split(' ')[0];
  document.getElementById('udName').textContent  = user.name;
  document.getElementById('udEmail').textContent = user.email;
  const pt = document.getElementById('profileTab');
  if (pt) pt.style.display = '';
}

function applyLoggedOut() {
  document.getElementById('authGuest').style.display = 'block';
  document.getElementById('authUser').style.display  = 'none';
  const pt = document.getElementById('profileTab');
  if (pt) pt.style.display = 'none';
}

function openAuthModal(tab = 'login') {
  const which = AuthAPI.isLoggedIn() ? 'profile' : tab;
  switchAuthTab(which);
  document.getElementById('authModal').classList.add('open');
  document.body.style.overflow = 'hidden';
  setTimeout(() => {
    const first = document.querySelector(`#pane${capitalize(which)} .form-input`);
    if (first) first.focus();
  }, 220);
}

function closeAuthModal() {
  document.getElementById('authModal').classList.remove('open');
  document.body.style.overflow = '';
  clearAuthErrors();
}

function handleAuthOverlay(e) { if (e.target.id === 'authModal') closeAuthModal(); }
function capitalize(s) { return s.charAt(0).toUpperCase() + s.slice(1); }

function switchAuthTab(tab) {
  document.querySelectorAll('.auth-tab').forEach(t => t.classList.toggle('active', t.dataset.tab === tab));
  ['login', 'register', 'profile'].forEach(p => {
    const el = document.getElementById(`pane${capitalize(p)}`);
    if (el) el.style.display = p === tab ? '' : 'none';
  });
  clearAuthErrors();
  if (tab === 'profile') populateProfile();
}

function checkPwStrength(pw) {
  const bar = document.getElementById('pwStrBar');
  const lbl = document.getElementById('pwStrLbl');
  if (!bar || !lbl) return;
  let score = 0;
  if (pw.length >= 8) score++;
  if (/[A-Z]/.test(pw)) score++;
  if (/[0-9]/.test(pw)) score++;
  if (/[^A-Za-z0-9]/.test(pw)) score++;
  const levels = [
    { pct: '20%', color: 'var(--danger)', label: 'Weak' },
    { pct: '45%', color: 'var(--warn)',   label: 'Fair' },
    { pct: '70%', color: 'var(--gold)',   label: 'Good' },
    { pct: '100%',color: 'var(--good)',   label: 'Strong 💪' },
  ];
  const lvl = levels[Math.max(0, score - 1)];
  bar.style.width = pw.length ? lvl.pct : '0%';
  bar.style.background = lvl.color;
  lbl.textContent = pw.length ? lvl.label : '';
  lbl.style.color  = lvl.color;
}

function togglePw(inputId, btn) {
  const inp = document.getElementById(inputId);
  if (!inp) return;
  inp.type = inp.type === 'password' ? 'text' : 'password';
  btn.textContent = inp.type === 'password' ? '👁' : '🙈';
}

async function doLogin() {
  clearAuthErrors();
  const email = document.getElementById('loginEmail').value.trim();
  const pw    = document.getElementById('loginPw').value;
  let ok = true;
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { setAuthErr('loginEmail','loginEmailErr','Enter a valid email.'); ok = false; }
  if (!pw) { setAuthErr('loginPw','loginPwErr','Password is required.'); ok = false; }
  if (!ok) return;

  const btn = document.getElementById('loginBtnTxt');
  if (btn) btn.textContent = 'Signing in…';

  try {
    const user = await AuthAPI.login(email, pw);
    favorites      = await FavoritesAPI.getAll();
    checklistState = await ChecklistAPI.getAll();
    applyLoggedIn(user);
    updateFavBadge();
    renderCards();
    renderChecklist();
    closeAuthModal();
    ['loginEmail','loginPw'].forEach(id => { const el = document.getElementById(id); if (el) el.value = ''; });
    showToast('👋', `Welcome back, ${user.name.split(' ')[0]}!`, 'success');
  } catch (err) {
    setAuthErr('loginEmail','loginEmailErr', err.message || 'Login failed.');
  } finally {
    if (btn) btn.textContent = 'Sign In';
  }
}

async function doRegister() {
  clearAuthErrors();
  const name  = document.getElementById('regName').value.trim();
  const email = document.getElementById('regEmail').value.trim();
  const pw    = document.getElementById('regPw').value;
  const pwc   = document.getElementById('regPwC').value;
  let ok = true;
  if (!name || name.length < 2) { setAuthErr('regName','regNameErr','Name must be at least 2 characters.'); ok = false; }
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { setAuthErr('regEmail','regEmailErr','Enter a valid email.'); ok = false; }
  if (!pw || pw.length < 6) { setAuthErr('regPw','regPwErr','Password must be at least 6 characters.'); ok = false; }
  if (pw !== pwc) { setAuthErr('regPwC','regPwCErr','Passwords do not match.'); ok = false; }
  if (!ok) return;

  const btn = document.getElementById('regBtnTxt');
  if (btn) btn.textContent = 'Creating…';

  try {
    const user = await AuthAPI.register(name, email, pw);
    applyLoggedIn(user);
    closeAuthModal();
    ['regName','regEmail','regPw','regPwC'].forEach(id => { const el = document.getElementById(id); if (el) el.value = ''; });
    showToast('🎉', `Account created! Welcome, ${user.name.split(' ')[0]}!`, 'success');
  } catch (err) {
    setAuthErr('regEmail','regEmailErr', err.message || 'Registration failed.');
  } finally {
    if (btn) btn.textContent = 'Create Account';
  }
}

function logout() {
  const name = document.getElementById('userDisplayName')?.textContent || '';
  AuthAPI.logout();
  favorites      = [];
  checklistState = {};
  applyLoggedOut();
  updateFavBadge();
  renderCards();
  renderChecklist();
  const dd = document.getElementById('userDropdown');
  if (dd) dd.classList.remove('open');
  showToast('👋', `See you later, ${name}!`, 'info');
}

async function populateProfile() {
  if (!AuthAPI.isLoggedIn()) return;
  const user = await AuthAPI.getMe();
  if (!user) return;

  const avBig  = document.getElementById('profileAvBig');  if (avBig)  avBig.textContent  = getInitials(user.name);
  const uname  = document.getElementById('profileUName');  if (uname)  uname.textContent  = user.name;
  const uemail = document.getElementById('profileUEmail'); if (uemail) uemail.textContent = user.email;
  const since  = document.getElementById('profileSince');
  if (since && user.joinedAt) {
    const d = new Date(user.joinedAt);
    since.textContent = `Member since ${d.toLocaleDateString('en-US',{month:'short',year:'numeric'})}`;
  }
  const inp = document.getElementById('profileNameInp'); if (inp) inp.value = user.name;

  const allBoxes  = document.querySelectorAll('#checklistGrid input[type=checkbox]');
  const doneBoxes = document.querySelectorAll('#checklistGrid input[type=checkbox]:checked');
  const pct = allBoxes.length ? Math.round(doneBoxes.length / allBoxes.length * 100) : 0;
  const psFav  = document.getElementById('psFav');  if (psFav)  psFav.textContent  = favorites.length;
  const psDone = document.getElementById('psDone'); if (psDone) psDone.textContent = doneBoxes.length;
  const psPct  = document.getElementById('psPct');  if (psPct)  psPct.textContent  = pct + '%';
}

async function saveProfile() {
  const inp = document.getElementById('profileNameInp');
  const err = document.getElementById('profileNameErr');
  const name = inp ? inp.value.trim() : '';
  if (err) err.textContent = '';
  if (!name || name.length < 2) { if (err) err.textContent = 'Name must be at least 2 characters.'; return; }

  try {
    const user = await AuthAPI.updateProfile(name);
    applyLoggedIn(user);
    populateProfile();
    showToast('✅', 'Profile updated!', 'success');
  } catch (e) {
    if (err) err.textContent = e.message || 'Update failed.';
  }
}

function toggleUserMenu() {
  const dd = document.getElementById('userDropdown'); if (!dd) return;
  const isOpen = dd.classList.toggle('open');
  if (isOpen) {
    populateProfile();
    setTimeout(() => {
      document.addEventListener('click', function closeDD(e) {
        if (!document.getElementById('authUser')?.contains(e.target)) {
          dd.classList.remove('open');
          document.removeEventListener('click', closeDD);
        }
      });
    }, 10);
  }
}

function setAuthErr(inputId, errId, msg) {
  const inp = document.getElementById(inputId); const err = document.getElementById(errId);
  if (inp) inp.classList.add('error'); if (err) err.textContent = msg;
}
function clearAuthErrors() {
  document.querySelectorAll('.auth-modal .form-input').forEach(el => el.classList.remove('error'));
  document.querySelectorAll('.auth-modal .form-err').forEach(el => { el.textContent = ''; });
}
Object.assign(window, {
  openAuthModal, closeAuthModal, handleAuthOverlay,
  switchAuthTab, doLogin, doRegister, logout,
  togglePw, checkPwStrength,
  toggleUserMenu, saveProfile, populateProfile,
});