# Upstream Structure Review

Research date: 2026-12-15

This is a first-pass review of upstream navigation/content structures. It records observed organization and how SECINDEX should adapt it. It is not a technical verification of every topic or command.

## 1. HackTricks

Repository: https://github.com/HackTricks-wiki/hacktricks

The current repository tree contains broad top-level areas including:

- generic methodologies and resources;
- Linux hardening and privilege escalation;
- Windows hardening and privilege escalation;
- network services and pentesting methodology;
- binary exploitation;
- crypto;
- desktop application security;
- macOS;
- hardware/physical access;
- industrial control systems;
- blockchain and other specialist areas.

The Linux tree itself separates system information, network information, user information, software information, processes/cron/systemd/DBus, interesting file permissions and post-exploitation. This is useful evidence that a platform area can be organized by host-assessment tasks rather than one flat “Linux commands” list.

**SECINDEX adaptation**

- Use HackTricks as a coverage-discovery map, not as the left sidebar to reproduce.
- Keep service topics in Services & Ports; keep local OS checks in Host Security.
- Split broad HackTricks pages into smaller SECINDEX pages only when the lookup task is independently useful.
- Avoid inheriting HackTricks' very broad scope where it exceeds the current SECINDEX project.

## 2. PortSwigger Web Security Academy

Official topic index: https://portswigger.net/web-security/all-topics

The live topic index groups topics into Server-side, Client-side and Advanced topics. The current listing includes (among others):

- Server-side: SQL injection, authentication, path traversal, command injection, business logic, information disclosure, access control, file upload, race conditions, SSRF, XXE, NoSQL injection, API testing and web cache deception.
- Client-side: XSS, CSRF, CORS, clickjacking, DOM-based vulnerabilities and WebSockets.
- Advanced: insecure deserialization, MCP server vulnerabilities, Web LLM attacks, GraphQL API vulnerabilities, SSTI, web cache poisoning, HTTP Host header attacks, request smuggling, OAuth, JWT, prototype pollution and essential skills.

**SECINDEX adaptation**

- Keep the broad testing areas visible (recon/attack surface, authentication, authorization, injection, file/server-side handling, client-side, business logic, APIs, configuration).
- Maintain a direct vulnerability-name index on the Web homepage for experienced users.
- Do not force PortSwigger's learning sequence to become the only SECINDEX navigation.
- Revisit the live topic index periodically; the Academy adds and reorganizes topics.

## 3. OWASP Web Security Testing Guide

Official guide: https://owasp.org/www-project-web-security-testing-guide/

The WSTG v4.2 active-testing taxonomy explicitly separates Information Gathering, Configuration and Deployment Management, Identity Management, Authentication, Authorization, Session Management, Input Validation, Error Handling, Cryptography, Business Logic, Client-side and API Testing.

**SECINDEX adaptation**

- Use WSTG as a completeness checklist for test areas.
- Do not collapse identity management, authentication, authorization and session management into one vague category.
- Use concise Chinese navigation labels, while retaining the standard English terminology in article titles/metadata where useful.
- Treat WSTG as a testing methodology reference, not a page-template mandate.

## 4. PayloadsAllTheThings

Repository: https://github.com/swisskyrepo/PayloadsAllTheThings

The repository is organized as topic directories (e.g. SQL Injection, Command Injection, SSRF, SSTI, File Inclusion, Directory Traversal, Authentication/Account Takeover, GraphQL, OAuth, Race Condition, deserialization, file upload and many others), with subdirectories for files, intruder lists and images in some topics.

**SECINDEX adaptation**

- Use it to discover payload families and edge cases under a canonical vulnerability page.
- Do not copy its directory tree into the top-level navigation.
- Do not assume every payload belongs in a global payload catalog; many payloads are more useful in the relevant vulnerability article.
- The separate Payloads domain remains unplanned until its purpose and boundaries are agreed.

## 5. GTFOBins

Repository: https://github.com/GTFOBins/GTFOBins.github.io

The project uses a dedicated data collection for binary entries rather than treating each binary as a long free-form article. Its key product pattern is an executable index with function/context-oriented lookup.

**SECINDEX adaptation**

- For tool/binary indexes, allow one named item to be linked from multiple functional contexts.
- Do not duplicate the canonical page when a binary/tool serves multiple purposes.
- Consider capability facets only where they materially improve lookup; do not turn every tool homepage into a metadata table.

## 6. LOLBAS

Repository: https://github.com/LOLBAS-Project/LOLBAS

The repository separates Windows binary, script, library and related item families in structured data directories.

**SECINDEX adaptation**

- Keep Windows native binaries and their documented behaviors discoverable from Host Security.
- Link them to relevant host-testing and AD topics without duplicating their canonical records.
- Preserve item type and behavior metadata where useful.

## 7. Fumadocs implementation facts checked

Current official documentation:

- Quick Start: https://www.fumadocs.dev/docs/next
- Next.js MDX: https://www.fumadocs.dev/docs/mdx/next
- Docs Layout: https://www.fumadocs.dev/docs/ui/layouts/docs
- Docs Page: https://www.fumadocs.dev/docs/ui/layouts/page

The current Quick Start documents `npm create fumadocs-app` and a minimum Node.js 22 requirement. The current manual-install guide lists Next.js 16 and Tailwind CSS 4 prerequisites. The Next.js MDX guide shows `fumadocs-mdx`, `fumadocs-core`, `@types/mdx`, `createMDX()`, `defineDocs()` and the Fumadocs source loader.

Docs Layout receives a Page Tree and renders the sidebar from it. Docs Page provides the page container, title/description, body typography, TOC and footer.

**SECINDEX implementation decision**

- Use the official Fumadocs app generator or current official starter, rather than manually recreating Docs Layout.
- Keep the Fumadocs Page Tree as the source of left navigation.
- Use actual MDX headings for the right TOC.
- Create custom domain homepages and dense index components inside the Fumadocs layout/design system.
- Before scaffolding, confirm current package versions and the generator's output; do not hardcode versions from old examples.

## 8. Research limitations and next checks

This is an initial structural review, not a complete audit. Before finalizing each taxonomy:

1. inspect the relevant live upstream topic lists/tree paths in more detail;
2. compare against the current SECINDEX domain boundary;
3. identify missing high-value topics and duplicate/ambiguous placements;
4. record the canonical destination and cross-links;
5. verify technical commands against official tool/vendor documentation separately.

Upstream taxonomy can guide coverage, but SECINDEX's own quick-lookup goals determine the final navigation.


# Web Source Review Findings

Research date: 2026-12-15

This is a first-pass comparison of current upstream topic structures, not technical validation of individual procedures.

## PortSwigger Web Security Academy

Current topic index: https://portswigger.net/web-security/all-topics

The current index separates Server-side, Client-side and Advanced topics. It includes SQL injection, authentication, path traversal, command injection, business logic, information disclosure, access control, file upload, race conditions, SSRF, XXE, NoSQL injection, API testing, web cache deception, XSS, CSRF, CORS, clickjacking, DOM-based vulnerabilities, WebSockets, insecure deserialization, GraphQL, SSTI, web cache poisoning, HTTP Host header attacks, request smuggling, OAuth, JWT, prototype pollution, Web LLM attacks and MCP server vulnerabilities.

SECINDEX adaptation:
- Use server/client as a useful lens, not the only taxonomy.
- Put a dense vulnerability-name index near the top of the Web homepage.
- Keep identity, authentication, authorization and session management distinct.
- Prioritize advanced topics by lookup value, not merely by their upstream “Advanced” label.

## OWASP WSTG

WSTG v4.2 separates Information Gathering, Configuration and Deployment Management, Identity Management, Authentication, Authorization, Session Management, Input Validation, Error Handling, Weak Cryptography, Business Logic, Client-side and API Testing.

The OWASP repository's v4.2-to-v5.0 comparison shows that v5.0 makes Injection a named category separate from the older Input Validation grouping, retains identity/authentication/authorization/session management as distinct categories, and adds WebAssembly Testing.

SECINDEX adaptation:
- Preserve the distinction among identity, authentication, authorization and session management.
- Give Injection an explicit category.
- Do not lose Error Handling or Weak Cryptography.
- Add WebAssembly to emerging/specialized coverage.

Sources: https://owasp.org/www-project-web-security-testing-guide/ and https://github.com/OWASP/wstg

## HackTricks Web taxonomy

Current source: https://github.com/HackTricks-wiki/hacktricks/blob/master/src/SUMMARY.md

The Web section includes API testing (Swagger/OpenAPI, GraphQL, Firebase), authorization bypasses, special HTTP headers, information disclosure, referrer leakage, Burp/session testing, MFA/account takeover, business logic, payment-flow bypass, cache poisoning/deception, clickjacking, CSP, CORS, CSRF, deserialization, file inclusion/upload, request smuggling, IDOR, JWT, LDAP/NoSQL injection, OAuth/SAML, SQLi, SSRF, SSTI, WebSockets, XPath, XXE, XSS and many implementation-specific topics.

SECINDEX adaptation:
- Use HackTricks as long-tail coverage discovery.
- Do not replicate its long flat list in the sidebar.
- Promote topics to independent pages only when they have independent quick-reference value.
- Group framework-specific details under canonical vulnerability/product topics unless they have a distinct attack surface.

## PayloadsAllTheThings

Current repository: https://github.com/swisskyrepo/PayloadsAllTheThings

Its directories include SQL Injection, Command Injection, SSRF, SSTI, File Inclusion, Directory Traversal, Account Takeover, Brute Force Rate Limit, Business Logic Errors, CORS, CSRF, GraphQL Injection, OAuth Misconfiguration, Race Condition, NoSQL Injection, Deserialization and Upload Insecure Files.

SECINDEX adaptation:
- Use it to discover payload variants and bypass cases inside canonical topics.
- Do not let its folder tree dictate Web navigation.
- Keep payloads linked to parent vulnerability topics until the Payloads domain is designed.

## Remaining Web review

- Review canonical placement for JWT, OAuth, CSRF, CORS, WebSockets, request smuggling, cache poisoning and prototype pollution.
- Decide Core / Extended / Specialized tiers.
- Approve the first standalone page batch.
- Only then build the Fumadocs Page Tree and Web homepage.


# Active Directory Source Review Findings

Research date: 2026-12-15

This review inspected the current HackTricks SUMMARY section for Active Directory Methodology, the InternalAllTheThings AD Markdown tree, and The Hacker Recipes AD source tree. It compares information architecture and coverage signals; it is not a technical verification of every command or attack procedure.

## HackTricks

Current navigation: https://github.com/HackTricks-wiki/hacktricks/blob/master/src/SUMMARY.md

The AD Methodology section includes ACL/ACE abuse, AD CS, AD DNS, ADWS, AS-REP roasting, BloodHound, constrained/unconstrained/RBCD delegation, DCSync, Kerberos authentication, Kerberoasting, LAPS, MSSQL AD abuse, LDAP signing/channel binding, Pass-the-Ticket, password spraying, privileged groups, security descriptors, SID History and Golden/Silver tickets. NTLM, lateral movement and Windows credential theft also appear as separate sibling sections in its wider Windows tree.

SECINDEX adaptation:
- Keep the substantive topic coverage.
- Reorganize it into user lookup tasks: domain discovery, directory object enumeration, authentication/credentials, permissions/delegation/attack paths, domain services/policy, trusts, and domain access.
- Do not force users to search across separate upstream folders for related AD work.
- Generic SMB/LDAP/Kerberos service testing remains in Services & Ports.

## InternalAllTheThings

Current AD collection: https://github.com/swisskyrepo/InternalAllTheThings/tree/main/docs/active-directory

The repository includes AD DS enumeration, groups, ACL/ACE, Group Policy, integrated DNS, AD CS and ESC families, AS-REP/Kerberoasting/Timeroasting, Kerberos delegation and tickets, NTLM capture/Pass-the-Hash/relay, coercion, LAPS, gMSA/dMSA, GPP, DSRM, Shadow Credentials, trusts, SID History, SCCM/MECM, PXE and related enterprise infrastructure.

SECINDEX adaptation:
- Treat it as a substantial GitHub-only technical source for Chinese topic research.
- Preserve useful command detail and prerequisites.
- Reorganize its material around SECINDEX retrieval tasks rather than mirroring the file tree.

## The Hacker Recipes

Current AD source tree: https://github.com/The-Hacker-Recipes/The-Hacker-Recipes/tree/main/docs/src/ad

The source tree separates reconnaissance (including BloodHound and enum4linux), movement topics (Kerberos, NTLM, DACL, AD CS, trusts), credential dumping and persistence. Kerberos has focused groups for roasting, delegation, forged tickets, pass-the operations and principal confusion. AD CS and DACL have their own collections and supporting diagrams.

SECINDEX adaptation:
- Preserve prerequisites, relationships, operational steps and consequences together in each practical topic.
- Use diagrams when they clarify complex relationships; create original diagrams for SECINDEX rather than copying assets without license review.
- Do not adopt Recon / Movement / Persistence as the SECINDEX sidebar structure.

## Microsoft Learn and tool documentation

Use Microsoft Learn as the authority for AD DS, LDAP, Kerberos, Group Policy, AD CS, trusts and Windows administration semantics. Use official documentation for NetExec, Impacket, BloodHound, Rubeus and Certipy to verify command syntax and tool-specific behavior. Community references are topic-discovery and practical-workflow sources, not final authority for platform behavior.

## AD taxonomy decisions

The revised AD taxonomy separates:
- domain/forest discovery;
- directory object enumeration;
- authentication and credential attacks;
- permissions, delegation and attack paths;
- domain services and policy (GPO, AD CS, AD-integrated DNS);
- trusts and cross-domain access;
- domain access and lateral movement.

It explicitly distinguishes generic LDAP/Kerberos/SMB service references from AD-specific domain operations, and local Windows host checks from domain security topics.


# Internal Network Source Review Findings

Research date: 2026-12-15

This review inspected the current HackTricks navigation, InternalAllTheThings network discovery and pivoting Markdown, and The Hacker Recipes infrastructure pivoting pages. It compares topic organization and coverage; it is not a verification of every command or tool capability.

## HackTricks

The current navigation has a dedicated Tunneling and Port Forwarding topic. SOCKS is also present in Network Services Pentesting, while Windows lateral movement is kept under Windows/AD-related material.

SECINDEX adaptation:
- Make tunneling and port forwarding directly discoverable under Internal Network.
- Keep SOCKS proxy as a network-access technique, while retaining the generic SOCKS service/protocol facts in Services & Ports if needed.
- Keep service enumeration and AD-specific remote execution in their canonical domains.

Source: https://github.com/HackTricks-wiki/hacktricks/blob/master/src/SUMMARY.md

## InternalAllTheThings

Relevant files:
- https://github.com/swisskyrepo/InternalAllTheThings/blob/main/docs/cheatsheets/network-discovery.md
- https://github.com/swisskyrepo/InternalAllTheThings/blob/main/docs/redteam/pivoting/network-pivoting-techniques.md
- https://github.com/swisskyrepo/InternalAllTheThings/blob/main/docs/redteam/pivoting/network-pivoting-tools.md

The network discovery cheat sheet combines interface/neighbor information, DHCP/DNS/NBT-NS/mDNS discovery, ARP and host discovery, and port scanning. Its pivoting material separates SOCKS proxy use from port forwarding and includes proxychains, SSH, Netsh, Chisel, Ligolo-ng and other implementations.

SECINDEX adaptation:
- Keep network discovery as a user-facing task group.
- Distinguish pivoting techniques from the tool catalog.
- Do not reproduce the upstream tool comparison table as the main navigation.

## The Hacker Recipes

Relevant files:
- https://github.com/The-Hacker-Recipes/The-Hacker-Recipes/blob/main/docs/src/infra/pivoting/port-forwarding.md
- https://github.com/The-Hacker-Recipes/The-Hacker-Recipes/blob/main/docs/src/infra/pivoting/socks-proxy.md

Its pivoting section has separate Port Forwarding and SOCKS Proxy pages. Port forwarding distinguishes local, remote and dynamic forwarding, with SSH, Chisel, Meterpreter and other implementations. SOCKS Proxy explains dynamic/reverse dynamic forwarding, proxy clients and chaining.

SECINDEX adaptation:
- Preserve the distinction between port forwarding and SOCKS.
- Keep practical setup and usage in the relevant technique page.
- Use original diagrams to explain chained paths.
- Do not assume every listed tunneling tool deserves an independent navigation page.

## Internal Network taxonomy decisions

The revised taxonomy separates:
- Network & Host Discovery;
- Network Reachability & Segmentation;
- Pivoting & Network Tunneling;
- Port Forwarding & Proxies;
- Traffic Path Validation & Troubleshooting.

It explicitly excludes generic service enumeration, local host privilege escalation and AD-specific lateral movement.
