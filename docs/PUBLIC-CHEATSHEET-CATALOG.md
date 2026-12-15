# Public Cheatsheet & Reference Catalog

Research date: 2026-12-15

Purpose: identify widely used public references that can inform SECINDEX coverage, taxonomy, workflows and quick-reference UX. Some are websites; many are GitHub-only repositories. This catalog is a research map, not a list of content to copy.

## 1. Core cross-domain references

| Project | Format | Main value to SECINDEX | Intended use |
|---|---|---|---|
| HackTricks | Website + GitHub | Broad services, Web, Linux, Windows, AD and network coverage | Coverage discovery; compare taxonomy and identify missing topics |
| PayloadsAllTheThings | GitHub repository | Payload families, bypasses, exploitation notes and technology-specific cases | Discover subtopics and payload variants under canonical vulnerability pages |
| InternalAllTheThings | GitHub repository | Active Directory and internal pentest cheatsheets | AD/internal coverage and practical workflow discovery |
| awesome-pentest-cheat-sheets | GitHub repository | Curated links to many independent cheatsheets | Discovery index; find specialist references rather than duplicate their content |
| PortSwigger Web Security Academy | Website | Structured Web vulnerability topics and hands-on labs | Primary Web topic and testing-workflow reference |
| OWASP WSTG | Website + GitHub | Systematic Web testing methodology | Completeness and testing-domain validation |

## 2. Linux host security

### GTFOBins
- https://gtfobins.github.io/
- Repository: https://github.com/GTFOBins/GTFOBins.github.io
- Format: dedicated interactive website backed by structured repository data.
- Value: excellent executable-name index with function/context filtering (e.g. shell, file read/write, upload/download, sudo, SUID, capabilities).
- SECINDEX decision: **do not recreate or copy GTFOBins.** Link to it as the canonical specialist resource. SECINDEX should cover the broader host-assessment workflow (system/network/user/process enumeration, permissions, credentials, service misconfiguration and privilege escalation) and link to GTFOBins for binary-specific capability lookup.

### PEASS-ng
- https://github.com/peass-ng/PEASS-ng
- Format: GitHub repository and downloadable enumeration scripts.
- Value: practical Linux/Windows privilege-escalation enumeration coverage; useful for mapping what automated enumeration checks inspect.
- SECINDEX decision: use as a checklist-discovery and tool-reference source. Do not reproduce all script output or treat PEASS findings as a complete manual assessment.

### Linux Privilege Escalation checklists and notes
Candidate repositories discovered:
- https://github.com/m3dium/linux-privilege-escalation-checklist
- https://github.com/isch1zo/Linux-PrivEsc-cheatsheat
- https://github.com/omdahikar/Linux-Privilege-Escalation
- https://github.com/r1sh1x/Linux-Privilege-Escalation-Field-Manual

SECINDEX decision: these are candidate community notes, not automatically authoritative. Inspect maintenance, source citations, technical accuracy and license before relying on them. Use them to find checklist gaps, then verify commands against upstream tools/man-pages.

## 3. Windows host security

### LOLBAS
- https://lolbas-project.github.io/
- Repository: https://github.com/LOLBAS-Project/LOLBAS
- Format: searchable website backed by structured YAML repository data.
- Value: Windows binaries, scripts and libraries with documented behaviors and use cases.
- SECINDEX decision: link to LOLBAS for binary-specific lookup. SECINDEX should cover the broader Windows host enumeration and local security-boundary workflow.

### PEASS-ng / WinPEAS
- https://github.com/peass-ng/PEASS-ng
- Format: GitHub repository and downloadable enumeration scripts.
- Value: Windows host enumeration and privilege-escalation checks.
- SECINDEX decision: map checks to Host Security taxonomy; keep WinPEAS as a tool page/reference rather than duplicating its output catalog.

### Windows Privilege Escalation Cookbook
- https://github.com/nickvourd/Windows-Local-Privilege-Escalation-Cookbook
- Format: GitHub-only notes/cookbook.
- Value: candidate reference for Windows local privilege escalation topics.
- SECINDEX decision: inspect page-by-page before adopting; validate commands and Windows-version behavior against Microsoft documentation and tested environments.

## 4. Active Directory and internal network

### InternalAllTheThings
- https://github.com/swisskyrepo/InternalAllTheThings
- Description: Active Directory and Internal Pentest Cheatsheets.
- Format: GitHub repository / Markdown notes.
- Value: AD and internal pentest topic breadth, practical command collections and cross-topic coverage.
- SECINDEX decision: a major content-discovery reference for AD and internal network. Reorganize around SECINDEX taxonomy and methodology; do not mirror its folder tree blindly.

### Active Directory Exploitation Cheat Sheet
- https://github.com/Tib3rius/Active-Directory-Exploitation-Cheat-Sheet
- Format: GitHub repository.
- Value: common AD enumeration and attack methods.
- SECINDEX decision: compare against the AD topic inventory and command coverage. Verify tool syntax against the relevant tool's current documentation.

### BloodHound documentation
- https://bloodhound.specterops.io/
- Format: official documentation website.
- Value: AD relationship model, data collection concepts and graph analysis.
- SECINDEX decision: use for BloodHound-specific concepts and tool workflows, not as the whole AD methodology.

### Impacket
- https://github.com/fortra/impacket
- Format: GitHub repository with examples and protocol implementations.
- Value: protocol-level examples and practical AD/network operations.
- SECINDEX decision: use examples as a discovery source; verify current syntax and explain the relevant protocol context in SECINDEX.

## 5. Web security

### PortSwigger Web Security Academy
- https://portswigger.net/web-security/
- Format: polished learning website with topic pages and labs.
- Value: strong topic taxonomy and concrete vulnerability testing material.
- SECINDEX decision: primary reference for Web topic coverage and testing concepts; do not copy its learning-course layout.

### OWASP WSTG
- https://owasp.org/www-project-web-security-testing-guide/
- Repository: https://github.com/OWASP/wstg
- Format: published guide and source repository.
- Value: systematic Web application testing categories.
- SECINDEX decision: completeness checklist, not a required page hierarchy.

### PayloadsAllTheThings
- https://github.com/swisskyrepo/PayloadsAllTheThings
- Format: GitHub-only Markdown/payload collection.
- Value: broad payload variants and bypass examples across Web and other attack surfaces.
- SECINDEX decision: link payload material to its parent vulnerability; do not make its directory tree the Web taxonomy.

### Web Security Cheatsheets
Candidate repositories:
- https://github.com/Mehdi0x90/Web_Hacking
- https://github.com/Mdot0/Pentesting-Methodology
- https://github.com/feritozner/BypassManual

SECINDEX decision: candidate supplementary notes. Review freshness, licensing, evidence and accuracy before using any technical claim.

## 6. Network services and tools

### Nmap
- https://nmap.org/book/man.html
- https://github.com/nmap/nmap
- Use official documentation for scanning semantics, service/version detection, NSE and option behavior. Use nmap-services as a practical reference, not as proof that a detected port hosts that service.

### NetExec
- https://github.com/Pennyw0rth/NetExec
- Use official project documentation and module help for supported protocols, options and command syntax.

### Impacket
- https://github.com/fortra/impacket
- Use examples and protocol implementations to discover practical operations; verify current behavior before authoring.

### Ligolo-ng
- https://github.com/Nicocha30/ligolo-ng
- Use official docs/examples for tunnel setup, routing and agent/proxy behavior.

### Chisel
- https://github.com/jpillora/chisel
- Use official repository documentation for client/server modes, reverse/forward tunnels and SOCKS options.

## 7. How SECINDEX should use references

For every candidate source, record:

- domain and topic coverage;
- format (website, GitHub-only Markdown, structured data, tool repository);
- maintenance/activity status;
- license and attribution requirements;
- technical authority level;
- exact pages/files used;
- what SECINDEX learned from it;
- what is independently authored versus quoted/reused;
- verification status for commands and claims.

### Source quality tiers

1. **Authoritative:** protocol standards, vendor documentation, official tool documentation, Microsoft Learn, IANA, OWASP standards.
2. **Maintained specialist reference:** PortSwigger Academy, HackTricks, GTFOBins, LOLBAS, maintained tool projects.
3. **Community cheatsheet:** useful for discovery and alternate workflows, but every technical claim needs independent verification.
4. **Unverified personal notes:** leads only; do not use as factual authority without corroboration.

### Important reuse rule

A project can be an excellent resource without being something SECINDEX should reproduce.

GTFOBins and LOLBAS are examples: their dedicated lookup models are already strong. SECINDEX should link users to them where they are the best tool for the task, while concentrating on the broader navigation, methodology and cross-domain quick-reference experience.

Do not copy upstream Markdown wholesale. Check each repository's license, retain required attribution and notices, and prefer original concise Chinese summaries with links to the canonical source.
