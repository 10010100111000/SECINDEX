# Web Security Taxonomy

Status: **reviewed draft v2**. Source-informed navigation proposal; not final approval and not a complete article inventory.

## 1. Scope

Web Security covers application-layer testing of websites, web applications, APIs, browser-facing behavior and web-exposed application components.

Boundary with Services & Ports:
- HTTP/HTTPS protocol identification, TLS listener discovery and basic server fingerprinting begin in Services & Ports.
- Once the tester is examining application routes, parameters, authentication, authorization, business behavior, browser interactions or API semantics, the content belongs here.
- Web server and product-specific issues (IIS, Apache, Nginx, Tomcat, Jenkins, Grafana, WordPress, etc.) are linked from relevant Web topics; they are not all separate protocol services.

## 2. Homepage

The homepage must serve both experienced testers and learners.

### Direct vulnerability / technique index (first)

Use a dense name index with direct links. Initial candidates:

- SQL Injection
- Cross-Site Scripting (XSS)
- Cross-Site Request Forgery (CSRF)
- Authentication
- Access Control / IDOR
- Server-Side Request Forgery (SSRF)
- Server-Side Template Injection (SSTI)
- OS Command Injection
- Path Traversal
- File Upload
- XML External Entity (XXE)
- NoSQL Injection
- Insecure Deserialization
- Race Conditions
- JWT
- OAuth
- CORS
- Clickjacking
- HTTP Request Smuggling
- Web Cache Poisoning / Deception
- GraphQL
- WebSockets
- Prototype Pollution

The index is a direct name launcher, not an explanatory table.

### Browse by testing domain (below)

Show concise categories that help a learner decide where to look:
- Reconnaissance & Attack Surface
- Configuration & Deployment
- Identity & Authentication
- Authorization & Session
- Input Validation & Injection
- File Handling & Server-side Requests
- Business Logic
- Client-side Security
- APIs & Modern Web
- Error Handling & Cryptography

Do not fill the homepage with large descriptions or generic cards.

## 3. Left navigation taxonomy

The left sidebar represents independent knowledge categories and topic pages. Three levels are allowed where they represent real taxonomy boundaries; do not place individual command steps or article subsections in the sidebar.

### A. Reconnaissance & Attack Surface

- Application Mapping
  - Routes, endpoints and content discovery
  - Directory and file discovery
  - Hidden/undocumented functionality
  - API endpoint discovery
- Input and Entry-Point Discovery
  - URL/query parameters
  - POST/body parameters
  - Headers and cookies
  - JSON/XML input points
  - HTTP methods and content types
- Technology and Exposure Discovery
  - Technology fingerprinting (application-layer)
  - Source/configuration disclosure
  - Debug and administrative endpoints
  - Subdomain takeover (link with external recon where appropriate)
  - Web cache discovery

### B. Configuration & Deployment

- Server and Application Configuration
  - Default credentials and exposed consoles
  - Debug mode and diagnostic endpoints
  - Backup files and sensitive artifacts
  - Directory listing and unintended file exposure
  - Security headers and browser policies
- TLS and Transport Security
  - Certificate and TLS configuration
  - Mixed content and HTTPS enforcement
  - HSTS and related policy checks
- Reverse Proxies, Gateways & Caching
  - Proxy trust and forwarded headers
  - Cache configuration
  - Host header handling
  - Request routing inconsistencies
- Deployment and Component Exposure
  - Admin interfaces
  - Management endpoints
  - Exposed source control and build artifacts
  - Dependency/component exposure

### C. Identity & Authentication

- Identity Management
  - Registration and account lifecycle
  - Username/account enumeration
  - Account linking and identity federation
  - Account recovery identity checks
- Authentication
  - Password-based login
  - Brute-force and rate-limit controls
  - Authentication bypass
  - Multi-factor authentication
  - Password reset and recovery
  - Remember-me and persistent login
- Federation and Token-based Authentication
  - OAuth 2.0
  - OpenID Connect
  - SAML
  - JWT
  - API keys and bearer tokens

### D. Authorization & Session Management

- Access Control
  - IDOR / BOLA
  - Horizontal privilege escalation
  - Vertical privilege escalation
  - Function-level authorization
  - Multi-tenant isolation
  - Forced browsing and 401/403 bypass patterns
- Session Management
  - Session identifiers and entropy
  - Cookie attributes and scope
  - Session fixation
  - Session expiration and invalidation
  - Logout and concurrent sessions
  - CSRF protection and token binding
- Authorization Design
  - Role/attribute-based access checks
  - Object ownership and relationship checks
  - Workflow/state authorization

Keep authentication (proving identity), authorization (what identity may do) and session management (how authenticated state is maintained) as separate concepts.

### E. Input Validation & Injection

- SQL and Database Injection
  - SQL Injection
  - NoSQL Injection
  - ORM / HQL / JPQL Injection
  - Graph/query-language injection where applicable
- Server-side Code and Command Injection
  - OS Command Injection
  - Server-Side Template Injection
  - Server-side JavaScript injection
  - Expression Language injection
- Structured Data and Parser Injection
  - XML External Entity (XXE)
  - XPath Injection
  - LDAP Injection
  - JSON/XML/YAML parser abuse
  - Deserialization
- Other Input Interpretation
  - CRLF / response splitting
  - HTTP Parameter Pollution
  - Header injection
  - Mass Assignment
  - Prototype Pollution
  - Unicode and normalization issues
  - Regular-expression denial of service

Do not place every injection family in a separate top-level category. Keep a clear parent and link related parser/runtime-specific pages.

### F. File Handling & Server-side Requests

- File and Path Handling
  - File Upload
  - Path Traversal
  - Local File Inclusion
  - Remote File Inclusion
  - Arbitrary File Read / Write
  - Archive extraction and file processing
- Server-side Request Forgery
  - SSRF
  - Blind SSRF
  - URL/parser validation and bypasses
  - Internal service access
- Server-side Resource Processing
  - Image/document conversion
  - PDF and office document processing
  - Media processing
  - Import/export and URL fetch features

This category groups related attack surfaces, but SSRF remains a distinct canonical topic and must not be hidden as a subsection of file upload.

### G. Business Logic & Resource Abuse

- Workflow and State
  - Workflow bypass
  - State transition manipulation
  - Race conditions
  - Duplicate/replay actions
- Commerce and Account Logic
  - Price/quantity manipulation
  - Coupon/discount abuse
  - Registration and account takeover logic
  - Referral and reward abuse
- Resource and Availability
  - Rate-limit bypass
  - Unrestricted resource consumption
  - Application-layer denial of service
  - ReDoS

### H. Client-side Security

- Cross-site Scripting and DOM
  - Reflected XSS
  - Stored XSS
  - DOM-based XSS
  - DOM clobbering
  - Client-side template injection
- Browser Trust and Cross-origin
  - CSRF
  - CORS
  - Clickjacking
  - Same-Origin Policy and postMessage
  - Dangling markup
- Browser Features and Client-side Behavior
  - WebSocket security (browser/client context; protocol/service basics link to Services)
  - Service Workers
  - Browser storage and client-side secrets
  - Client-side path traversal
  - Browser extensions (specialized)
- Content and Script Policy
  - CSP and bypasses
  - Trusted Types and related browser controls

### I. APIs & Modern Web

- REST and HTTP APIs
  - API discovery and schema documentation
  - Object/function/property authorization
  - Mass assignment
  - Pagination/filtering and data exposure
  - Rate limits and resource consumption
- GraphQL
  - Schema/introspection exposure
  - Authorization
  - Query depth/complexity
  - Injection and resolver behavior
- WebSockets and Real-time APIs
  - Handshake and origin checks
  - Authentication and authorization
  - Message validation
- RPC and Modern Application Interfaces
  - gRPC / gRPC-Web
  - Webhooks
  - Server-Sent Events
  - Firebase and backend-as-a-service rules
- Emerging Application Interfaces
  - WebAssembly security
  - Web LLM application security
  - MCP server security

Some topics can appear in both Client-side Security and APIs & Modern Web through cross-links. Maintain one canonical article and select one primary sidebar location.

### J. Error Handling, Information Disclosure & Cryptography

- Error Handling and Information Disclosure
  - Verbose errors and stack traces
  - Debug output
  - Sensitive data exposure
  - Metadata and referer leakage
  - Source maps and client-side artifacts
- Cryptography and Security Tokens
  - Weak cryptographic storage/transmission
  - Insecure randomness
  - Password reset/token generation weaknesses
  - JWT and signed-token validation (canonical page remains under Identity & Authentication)
- Timing and Side Channels
  - Timing discrepancies
  - User/account enumeration through response differences
  - Cache/timing side channels

This category should not become a generic “miscellaneous” bucket. Each entry needs a concrete testing surface.

## 4. Cross-cutting topics and canonical ownership

Some topics naturally span multiple domains. Assign one canonical location and link from other relevant categories:

| Topic | Canonical location | Cross-links |
|---|---|---|
| JWT | Identity & Authentication | Authorization, APIs, Cryptography |
| OAuth / OIDC / SAML | Identity & Authentication | APIs, Authorization |
| CSRF | Client-side Security | Session Management |
| CORS | Client-side Security | APIs |
| WebSockets | APIs & Modern Web | Client-side Security, Services |
| SSRF | File Handling & Server-side Requests | Cloud/metadata, URL parsing |
| Prototype Pollution | Input Validation & Injection or Client-side Security, depending on runtime | Deserialization, Node.js, browser |
| Request Smuggling | Configuration & Deployment / Reverse Proxies | HTTP protocol, cache poisoning |
| Cache Poisoning / Deception | Configuration & Deployment / Caching | Request routing, web cache |
| GraphQL | APIs & Modern Web | Injection, Authorization |
| WebAssembly | APIs & Modern Web / Emerging | Client-side, runtime |
| Web LLM / MCP | APIs & Modern Web / Emerging | Authentication, authorization, prompt injection |

Review these primary placements before generating the final Page Tree. Avoid duplicate canonical articles.

## 5. Content model and page granularity

A topic becomes a standalone page when it has an independently searchable testing surface, distinct validation steps or a meaningful set of techniques.

Examples:
- SQL Injection: standalone page, with database-specific subsections or linked pages when content justifies it.
- Authentication: parent category; password login, MFA, reset flows and OAuth may be separate pages if each has useful independent quick-reference value.
- IDOR/BOLA: one canonical topic with object-, function- and property-level authorization links.
- File Upload: standalone topic; format/parser-specific exploitation may be subsections or separate pages based on content volume.
- WebSocket: one canonical topic covering protocol handshake and message security; link from API and client-side navigation.
- Product/framework pages: create only where there is distinct security-testing content, not merely because the technology exists.

## 6. Right-side TOC guidance

The right TOC is the current article's operation index, not this taxonomy.

Good examples:
- Discover application routes
- Find hidden parameters
- Test username enumeration
- Verify password reset tokens
- Compare object authorization across users
- Test file upload validation
- Probe SSRF URL parsing
- Check WebSocket origin validation
- Test GraphQL query depth

Avoid generic headings such as “High-frequency commands”, “Result interpretation”, “Common usage” or “Other”.

Do not create a generic output-analysis section unless a particular test has a meaningful interpretation/decision point.

## 7. Source alignment and findings

### PortSwigger Web Security Academy

Current All Topics page separates topics into:
- Server-side topics
- Client-side topics
- Advanced topics

Its current topic index includes SQL injection, authentication, path traversal, command injection, business logic, information disclosure, access control, file upload, race conditions, SSRF, XXE, NoSQL injection, API testing, web cache deception, XSS, CSRF, CORS, clickjacking, DOM-based vulnerabilities, WebSockets, insecure deserialization, GraphQL, SSTI, web cache poisoning, HTTP Host header attacks, request smuggling, OAuth, JWT, prototype pollution and essential skills. It has also added Web LLM attacks and MCP server vulnerabilities.

SECINDEX should borrow the breadth and the server/client distinction, but its primary taxonomy should be organized around lookup tasks rather than a beginner learning sequence.

Source: https://portswigger.net/web-security/all-topics

### OWASP Web Security Testing Guide

WSTG v4.2 separates Information Gathering, Configuration and Deployment Management, Identity Management, Authentication, Authorization, Session Management, Input Validation, Error Handling, Cryptography, Business Logic, Client-side and API Testing.

The current WSTG v5.0 structure also separates Injection as its own testing category and adds WebAssembly Testing. This matters: the older v4.2 Input Validation category should not be treated as the current only taxonomy.

SECINDEX should preserve the important boundaries (identity/authentication/authorization/session) while using concise quick-reference groupings.

Sources:
- https://owasp.org/www-project-web-security-testing-guide/
- https://github.com/OWASP/wstg

### HackTricks

The current Web section includes API testing (Swagger/OpenAPI, GraphQL, Firebase), authorization bypasses, special headers, information leakage, MFA/account takeover, business logic, cache poisoning/deception, clickjacking, CORS, CSRF, deserialization, file inclusion/upload, request smuggling, IDOR, JWT, LDAP injection, NoSQL, OAuth/SAML, SQL injection, SSRF, SSTI, WebSockets, XPath, XXE, XSS and many implementation-specific subtopics.

It is a broad technique discovery source. Do not copy its long flat topic list or deeply nested exploit notes directly into the SECINDEX sidebar.

Source: https://github.com/HackTricks-wiki/hacktricks/blob/master/src/SUMMARY.md

### PayloadsAllTheThings

Use as a secondary discovery source for payload families, bypasses and technology-specific cases under canonical vulnerability topics. Do not let its folder tree define the Web taxonomy or prematurely define the separate Payloads domain.

Source: https://github.com/swisskyrepo/PayloadsAllTheThings

## 8. Review checklist

- [ ] Confirm the homepage vulnerability index is dense and direct, not a description table.
- [ ] Confirm Authentication, Identity Management, Authorization and Session Management remain distinct.
- [ ] Confirm Error Handling, Information Disclosure and Cryptography are not lost.
- [ ] Confirm Injection covers SQL, NoSQL, command, template, LDAP, XPath, XXE and deserialization without becoming an unstructured list.
- [ ] Confirm File Upload, Path Traversal, LFI/RFI and SSRF have predictable navigation.
- [ ] Confirm business logic includes race conditions and resource abuse where relevant.
- [ ] Confirm client-side topics include modern browser features.
- [ ] Confirm APIs include REST, GraphQL, WebSockets, gRPC and webhooks where supported by source coverage.
- [ ] Confirm current PortSwigger topics (including Web LLM/MCP) are either included, intentionally deferred or out of scope with rationale.
- [ ] Confirm WSTG v5.0 additions and taxonomy changes are considered.
- [ ] Confirm HackTricks' long-tail topics are screened for independent quick-reference value.
- [ ] Assign one canonical location to every cross-cutting topic.
- [ ] Do not create article pages just to fill taxonomy branches.

## 9. Review status

This v2 is a source-informed proposal. It is not yet final approval. The next review should decide the primary home of cross-cutting topics, the Core/Extended/Specialized Web topic tiers, and the first independent page batch.
