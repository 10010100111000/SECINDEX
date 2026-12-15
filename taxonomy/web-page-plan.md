# Initial Web Security Page Plan

Status: proposed first batch, not authored content.

## First batch — representative high-value pages

### Reconnaissance
- Web Application Mapping
- Directory and File Discovery
- Parameter Discovery
- Technology Fingerprinting
- API Endpoint Discovery

### Identity and access
- Authentication Testing
- Username Enumeration
- Password Reset Testing
- MFA Testing
- Session Management
- Access Control / IDOR / BOLA
- JWT
- OAuth / OIDC

### Common vulnerabilities
- SQL Injection
- XSS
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

### APIs and client-side
- REST API Testing
- GraphQL Security
- WebSocket Security
- Clickjacking

## Follow-up candidates

- Insecure Deserialization
- Prototype Pollution
- HTTP Request Smuggling
- Web Cache Poisoning / Deception
- HTTP Host Header attacks
- LDAP / XPath Injection
- Mass Assignment
- Rate-limit bypass
- SAML
- gRPC / gRPC-Web
- Webhooks
- WebAssembly
- Web LLM / MCP
- Browser Extension Security

## Do not create separate pages by default

- A single bypass payload or edge case should usually be a section of its parent vulnerability page.
- Individual SQL database engine variants should be sections or linked pages only when their behavior and commands justify independent quick-reference use.
- A product/framework page should exist only when it has a distinct attack surface and practical testing material.
- A tool (Burp, sqlmap, ffuf) belongs in Tools and is linked from the relevant vulnerability/test pages.
- A test action (discover parameters) is not automatically a vulnerability page.
- A protocol service (HTTP/HTTPS) belongs in Services & Ports; application behavior belongs here.

## Page acceptance checklist

- [ ] Clear lookup intent and canonical location.
- [ ] Scope and boundary with adjacent topics are explicit.
- [ ] The page has independently reusable test steps.
- [ ] Commands/payloads are sourced and verified.
- [ ] Tool links point to canonical tool pages.
- [ ] Related topics are linked rather than copied.
- [ ] Right TOC headings are concrete actions/topics.
- [ ] Version-sensitive behavior is identified.
- [ ] Verification status is accurate.
