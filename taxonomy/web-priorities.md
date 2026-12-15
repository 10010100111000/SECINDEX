# Web Security Coverage Priorities

Status: proposed first-pass priority. Priority means editorial order for a general web pentest quick-reference site, not severity.

## Core — first dedicated topics

### Reconnaissance and attack surface
- HTTP application mapping and entry-point discovery
- Directory/file discovery
- Parameter discovery
- Technology fingerprinting
- API endpoint/schema discovery

### Identity, authentication and authorization
- Authentication testing
- Username/account enumeration
- Password login weaknesses
- Password reset/recovery
- MFA weaknesses
- OAuth / OIDC
- JWT
- Access Control / IDOR / BOLA
- Session management and cookie security

### Common vulnerability families
- SQL Injection
- Cross-Site Scripting (XSS)
- OS Command Injection
- Path Traversal / LFI
- File Upload
- SSRF
- SSTI
- XXE
- CSRF
- CORS
- NoSQL Injection
- Business Logic
- Race Conditions
- Information Disclosure

### APIs and browser-facing interfaces
- REST API testing
- GraphQL
- WebSockets
- Clickjacking

Core topics should have clear quick-reference pages and homepage name-index access.

## Extended — second wave

- Insecure Deserialization
- Prototype Pollution
- HTTP Request Smuggling
- Web Cache Poisoning
- Web Cache Deception
- HTTP Host Header attacks
- Open Redirect
- CRLF / response splitting
- LDAP / XPath injection
- Mass Assignment
- HTTP Parameter Pollution
- Rate-limit bypass
- Application-layer DoS / resource consumption
- SAML
- gRPC / gRPC-Web
- Webhooks
- Client-side path traversal
- DOM clobbering
- PostMessage vulnerabilities
- CSP bypass
- Clickjacking advanced cases
- Weak cryptography
- Timing attacks
- Source maps and metadata leakage

Promote to Core if actual audience lookup frequency and independent content justify it.

## Specialized / emerging

- WebAssembly security testing
- Web LLM application security
- MCP server security
- Browser extension testing
- Framework-specific exploitation (e.g. framework-specific deserialization or template behavior)
- Cache/proxy edge cases requiring specialized infrastructure knowledge
- Application-specific product/CMS exploitation (WordPress, Drupal, Jenkins, Grafana, etc.) when meaningful content exists

Do not let emerging topics crowd out common Web testing topics on the homepage.

## Cross-cutting placement decisions

- JWT: Identity & Authentication (links to APIs and Cryptography).
- OAuth/OIDC/SAML: Identity & Authentication.
- CSRF: Client-side Security (links to Session Management).
- CORS: Client-side Security (links to APIs).
- WebSockets: APIs & Modern Web (links to Client-side).
- SSRF: File Handling & Server-side Requests.
- Prototype Pollution: one canonical page; placement depends on whether the page primarily addresses runtime/object behavior or browser-side impact.
- Request Smuggling: Reverse Proxies & Request Routing / Configuration.
- Cache Poisoning/Deception: Reverse Proxies, Gateways & Caching.
- GraphQL: APIs & Modern Web.
- WebAssembly, Web LLM and MCP: Emerging Application Interfaces.

## Promotion/demotion criteria

- User search and actual assessment frequency.
- Distinct and reusable testing workflow.
- Coverage in maintained references (PortSwigger, WSTG, HackTricks).
- Clear separation from another canonical topic.
- Enough reliable source material to maintain the page.
