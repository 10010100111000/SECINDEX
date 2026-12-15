# Web Security Taxonomy

Status: draft for review.

## Homepage requirements

- Direct vulnerability/technology name index for experienced users.
- Browse-by-testing-domain section below for learners.
- Keep vulnerability, test action and tool as distinct entities.
- Do not place tool lists inside the vulnerability taxonomy as if tools were vulnerabilities.

## Left navigation

- Web Reconnaissance & Attack Surface
  - HTTP entry checks
  - Technology fingerprinting
  - Directory and file discovery
  - Subdomains and virtual hosts
  - Parameter discovery
  - API endpoint discovery
  - Source/configuration leaks
- Authentication
  - Username discovery
  - Password policy and weak credentials
  - Authentication bypass
  - MFA
  - Password reset
  - OAuth / SSO
  - JWT
- Authorization & Access Control
  - IDOR / BOLA
  - Horizontal privilege violations
  - Vertical privilege violations
  - Authorization boundary checks
- Injection
  - SQL Injection
  - NoSQL Injection
  - OS Command Injection
  - Server-Side Template Injection
  - LDAP Injection
  - XXE
  - XPath Injection
- Server-side Requests & File Handling
  - SSRF
  - File upload
  - File read
  - Path traversal
  - LFI / RFI
  - File inclusion and parser behavior
- Client-side Security
  - XSS
  - CSRF
  - CORS
  - CSP
  - Clickjacking
  - DOM-based vulnerabilities
  - WebSocket security
- Business Logic & State
  - Race conditions
  - Workflow bypass
  - Price/quantity manipulation
  - Duplicate actions
  - Business authorization
- APIs & Modern Web
  - REST
  - GraphQL
  - WebSocket
  - API authentication
  - API authorization
- Configuration & Deployment
  - Security headers
  - TLS configuration
  - Default configuration
  - Debug interfaces
  - Error disclosure

## Boundaries

- HTTP service identification belongs to Services & Ports.
- Application-layer behavior and vulnerabilities belong here.
- SQL injection is a vulnerability topic; parameter discovery is a test action; sqlmap is a tool. Link them; do not collapse them into one taxonomy node.

## Reference alignment

- PortSwigger Web Security Academy: practical vulnerability families, server-side/client-side topics and testing workflows.
- OWASP WSTG: completeness check for testing areas.
- HackTricks and PayloadsAllTheThings: supplementary technique/payload discovery, subject to independent verification and license review.

Review questions:
- Are authentication, authorization and session management clearly separated?
- Are API and WebSocket topics placed consistently?
- Are file handling and server-side request topics grouped in a way users can predict?
- Does the taxonomy avoid excessive fragmentation?
