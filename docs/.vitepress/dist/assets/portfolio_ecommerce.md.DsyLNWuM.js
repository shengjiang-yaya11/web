import{_ as s,o as n,c as e,ae as t}from"./chunks/framework.BidWsogY.js";const u=JSON.parse('{"title":"E-Commerce Platform: Zero to One","description":"","frontmatter":{},"headers":[],"relativePath":"portfolio/ecommerce.md","filePath":"portfolio/ecommerce.md"}'),i={name:"portfolio/ecommerce.md"};function p(l,a,r,o,c,d){return n(),e("div",null,[...a[0]||(a[0]=[t(`<h1 id="e-commerce-platform-zero-to-one" tabindex="-1">E-Commerce Platform: Zero to One <a class="header-anchor" href="#e-commerce-platform-zero-to-one" aria-label="Permalink to &quot;E-Commerce Platform: Zero to One&quot;">​</a></h1><p><strong>Product</strong>: Multi-platform Online Education Application<br><strong>Platforms</strong>: WeChat Mini Program + Douyin Mini Program + H5 Web<br><strong>Tech Stack</strong>: Node.js + uni-app + Payment Integration<br><strong>Timeline</strong>: 5 weeks<br><strong>Transaction Volume</strong>: ¥7.5M+ processed</p><hr><h2 id="executive-summary" tabindex="-1">Executive Summary <a class="header-anchor" href="#executive-summary" aria-label="Permalink to &quot;Executive Summary&quot;">​</a></h2><p>Built a complete e-commerce platform for an online education company, enabling them to sell courses across three major Chinese platforms from a single codebase. The platform launched on all three platforms simultaneously and has since processed over <strong>¥7.5 million in transactions</strong>.</p><hr><h2 id="the-challenge" tabindex="-1">The Challenge <a class="header-anchor" href="#the-challenge" aria-label="Permalink to &quot;The Challenge&quot;">​</a></h2><h3 id="business-context" tabindex="-1">Business Context <a class="header-anchor" href="#business-context" aria-label="Permalink to &quot;Business Context&quot;">​</a></h3><p>The client is an established education company with:</p><ul><li>Strong offline tutoring presence</li><li>50+ course offerings</li><li>10,000+ existing students</li><li>No prior e-commerce experience</li></ul><h3 id="business-requirements" tabindex="-1">Business Requirements <a class="header-anchor" href="#business-requirements" aria-label="Permalink to &quot;Business Requirements&quot;">​</a></h3><table tabindex="0"><thead><tr><th>Requirement</th><th>Details</th></tr></thead><tbody><tr><td><strong>Multi-platform presence</strong></td><td>WeChat + Douyin + H5 to maximize reach</td></tr><tr><td><strong>Course purchasing</strong></td><td>Digital products with instant access</td></tr><tr><td><strong>Payment integration</strong></td><td>Both WeChat Pay and Douyin Pay</td></tr><tr><td><strong>Video hosting</strong></td><td>Stream purchased courses</td></tr><tr><td><strong>User accounts</strong></td><td>Cross-platform account management</td></tr><tr><td><strong>Admin panel</strong></td><td>Course management, order tracking, analytics</td></tr></tbody></table><h3 id="technical-constraints" tabindex="-1">Technical Constraints <a class="header-anchor" href="#technical-constraints" aria-label="Permalink to &quot;Technical Constraints&quot;">​</a></h3><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>┌─────────────────────────────────────────────────────────────┐</span></span>
<span class="line"><span>│                    Technical Challenges                     │</span></span>
<span class="line"><span>├─────────────────────────────────────────────────────────────┤</span></span>
<span class="line"><span>│                                                              │</span></span>
<span class="line"><span>│  Platform Differences:                                        │</span></span>
<span class="line"><span>│  ┌─────────────┐ ┌─────────────┐ ┌─────────────┐           │</span></span>
<span class="line"><span>│  │   WeChat    │ │   Douyin    │ │     H5      │           │</span></span>
<span class="line"><span>│  │  Mini App   │ │  Mini App   │ │    Web      │           │</span></span>
<span class="line"><span>│  └─────────────┘ └─────────────┘ └─────────────┘           │</span></span>
<span class="line"><span>│       │               │               │                    │</span></span>
<span class="line"><span>│       └───────────────┴───────────────┘                    │</span></span>
<span class="line"><span>│                      │                                       │</span></span>
<span class="line"><span>│              Code Sharing?                                   │</span></span>
<span class="line"><span>│              ≈85% shared                                     │</span></span>
<span class="line"><span>│              ≈15% platform-specific                          │</span></span>
<span class="line"><span>│                                                              │</span></span>
<span class="line"><span>│  Payment Complexity:                                         │</span></span>
<span class="line"><span>│  ┌──────────────────────────────────────────┐               │</span></span>
<span class="line"><span>│  │   WeChat Pay        vs.     Douyin Pay   │               │</span></span>
<span class="line"><span>│  │   Different APIs, different flows         │               │</span></span>
<span class="line"><span>│  │   Need unified order management           │               │</span></span>
<span class="line"><span>│  └──────────────────────────────────────────┘               │</span></span>
<span class="line"><span>│                                                              │</span></span>
<span class="line"><span>│  Video Streaming:                                           │</span></span>
<span class="line"><span>│  ┌──────────────────────────────────────────┐               │</span></span>
<span class="line"><span>│  │   Platform restrictions + CDN required   │               │</span></span>
<span class="line"><span>│  │   DRM considerations for content protect │               │</span></span>
<span class="line"><span>│  └──────────────────────────────────────────┘               │</span></span>
<span class="line"><span>└─────────────────────────────────────────────────────────────┘</span></span></code></pre></div><hr><h2 id="the-solution" tabindex="-1">The Solution <a class="header-anchor" href="#the-solution" aria-label="Permalink to &quot;The Solution&quot;">​</a></h2><h3 id="technology-selection" tabindex="-1">Technology Selection <a class="header-anchor" href="#technology-selection" aria-label="Permalink to &quot;Technology Selection&quot;">​</a></h3><h4 id="why-uni-app" tabindex="-1">Why uni-app? <a class="header-anchor" href="#why-uni-app" aria-label="Permalink to &quot;Why uni-app?&quot;">​</a></h4><table tabindex="0"><thead><tr><th>Factor</th><th>WeChat-only</th><th>uni-app</th></tr></thead><tbody><tr><td>Development time</td><td>3 platforms × 6 weeks</td><td>5 weeks total</td></tr><tr><td>Code sharing</td><td>0%</td><td>~85%</td></tr><tr><td>Maintenance cost</td><td>3x</td><td>1x</td></tr><tr><td>Platform parity</td><td>Perfect</td><td>95%+</td></tr></tbody></table><h4 id="technology-stack" tabindex="-1">Technology Stack <a class="header-anchor" href="#technology-stack" aria-label="Permalink to &quot;Technology Stack&quot;">​</a></h4><table tabindex="0"><thead><tr><th>Layer</th><th>Technology</th><th>Rationale</th></tr></thead><tbody><tr><td><strong>Frontend</strong></td><td>uni-app + Vue3</td><td>Cross-platform with 85% code reuse</td></tr><tr><td><strong>Backend</strong></td><td>Node.js + Express</td><td>Fast iteration, strong ecosystem</td></tr><tr><td><strong>Database</strong></td><td>PostgreSQL</td><td>Reliable, good JSON support</td></tr><tr><td><strong>Cache</strong></td><td>Redis</td><td>Session management, cart caching</td></tr><tr><td><strong>File Storage</strong></td><td>Alibaba OSS</td><td>Video and image storage</td></tr><tr><td><strong>CDN</strong></td><td>Alibaba CDN</td><td>Fast video delivery</td></tr><tr><td><strong>Payments</strong></td><td>WeChat Pay SDK + Douyin Pay API</td><td>Dual platform support</td></tr></tbody></table><h3 id="system-architecture" tabindex="-1">System Architecture <a class="header-anchor" href="#system-architecture" aria-label="Permalink to &quot;System Architecture&quot;">​</a></h3><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>┌─────────────────────────────────────────────────────────────────────┐</span></span>
<span class="line"><span>│                         System Architecture                         │</span></span>
<span class="line"><span>├─────────────────────────────────────────────────────────────────────┤</span></span>
<span class="line"><span>│                                                                      │</span></span>
<span class="line"><span>│   ┌─────────────────────────────────────────────────────────────┐    │</span></span>
<span class="line"><span>│   │                        CDN Layer                            │    │</span></span>
<span class="line"><span>│   │   ┌─────────┐  ┌─────────┐  ┌─────────────────────────┐   │    │</span></span>
<span class="line"><span>│   │   │ Videos  │  │ Images  │  │   Static Assets         │   │    │</span></span>
<span class="line"><span>│   │   └─────────┘  └─────────┘  └─────────────────────────┘   │    │</span></span>
<span class="line"><span>│   └─────────────────────────────────────────────────────────────┘    │</span></span>
<span class="line"><span>│                                  │                                   │</span></span>
<span class="line"><span>│   ┌─────────────────────────────────────────────────────────────┐    │</span></span>
<span class="line"><span>│   │                       Application Layer                      │    │</span></span>
<span class="line"><span>│   │  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐     │    │</span></span>
<span class="line"><span>│   │  │   User App   │  │  Admin Panel │  │   API Server │     │    │</span></span>
<span class="line"><span>│   │  │   (uni-app)  │  │   (Vue.js)   │  │  (Node.js)   │     │    │</span></span>
<span class="line"><span>│   │  └──────────────┘  └──────────────┘  └──────────────┘     │    │</span></span>
<span class="line"><span>│   └─────────────────────────────────────────────────────────────┘    │</span></span>
<span class="line"><span>│                                  │                                   │</span></span>
<span class="line"><span>│   ┌─────────────────────────────────────────────────────────────┐    │</span></span>
<span class="line"><span>│   │                        Data Layer                            │    │</span></span>
<span class="line"><span>│   │  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐     │    │</span></span>
<span class="line"><span>│   │  │  PostgreSQL  │  │    Redis     │  │  Alibaba OSS │     │    │</span></span>
<span class="line"><span>│   │  │  (Primary)   │  │   (Cache)     │  │  (Storage)   │     │    │</span></span>
<span class="line"><span>│   │  └──────────────┘  └──────────────┘  └──────────────┘     │    │</span></span>
<span class="line"><span>│   └─────────────────────────────────────────────────────────────┘    │</span></span>
<span class="line"><span>│                                                                      │</span></span>
<span class="line"><span>│   ┌─────────────────────────────────────────────────────────────┐    │</span></span>
<span class="line"><span>│   │                     External Integrations                     │    │</span></span>
<span class="line"><span>│   │  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐     │    │</span></span>
<span class="line"><span>│   │  │  WeChat Pay   │  │ Douyin Pay   │  │   Video      │     │    │</span></span>
<span class="line"><span>│   │  │               │  │              │  │   Platform    │     │    │</span></span>
<span class="line"><span>│   │  └──────────────┘  └──────────────┘  └──────────────┘     │    │</span></span>
<span class="line"><span>│   └─────────────────────────────────────────────────────────────┘    │</span></span>
<span class="line"><span>└─────────────────────────────────────────────────────────────────────┘</span></span></code></pre></div><h3 id="key-features-implemented" tabindex="-1">Key Features Implemented <a class="header-anchor" href="#key-features-implemented" aria-label="Permalink to &quot;Key Features Implemented&quot;">​</a></h3><h4 id="user-facing-features" tabindex="-1">User-Facing Features <a class="header-anchor" href="#user-facing-features" aria-label="Permalink to &quot;User-Facing Features&quot;">​</a></h4><ul><li>Course catalog with search and filtering</li><li>Course detail pages with preview videos</li><li>Shopping cart (persisted across sessions)</li><li>Unified checkout with platform-specific payments</li><li>Order history and re-purchase</li><li>Video player with progress tracking</li><li>User profile and settings</li></ul><h4 id="admin-features" tabindex="-1">Admin Features <a class="header-anchor" href="#admin-features" aria-label="Permalink to &quot;Admin Features&quot;">​</a></h4><ul><li>Course CRUD (create, read, update, delete)</li><li>Order management and refund processing</li><li>User management</li><li>Sales analytics dashboard</li><li>Content management system</li><li>Promotional tools</li></ul><hr><h2 id="development-process" tabindex="-1">Development Process <a class="header-anchor" href="#development-process" aria-label="Permalink to &quot;Development Process&quot;">​</a></h2><h3 id="week-1-foundation" tabindex="-1">Week 1: Foundation <a class="header-anchor" href="#week-1-foundation" aria-label="Permalink to &quot;Week 1: Foundation&quot;">​</a></h3><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>Day 1-2: Architecture Setup</span></span>
<span class="line"><span>├── Project scaffolding (uni-app)</span></span>
<span class="line"><span>├── Backend API structure</span></span>
<span class="line"><span>├── Database schema design</span></span>
<span class="line"><span>└── Development environment</span></span>
<span class="line"><span></span></span>
<span class="line"><span>Day 3-4: Core Backend</span></span>
<span class="line"><span>├── User authentication (JWT)</span></span>
<span class="line"><span>├── Course CRUD APIs</span></span>
<span class="line"><span>├── Order management</span></span>
<span class="line"><span>└── Payment webhook handlers</span></span>
<span class="line"><span></span></span>
<span class="line"><span>Day 5: Platform SDK Integration</span></span>
<span class="line"><span>├── WeChat Mini Program SDK</span></span>
<span class="line"><span>├── Douyin Mini Program SDK</span></span>
<span class="line"><span>└── Payment integration skeleton</span></span></code></pre></div><h3 id="week-2-user-features" tabindex="-1">Week 2: User Features <a class="header-anchor" href="#week-2-user-features" aria-label="Permalink to &quot;Week 2: User Features&quot;">​</a></h3><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>Day 1-2: Course Browsing</span></span>
<span class="line"><span>├── Course list with infinite scroll</span></span>
<span class="line"><span>├── Search and filtering</span></span>
<span class="line"><span>├── Course detail page</span></span>
<span class="line"><span>└── Video preview integration</span></span>
<span class="line"><span></span></span>
<span class="line"><span>Day 3-4: Purchase Flow</span></span>
<span class="line"><span>├── Shopping cart</span></span>
<span class="line"><span>├── Checkout page</span></span>
<span class="line"><span>├── WeChat Pay integration</span></span>
<span class="line"><span>├── Douyin Pay integration</span></span>
<span class="line"><span>└── Order confirmation</span></span>
<span class="line"><span></span></span>
<span class="line"><span>Day 5: User Account</span></span>
<span class="line"><span>├── Login/Register</span></span>
<span class="line"><span>├── Profile management</span></span>
<span class="line"><span>├── Order history</span></span>
<span class="line"><span>└── Video player integration</span></span></code></pre></div><h3 id="week-3-admin-panel" tabindex="-1">Week 3: Admin Panel <a class="header-anchor" href="#week-3-admin-panel" aria-label="Permalink to &quot;Week 3: Admin Panel&quot;">​</a></h3><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>Day 1-2: Course Management</span></span>
<span class="line"><span>├── Admin authentication</span></span>
<span class="line"><span>├── Course editor</span></span>
<span class="line"><span>├── Media upload</span></span>
<span class="line"><span>└── Preview functionality</span></span>
<span class="line"><span></span></span>
<span class="line"><span>Day 3-4: Operations Tools</span></span>
<span class="line"><span>├── Order management</span></span>
<span class="line"><span>├── Refund processing</span></span>
<span class="line"><span>├── User management</span></span>
<span class="line"><span>└── Notification system</span></span>
<span class="line"><span></span></span>
<span class="line"><span>Day 5: Analytics</span></span>
<span class="line"><span>├── Sales dashboard</span></span>
<span class="line"><span>├── User metrics</span></span>
<span class="line"><span>├── Course performance</span></span>
<span class="line"><span>└── Export functionality</span></span></code></pre></div><h3 id="week-4-testing-polish" tabindex="-1">Week 4: Testing &amp; Polish <a class="header-anchor" href="#week-4-testing-polish" aria-label="Permalink to &quot;Week 4: Testing &amp; Polish&quot;">​</a></h3><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>Day 1-2: Quality Assurance</span></span>
<span class="line"><span>├── Cross-platform testing</span></span>
<span class="line"><span>├── Payment flow testing</span></span>
<span class="line"><span>├── Edge case handling</span></span>
<span class="line"><span>└── Performance testing</span></span>
<span class="line"><span></span></span>
<span class="line"><span>Day 3-4: Optimization</span></span>
<span class="line"><span>├── CDN configuration</span></span>
<span class="line"><span>├── Image optimization</span></span>
<span class="line"><span>├── Video streaming optimization</span></span>
<span class="line"><span>└── Code splitting</span></span>
<span class="line"><span></span></span>
<span class="line"><span>Day 5: Security Review</span></span>
<span class="line"><span>├── XSS protection</span></span>
<span class="line"><span>├── Payment security</span></span>
<span class="line"><span>├── Data validation</span></span>
<span class="line"><span>└── Error handling</span></span></code></pre></div><h3 id="week-5-launch-preparation" tabindex="-1">Week 5: Launch Preparation <a class="header-anchor" href="#week-5-launch-preparation" aria-label="Permalink to &quot;Week 5: Launch Preparation&quot;">​</a></h3><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>Day 1-2: Deployment</span></span>
<span class="line"><span>├── Production server setup</span></span>
<span class="line"><span>├── WeChat review submission</span></span>
<span class="line"><span>├── Douyin review submission</span></span>
<span class="line"><span>└── DNS configuration</span></span>
<span class="line"><span></span></span>
<span class="line"><span>Day 3-4: Go-Live</span></span>
<span class="line"><span>├── Soft launch (internal)</span></span>
<span class="line"><span>├── Bug fixes</span></span>
<span class="line"><span>├── Monitoring setup</span></span>
<span class="line"><span>└── Official launch</span></span>
<span class="line"><span></span></span>
<span class="line"><span>Day 5: Handover</span></span>
<span class="line"><span>├── Documentation delivery</span></span>
<span class="line"><span>├── Admin training</span></span>
<span class="line"><span>└── Source code handover</span></span></code></pre></div><hr><h2 id="results" tabindex="-1">Results <a class="header-anchor" href="#results" aria-label="Permalink to &quot;Results&quot;">​</a></h2><h3 id="performance-metrics" tabindex="-1">Performance Metrics <a class="header-anchor" href="#performance-metrics" aria-label="Permalink to &quot;Performance Metrics&quot;">​</a></h3><table tabindex="0"><thead><tr><th>Metric</th><th>Target</th><th>Actual</th><th>Status</th></tr></thead><tbody><tr><td><strong>Page Load Time</strong></td><td>&lt; 3s</td><td>1.8s</td><td>✅ Exceeded</td></tr><tr><td><strong>Payment Success Rate</strong></td><td>&gt; 99%</td><td>99.5%</td><td>✅ Exceeded</td></tr><tr><td><strong>Video Start Time</strong></td><td>&lt; 2s</td><td>1.2s</td><td>✅ Exceeded</td></tr><tr><td><strong>Concurrent Users</strong></td><td>500</td><td>1,000+</td><td>✅ Exceeded</td></tr><tr><td><strong>Platform Parity</strong></td><td>&gt; 90%</td><td>95%</td><td>✅ Exceeded</td></tr></tbody></table><h3 id="business-impact" tabindex="-1">Business Impact <a class="header-anchor" href="#business-impact" aria-label="Permalink to &quot;Business Impact&quot;">​</a></h3><table tabindex="0"><thead><tr><th>Metric</th><th>Value</th></tr></thead><tbody><tr><td><strong>Total Transactions</strong></td><td>¥7.5M+</td></tr><tr><td><strong>Active Users</strong></td><td>15,000+</td></tr><tr><td><strong>Courses Sold</strong></td><td>8,000+</td></tr><tr><td><strong>Avg Order Value</strong></td><td>¥937</td></tr><tr><td><strong>Platform Distribution</strong></td><td>WeChat 60%, Douyin 25%, H5 15%</td></tr></tbody></table><h3 id="code-efficiency" tabindex="-1">Code Efficiency <a class="header-anchor" href="#code-efficiency" aria-label="Permalink to &quot;Code Efficiency&quot;">​</a></h3><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>┌─────────────────────────────────────────────────────────────┐</span></span>
<span class="line"><span>│                    Code Reuse Analysis                       │</span></span>
<span class="line"><span>├─────────────────────────────────────────────────────────────┤</span></span>
<span class="line"><span>│                                                              │</span></span>
<span class="line"><span>│  ┌─────────────────────────────────────────────────────┐   │</span></span>
<span class="line"><span>│  │              Total Codebase: 100%                     │   │</span></span>
<span class="line"><span>│  │                                                      │   │</span></span>
<span class="line"><span>│  │   ┌────────────────────────────────────────────┐    │   │</span></span>
<span class="line"><span>│  │   │         Shared Code: 85%                    │    │   │</span></span>
<span class="line"><span>│  │   │  (Screens, APIs, Utils, State Management)  │    │   │</span></span>
<span class="line"><span>│  │   └────────────────────────────────────────────┘    │   │</span></span>
<span class="line"><span>│  │                                                      │   │</span></span>
<span class="line"><span>│  │   ┌─────────────┐  ┌─────────────┐  ┌──────────┐  │   │</span></span>
<span class="line"><span>│  │   │  WeChat:    │  │  Douyin:    │  │   H5:    │  │   │</span></span>
<span class="line"><span>│  │   │   5%        │  │   7%        │  │   3%     │  │   │</span></span>
<span class="line"><span>│  │   │ (Platform) │  │ (Platform)  │  │(Browser) │  │   │</span></span>
<span class="line"><span>│  │   └─────────────┘  └─────────────┘  └──────────┘  │   │</span></span>
<span class="line"><span>│  └─────────────────────────────────────────────────────┘   │</span></span>
<span class="line"><span>│                                                              │</span></span>
<span class="line"><span>│  Traditional Approach (3 separate apps): 3x development     │</span></span>
<span class="line"><span>│  Our Approach: 1.1x development                             │</span></span>
<span class="line"><span>│  Time Saved: ~40%                                           │</span></span>
<span class="line"><span>└─────────────────────────────────────────────────────────────┘</span></span></code></pre></div><hr><h2 id="technical-highlights" tabindex="-1">Technical Highlights <a class="header-anchor" href="#technical-highlights" aria-label="Permalink to &quot;Technical Highlights&quot;">​</a></h2><h3 id="unified-payment-system" tabindex="-1">Unified Payment System <a class="header-anchor" href="#unified-payment-system" aria-label="Permalink to &quot;Unified Payment System&quot;">​</a></h3><div class="language-javascript vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">javascript</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D;">// Unified payment handler</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583;">async</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583;"> function</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;"> createPayment</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">(</span><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70;">order</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">, </span><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70;">platform</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">) {</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583;">  const</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF;"> paymentData</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583;"> =</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;"> {</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">    orderId: order.id,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">    amount: order.amount,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">    items: order.items,</span></span>
<span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D;">    // Platform-specific configuration</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583;">    ...</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;">getPlatformConfig</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">(platform)</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">  };</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">  </span></span>
<span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D;">  // Platform-specific SDK calls</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583;">  if</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;"> (platform </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583;">===</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;"> &#39;wechat&#39;</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">) {</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583;">    return</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583;"> await</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;"> wechatPay.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;">unifiedOrder</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">(paymentData);</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">  } </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583;">else</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583;"> if</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;"> (platform </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583;">===</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;"> &#39;douyin&#39;</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">) {</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583;">    return</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583;"> await</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;"> douyinPay.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;">createOrder</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">(paymentData);</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">  } </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583;">else</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;"> {</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583;">    return</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583;"> await</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;"> h5Pay.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;">redirect</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">(paymentData);</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">  }</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">}</span></span></code></pre></div><h3 id="video-streaming-optimization" tabindex="-1">Video Streaming Optimization <a class="header-anchor" href="#video-streaming-optimization" aria-label="Permalink to &quot;Video Streaming Optimization&quot;">​</a></h3><ul><li><strong>HLS adaptive streaming</strong> for quality adjustment</li><li><strong>CDN edge caching</strong> for fast delivery</li><li><strong>Thumbnail preloading</strong> for smooth UX</li><li><strong>Progress syncing</strong> across devices</li></ul><hr><h2 id="lessons-learned" tabindex="-1">Lessons Learned <a class="header-anchor" href="#lessons-learned" aria-label="Permalink to &quot;Lessons Learned&quot;">​</a></h2><h3 id="success-factors" tabindex="-1">Success Factors <a class="header-anchor" href="#success-factors" aria-label="Permalink to &quot;Success Factors&quot;">​</a></h3><ol><li><strong>uni-app framework</strong>: Enabled rapid cross-platform development</li><li><strong>Unified architecture</strong>: Single codebase dramatically reduced maintenance</li><li><strong>Modular design</strong>: Easy to add features without breaking existing code</li><li><strong>Early integration testing</strong>: Caught payment issues before launch</li></ol><h3 id="future-recommendations" tabindex="-1">Future Recommendations <a class="header-anchor" href="#future-recommendations" aria-label="Permalink to &quot;Future Recommendations&quot;">​</a></h3><table tabindex="0"><thead><tr><th>Area</th><th>Recommendation</th></tr></thead><tbody><tr><td><strong>Live streaming</strong></td><td>Add real-time course streaming</td></tr><tr><td><strong>Social features</strong></td><td>Student forums, reviews</td></tr><tr><td><strong>Mobile app</strong></td><td>Native apps for better performance</td></tr><tr><td><strong>AI recommendations</strong></td><td>Personalized course suggestions</td></tr></tbody></table><hr><h2 id="testimonial" tabindex="-1">Testimonial <a class="header-anchor" href="#testimonial" aria-label="Permalink to &quot;Testimonial&quot;">​</a></h2><blockquote><p>&quot;We expected to spend 3 months building separate apps for each platform. Andrew delivered all three in 5 weeks with one team. The platform has been rock-solid since launch.&quot;</p><p>— <strong>CEO</strong>, Online Education Company</p></blockquote><hr><h2 id="related-services" tabindex="-1">Related Services <a class="header-anchor" href="#related-services" aria-label="Permalink to &quot;Related Services&quot;">​</a></h2><p>This project involved:</p><ul><li><a href="/services/mini-program.html">Mini Program / H5 Development</a> — Main development service</li><li><a href="/services/consulting.html">IT Consulting</a> — Technology stack recommendation</li></ul><hr><div class="tip custom-block"><p class="custom-block-title">Building a Multi-Platform E-Commerce Solution?</p><p><a href="/contact/">Contact me</a> to discuss how we can build your platform efficiently.</p></div>`,69)])])}const g=s(i,[["render",p]]);export{u as __pageData,g as default};
