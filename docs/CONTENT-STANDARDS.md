# Content Standards

## 1. Page purpose

A page answers a concrete lookup need quickly. It is not a textbook chapter or a full vendor manual.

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

Explain only what is needed to use the reference correctly.

### Host technique page

Use the relevant platform and test context:

- when to check it;
- commands to enumerate the condition;
- exact condition/output that changes the next action;
- relevant exploitation or escalation path;
- platform/version caveats;
- related tools and references.

Avoid generic output-analysis sections where no meaningful decision follows.

### Tool page

- common task commands first;
- high-value options and syntax notes;
- tool-specific features (e.g. Nmap NSE, Burp Repeater, NetExec protocols);
- concise chained workflow only when commonly used;
- version caveats and official references.

Do not include product history, exhaustive option catalogs, copied help output or generic output-interpretation chapters.

### Workflow/checklist page

- objective and scope;
- ordered checks;
- links to canonical service/technique/tool pages;
- branch/return conditions where workflow is iterative.

A workflow page aggregates canonical content; it does not duplicate command blocks.

## 3. Command blocks

- Commands must be complete and syntactically plausible for the stated environment.
- Use consistent placeholders such as TARGET, DOMAIN, USER, WORDLIST, LHOST and LPORT.
- State context (local/remote, authenticated/anonymous, Linux/Windows, TCP/UDP) when it affects execution.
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

## 8. Language

- Chinese is the primary explanatory language.
- Preserve standard English names for protocols, tools, flags, Windows objects and security concepts.
- Do not translate tool names, command names, protocol identifiers or standard acronyms.
- Keep terminology consistent across pages.
