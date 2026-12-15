# SECINDEX Roadmap

## Phase 0 — Architecture baseline

- [x] Create public repository.
- [x] Record product principles and navigation boundaries.
- [x] Record upstream source mapping.
- [x] Define quick-reference content standards.
- [ ] Review taxonomy with the project owner before building the full site.

## Phase 1 — Taxonomy review

Review in this order:

1. Services & Ports: validate service families, protocol/port aliases and page granularity.
2. Web Security: compare taxonomy against current PortSwigger Academy topics and OWASP WSTG.
3. Host Security: validate Linux and Windows testing stages and avoid overlap with AD.
4. Active Directory: validate object, authentication, permission and domain-access boundaries.
5. Internal Network: validate routing, reachability, tunneling and pivoting boundaries.
6. Tools: create canonical tool-name inventory and multi-phase associations.

Deliverable: approved navigation tree and topic inventory with explicit status: planned, outlined, source-checked or tested.

## Phase 2 — Fumadocs foundation

- Confirm supported Fumadocs + Next.js setup at implementation time.
- Build using official MDX integration and Docs Layout.
- Use Fumadocs Page Tree for the left sidebar.
- Generate right TOC from MDX headings.
- Build domain landing pages inside Fumadocs design system.
- Add metadata-driven port/tool/vulnerability indexes.
- Keep content file-based; no database.

Official references:
- https://www.fumadocs.dev/docs/mdx/next
- https://www.fumadocs.dev/docs/ui/layouts/page
- https://www.fumadocs.dev/docs/ui/layouts/docs

## Phase 3 — Representative content

Create representative pages before scaling:

- Services: SMB, DNS, SSH, HTTP.
- Web: SQL injection, authentication, access control, SSRF, file upload.
- Host: Linux information gathering, Linux sudo/SUID, Windows token privileges, Windows service permissions.
- Active Directory: domain discovery, LDAP enumeration, Kerberos, ACL/delegation.
- Internal Network: route discovery, SOCKS/proxy, tunneling and port forwarding.
- Tools: Nmap, Burp Suite, ffuf, NetExec, Impacket, BloodHound.

These pages validate navigation, templates and technical quality; this list is not exhaustive.

## Phase 4 — Desktop UX validation

Validate with real lookup tasks:

- I see TCP/445; where do I go?
- I know the tool is Nmap; where are the commands?
- I do not know which tool to use for VHost discovery.
- I need to test a login flow.
- I have a low-privilege Windows shell.
- I found a domain controller and need to enumerate AD.
- I need to reach a subnet through a pivot.

Measure whether users reach the correct canonical page with minimal navigation. Add UI elements only when they improve a real lookup task.

## Phase 5 — Expand content

Expand only after representative pages and navigation are accepted. Re-check upstream references and technical versions as content grows.

## Explicitly out of scope

- Detailed Payload taxonomy.
- Detailed Decision Tree taxonomy and interaction model.
- Mobile-first redesign.
- Database-backed CMS.
- Copying upstream content wholesale.
- Authoring every listed topic before the information architecture is validated.


## Web taxonomy review update (2026-12-15)

- [x] Compare current PortSwigger Web Security Academy topic index.
- [x] Compare OWASP WSTG v4.2 and v5.0 category changes.
- [x] Inspect current HackTricks Web navigation tree.
- [x] Inspect PayloadsAllTheThings topic directory structure.
- [x] Expand Web taxonomy with identity, authentication, authorization, session, configuration, error handling, cryptography, injection, file handling, business logic, client-side, APIs and emerging topics.
- [x] Add Web priority tiers and an initial page plan.
- [ ] Review canonical placement for cross-cutting topics.
- [ ] Approve Web Core / Extended / Specialized tiers and first page batch.

See [Web Taxonomy](../taxonomy/web.md), [Web Priorities](../taxonomy/web-priorities.md), [Web Page Plan](../taxonomy/web-page-plan.md) and [Upstream Structure Review](UPSTREAM-STRUCTURE-REVIEW.md).


## Host Security taxonomy review update (2026-12-15)

- [x] Inspect HackTricks Linux navigation and Windows Hardening / local privilege escalation / AD / lateral movement boundaries.
- [x] Reorganize Host Security around host-assessment tasks rather than mirroring HackTricks folders.
- [x] Separate Linux and Windows platform-specific checks.
- [x] Separate host-local checks from AD domain attacks and internal-network pivoting.
- [x] Add host content priorities and representative page plan.
- [ ] Review host taxonomy boundaries and approve the first page batch.

See [Host Taxonomy](../taxonomy/hosts.md), [Host Priorities](../taxonomy/host-priorities.md) and [Host Page Plan](../taxonomy/host-page-plan.md).


## UX and retrieval model update (2026-12-15)

- [x] Define the distinct roles of HackIndex, HackTricks, WADComs, The Hacker Recipes, PortSwigger, WSTG and ATT&CK as references.
- [x] Define content ownership by target/testing objective rather than command execution platform.
- [x] Define optional command-level execution context metadata.
- [x] Clarify that native and external-tool commands both appear in context within technical topics.
- [ ] Apply the retrieval model while reviewing Active Directory taxonomy.
- [ ] Apply the retrieval model while reviewing Internal Network taxonomy.
- [ ] Validate with representative lookup tasks before implementing custom filters.

See [UX & Retrieval Model](UX-AND-RETRIEVAL-MODEL.md).


## Active Directory taxonomy review update (2026-12-15)

- [x] Inspect HackTricks Active Directory Methodology and adjacent NTLM/lateral-movement/credential sections.
- [x] Inspect InternalAllTheThings AD Markdown topic tree.
- [x] Inspect The Hacker Recipes AD source tree.
- [x] Reorganize AD navigation around retrieval tasks rather than copying upstream folders.
- [x] Clarify ownership boundaries with Services & Ports, Host Security and Internal Network.
- [x] Add AD content priorities and first page candidates.
- [ ] Review cross-cutting topic ownership and approve first AD page batch.

See [AD Taxonomy](../taxonomy/active-directory.md), [AD Priorities](../taxonomy/ad-priorities.md), [AD Page Plan](../taxonomy/ad-page-plan.md) and [Upstream Structure Review](UPSTREAM-STRUCTURE-REVIEW.md).


## Internal Network taxonomy review update (2026-12-15)

- [x] Inspect HackTricks tunneling/port-forwarding and service/lateral-movement boundaries.
- [x] Inspect InternalAllTheThings network discovery and pivoting notes.
- [x] Inspect The Hacker Recipes port-forwarding and SOCKS proxy topics.
- [x] Separate network discovery, reachability/segmentation, pivoting/tunneling, port forwarding/proxies and traffic-path troubleshooting.
- [x] Clarify boundaries with Services & Ports, Active Directory and Host Security.
- [x] Add Internal Network priorities and initial page candidates.
- [ ] Review cross-domain examples and approve the first Internal Network page batch.

See [Internal Network Taxonomy](../taxonomy/internal-network.md), [Priorities](../taxonomy/internal-network-priorities.md), [Page Plan](../taxonomy/internal-network-page-plan.md) and [Upstream Structure Review](UPSTREAM-STRUCTURE-REVIEW.md).


## Cross-domain navigation review update (2026-12-15)

- [x] Reconcile canonical ownership across Services & Ports, Web, Host, AD and Internal Network.
- [x] Clarify SMB/LDAP/Kerberos service topics versus AD-specific directory/authentication attacks.
- [x] Clarify local host enumeration versus AD domain enumeration.
- [x] Clarify network discovery versus service enumeration.
- [x] Clarify pivoting/tunneling versus AD lateral movement.
- [x] Refine Tools homepage: direct tool-name index first, task discovery second.
- [x] Consolidate current architecture in INFORMATION-ARCHITECTURE.md.
- [x] Record enforceable rules in CROSS-DOMAIN-BOUNDARIES.md.
- [ ] Validate representative lookup tasks against the current taxonomy files.
- [ ] Resolve any remaining contradictions and approve the navigation baseline.
- [ ] Build the Fumadocs desktop prototype after the lookup test passes.

See [Information Architecture](INFORMATION-ARCHITECTURE.md), [Cross-Domain Boundaries](CROSS-DOMAIN-BOUNDARIES.md) and [Tools Taxonomy](../taxonomy/tools.md).


## Cross-domain audit and Tools review (2026-12-15)

- [x] Revise Tools homepage: direct tool-name index first, task-based discovery second.
- [x] Consolidate domain scopes and navigation responsibilities in INFORMATION-ARCHITECTURE.md.
- [x] Add canonical ownership and boundary rules in CROSS-DOMAIN-BOUNDARIES.md.
- [x] Clarify Host local network context vs Internal Network topology/reachability.
- [x] Clarify AD Sites and Services subnet objects vs actual network discovery.
- [x] Clarify SOCKS service/protocol reference vs SOCKS proxying/pivoting.
- [x] Run first-pass representative navigation lookup tests.
- [ ] Review remaining tool inventory candidates and maintenance status.
- [ ] Approve exact top-level labels and sidebar depth.
- [ ] Build Fumadocs desktop prototype with representative pages.

See [Navigation Lookup Test](NAVIGATION-LOOKUP-TEST.md), [Cross-Domain Boundaries](CROSS-DOMAIN-BOUNDARIES.md), [Information Architecture](INFORMATION-ARCHITECTURE.md) and [Tools Taxonomy](../taxonomy/tools.md).
