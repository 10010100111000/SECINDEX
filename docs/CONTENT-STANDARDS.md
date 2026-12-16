# Content Standards

## 1. Page purpose

A page answers a concrete penetration-testing lookup need quickly. SECINDEX is a Chinese-language, HackTricks-style technical reference with a more deliberate retrieval structure; it is not a textbook, operating-system command manual or full vendor manual.

Good page units include one service (SMB, DNS, SSH), one vulnerability/technique (SQL injection, SSRF, Kerberoasting), one host-testing topic, one tool, or one focused operation with independent reuse value.

Do not split every command or every article subsection into its own page.

## 2. Page-type outlines

Templates are starting points, not mandatory identical outlines.

### Service page

Select relevant sections only:
- port/protocol facts;
- service identification;
- unauthenticated access checks, if relevant;
- enumeration targets and commands;
- authenticated checks, if relevant;
- configuration weaknesses / known vulnerability paths;
- exploitation and follow-on paths, if relevant;
- related tools and topics.

### Web vulnerability page

Select relevant sections:
- affected input/sink or attack surface;
- quick detection and validation;
- useful variants and contexts;
- concise test workflow;
- relevant bypasses/edge cases;
- tool-assisted checks;
- links to payloads and adjacent topics.

Explain only what is needed to use the reference correctly, but do not over-compress useful technical detail.

### Host testing page

- identify the practical testing question;
- show relevant enumeration/check commands;
- include both native OS commands and external security-tool commands where useful;
- keep discovery conditions, validation and exploitation together when they form one practical technique;
- explain relevant prerequisites and platform/version caveats;
- link external tools to their canonical Tools pages;
- link adjacent service, AD and Internal Network topics.

Do not write a generic paragraph saying host topics “use native commands”. Simply present relevant commands and tools in context.

### Tool page

- common task commands first;
- high-value parameters and syntax notes;
- tool-specific features (e.g. Nmap NSE, Burp Repeater, NetExec protocols);
- concise chained workflow only when commonly used;
- version caveats and official references.

Do not include product history, exhaustive option catalogs, copied help output or generic output-interpretation chapters.

### Workflow/checklist page

- objective and scope;
- ordered checks only when the task is genuinely sequential;
- links to canonical service/technique/tool pages;
- branch/return conditions where workflow is iterative.

A workflow page aggregates canonical content; it does not duplicate command blocks.

## 3. Command blocks

- Commands must be complete and syntactically plausible for the stated environment.
- Use consistent placeholders such as TARGET, DOMAIN, USER, WORDLIST, LHOST and LPORT.
- State context (local/remote, authenticated/anonymous, Linux/Windows, TCP/UDP) when it affects execution.
- Show native commands and external tool commands in the topic where they are relevant.
- Link external tool names to their canonical Tools pages, but keep the executable command visible in context.
- Separate alternatives when they differ materially.
- Do not use editorial placeholders such as [insert command here].
- Do not invent flags. Verify syntax against authoritative documentation.
- Avoid long command lists that differ only cosmetically.

## 4. Right-side TOC

Good:
- Discover live hosts
- Scan selected TCP ports
- Scan all TCP ports
- Identify service versions
- Enumerate SMB shares
- Query LDAP users

Avoid:
- High-frequency commands
- Common usage
- Result interpretation
- Advanced content
- Other information

Use heading text that lets readers decide whether a section is relevant without reading the body.

## 5. Density and typography

- Prioritize scanability and information density.
- Use compact tables and multi-column name indexes when they speed up lookup.
- Tool-name index: names/aliases only; no purpose descriptions or category badges.
- Tool homepage: name index first; task/methodology navigation below.
- Keep descriptions short and only when they disambiguate.
- Do not fill space with promotional cards or generic introductions.

## 6. Canonical content and cross-links

A topic has one canonical page. It may appear in several indexes through metadata and links.

Examples:
- Generic Kerberos service identification: Services & Ports.
- Kerberos in AD authentication/attacks: Active Directory.
- NetExec: one Tools article, linked from SMB, LDAP, credential validation and lateral access.
- SUID: Linux Host Security; GTFOBins can be linked as a binary/function reference.

Cross-links clarify relationships; they do not create duplicate copies.

## 7. Metadata baseline

Suggested frontmatter (only applicable fields should be used):

~~~yaml
---
title: SMB
type: service
aliases:
  - microsoft-ds
ports:
  - number: 445
    protocol: tcp
  - number: 139
    protocol: tcp
platforms:
  - windows
  - linux
phases:
  - service-enumeration
  - vulnerability-validation
related:
  - tools/netexec
  - services/kerberos
sources:
  - https://www.samba.org/
verification:
  status: source-checked
  checked_at: YYYY-MM-DD
---
~~~

Define and validate the actual schema before bulk authoring.

## 8. Language and source depth

- Chinese is the primary explanatory language.
- Preserve standard English names for protocols, tools, flags, Windows objects and security concepts.
- Do not translate tool names, command names, protocol identifiers or standard acronyms.
- Preserve useful technical detail from strong references; do not turn substantive procedures into shallow summaries.
- Reorganize source material for better retrieval rather than copying its navigation structure.
- Cite/link upstream sources and follow their licenses when adapting material.
- Keep terminology consistent across pages.


## 9. Execution context and content ownership

Classify an article by the target and testing objective, not by the operating system where a command happens to run.

- SMB enumeration remains in Services & Ports → SMB, whether the client command runs on Linux or Windows.
- LDAP service queries remain in Services & Ports → LDAP; AD domain object enumeration belongs in Active Directory.
- Local Windows process/user/service enumeration belongs in Host Security → Windows.
- A PowerShell command querying a remote Windows host remains in the relevant target-topic page; execution location does not change the topic's canonical domain.

Where useful, annotate individual command blocks with optional context: execution platform, execution location, target platform, target service/protocol, access requirement and operation. These are optional command-level attributes, not mandatory article sections.

Do not force every article to have separate “local” and “remote” sections. Use them only when both execution modes are meaningful and the distinction helps the reader.


## 10. Service reference article pattern

For Services & Ports, use a phase-oriented flow inspired by practical service references such as HackIndex, while preserving SECINDEX's own structure and Chinese explanations. Recommended phases are Basic Information, Enumeration, Vulnerability Discovery, Exploitation and Post-Exploitation / Follow-on. Include only phases that genuinely apply; do not fill a page with empty or generic sections to satisfy a template.

Each operation should have:
- a concrete right-TOC heading naming the check or action;
- a short statement of what it establishes;
- a minimal, verified command or protocol exchange;
- relevant prerequisites and transport/authentication context;
- expected evidence or the next decision, only when it helps;
- safe handling notes for state-changing commands.

Preserve useful technical depth from HackTricks and other reliable cheatsheets, but distinguish upstream reference material from independent verification. Use RFCs and vendor/tool documentation for protocol semantics and command syntax. Do not copy text verbatim; reorganize, explain and cite sources.


## 11. Multi-source research and source traceability

Do not build a service article from a single cheatsheet. For each service, compare HackTricks, HackIndex, at least one additional reputable cheatsheet/practical reference, and the applicable RFC/vendor/official tool documentation. Use cheatsheets to discover practical checks and useful organization; use standards and official documentation to settle protocol semantics, command behavior and tool options.

Create a source-mapping note for each researched service. Record each source's actual contribution, conflicting claims, what SECINDEX adopted or intentionally omitted, and the verification state. Do not silently merge incompatible advice or copy upstream prose. Preserve useful technical depth, rewrite in Chinese, and explain prerequisites, what each command establishes, expected evidence and the next testing decision.

Use separate labels for source-reviewed, standards/tool-doc-checked and live-tested. A successful build or reading official documentation does not mean commands were executed against a live service.


## 12. Interactive protocol commands in Enumeration

When a service exposes an interactive text protocol or command shell (for example POP3, SMTP, IMAP, FTP, Redis, Memcached, PostgreSQL psql, or an LDAP client), its service article must include a compact command quick-reference in the **Enumeration** phase.

- List the common commands a tester can enter after connecting, grouped by practical purpose (capability discovery, listing/querying, reading, authentication, session control, etc.).
- Show concise syntax and a one-line description; include a short interactive session where it materially helps.
- Include commands relevant to later authenticated use when they are part of the same protocol, but clearly label authentication prerequisites and transport requirements.
- Identify state-changing or destructive commands (delete, write, reset, publish, send, shutdown) and warn about their effects. Do not present them as routine read-only enumeration.
- Do not reproduce the entire protocol command set in the article. End the quick-reference with a link to the authoritative complete command reference (RFC, official protocol documentation, or official implementation manual).
- The complete command reference link is a lookup destination, not a substitute for listing the common commands locally.
- Apply this only where an interactive command set exists. Do not force artificial command lists onto services that are primarily queried through other interfaces.

This rule is service-specific content guidance. It does not mean every service page must have identical headings or identical command tables.
