# SECINDEX UX & Retrieval Model

Status: approved design direction for the next planning iterations. This document defines what SECINDEX learns from established references and what it deliberately does differently.

## 1. Product identity

SECINDEX is a Chinese penetration-testing quick-reference knowledge base. It is intended to make substantive public security knowledge easier to retrieve, not to reproduce upstream websites or turn the material into a course.

The primary question is: **“What am I testing, and where is the most useful practical reference for it?”**

The site must support:
- a tester who already knows the name of a service, vulnerability, technique or tool;
- a tester who knows the task but not the exact technique/tool name;
- a tester who needs to compare execution methods, prerequisites or target contexts.

## 2. Reference projects and what to learn from them

| Reference | Primary lesson | SECINDEX adaptation |
|---|---|---|
| HackIndex | Direct service/port lookup and navigation from a discovered service into testing content | Use dense indexes and service-centric pages; do not copy its entire taxonomy |
| HackTricks | Broad technical coverage, practical commands, exploitation paths and cross-topic detail | Use as a major content source; reorganize for more predictable retrieval |
| WADComs | Multi-dimensional command discovery and filtering | Use execution platform, target platform, service/protocol, access condition and operation as metadata where useful |
| The Hacker Recipes | Contextual explanations and connected attack procedures | Preserve prerequisites, conditions, steps and relationships in technical pages |
| PortSwigger Academy | Strong Web vulnerability topic coverage and practical labs | Use for Web topic discovery and validation, not as the whole navigation model |
| OWASP WSTG | Systematic testing-area coverage | Use as a completeness/methodology check |
| MITRE ATT&CK | Shared vocabulary and relationships among adversary tactics/techniques | Add mappings as cross-reference metadata where meaningful; do not use ATT&CK as the primary sidebar taxonomy |

Specialist indexes such as GTFOBins and LOLBAS are already excellent at narrow lookup tasks. SECINDEX should link to them when useful rather than build competing catalogs.

## 3. Four layers of retrieval

### Layer 1 — Top navigation: knowledge domain

Current baseline:
- Services & Ports
- Web Security
- Host Security
- Active Directory
- Internal Network
- Tools
- Payloads (not designed)
- Decision Trees (not designed)

The first five are penetration-testing knowledge domains. Tools is the external security-tool command reference. Payloads and Decision Trees remain open.

### Layer 2 — Domain homepage: fast entry

Every domain homepage should make full use of the content area:
- dense direct-name indexes for known-item lookup (ports/services, vulnerability names, tools, techniques);
- concise task/category navigation for users who do not know the exact term;
- useful cross-links between related domains;
- no promotional hero, verbose explanatory cards or duplicated lists.

The balance differs by domain. Services emphasizes ports and service names; Web emphasizes vulnerability names; Tools emphasizes tool names; Host emphasizes common host-testing tasks and platform entry points.

### Layer 3 — Left sidebar: retrieval taxonomy

The sidebar organizes recognizable knowledge topics and testing tasks. It is not a mandatory sequence or a textbook outline.

- Use concise names users can predict.
- Use two or three levels when justified by real category boundaries.
- A third level is for an independent topic/category, not a command or article subsection.
- Assign each topic one canonical location.
- Link to related topics elsewhere instead of duplicating pages.

### Layer 4 — Article and right TOC: practical technical reference

Articles contain the actual commands, conditions, explanations and procedures. Right TOC headings describe the concrete operation or topic in that article.

A page may combine:
- native OS commands;
- external-tool commands;
- protocol/client commands;
- prerequisites and access conditions;
- validation and exploitation steps;
- relevant technical explanation and caveats.

Do not split one coherent test path into separate pages merely because commands run on different operating systems.

## 4. Content ownership: classify by target and testing objective

The primary content location is determined by **what is being tested**, not by the operating system on which a command happens to run.

| Target / objective | Canonical domain |
|---|---|
| SMB service behavior, shares and SMB authentication | Services & Ports → SMB |
| LDAP service behavior and generic LDAP queries | Services & Ports → LDAP |
| AD domain users, groups, OUs, domain authentication and domain permissions | Active Directory |
| Local Windows users, processes, services, tokens and local privilege escalation | Host Security → Windows |
| Local Linux users, processes, services, permissions and local privilege escalation | Host Security → Linux |
| Web application behavior, vulnerabilities and APIs | Web Security |
| Routing, reachability, tunnels, proxies and pivoting | Internal Network |
| Full reference for an external security tool's commands/options | Tools |

A Linux command that remotely enumerates a Windows SMB service remains in the SMB topic. A PowerShell command that queries a remote host remains in the topic for the object being queried. Execution platform does not decide the knowledge domain.

## 5. Command-level context metadata

Where it improves lookup, commands may carry independent context fields:

| Field | Meaning | Example |
|---|---|---|
| execution_platform | Where the command runs | linux, windows |
| execution_location | Local to target or remote attacker/admin host | target-local, remote |
| target_platform | Platform of the target | windows, linux, domain |
| target_service | Network service involved | smb, ldap, winrm |
| access_requirement | Authentication/privilege condition | anonymous, authenticated, local-user, administrator |
| protocol | Protocol used | smb, rpc, ldap, winrm |
| operation | What the command does | enumeration, validation, exploitation |

These fields are optional and command-level. Do not force all of them into every page or show a metadata form before every command. The UI may later use them for compact labels or filters when a real retrieval need exists.

Important distinctions:
- Linux does not mean remote; Windows does not mean local.
- A command can run on Windows and query another Windows host.
- A command can run on Linux and query a Windows service.
- “Local enumeration” and “remote enumeration” describe execution context, not separate top-level knowledge domains.
- SMB/LDAP service enumeration belongs to Services & Ports; AD object enumeration belongs to Active Directory; local account/process enumeration belongs to Host Security.

## 6. How to present multiple execution methods

Keep methods together when they answer the same testing question.

Example: a “Windows local user and group enumeration” topic may show target-local CMD/PowerShell commands and, where relevant, an external enumeration utility running on the target.

Example: an “SMB user enumeration” topic may show anonymous and authenticated methods, Linux and Windows clients, and the relevant access requirements.

Do not force every article to have “Local” and “Remote” sections. Use those headings only when both modes are meaningful and the distinction helps retrieval.

For external tools:
- show the actual command in the topic where it is useful;
- link the tool name to its canonical Tools page;
- keep broader option reference and tool-specific feature coverage in Tools;
- do not hide the practical command behind a link.

## 7. Methodology and ATT&CK

Methodology is a cross-reference dimension, not the only sidebar hierarchy.

- A topic can be relevant to multiple testing phases.
- The workflow is iterative; it is not a required linear course.
- ATT&CK Tactic/Technique IDs may be attached when there is a defensible mapping.
- ATT&CK mappings must not dictate SECINDEX page boundaries or imply that every pentest check is an ATT&CK technique.
- Use ATT&CK as an optional coverage and relationship layer, not as a replacement for service/Web/host/AD/internal-network navigation.

## 8. Fumadocs implementation implications

- Use Fumadocs Page Tree as the source for the left sidebar.
- Use MDX headings for the right TOC.
- Domain homepages are custom pages/components inside the Fumadocs layout and design language.
- Use frontmatter/content metadata for canonical topic, aliases, platform, service, phase and related topics.
- Command-level execution metadata may be represented by a reusable MDX component or structured data block; decide implementation only after representative examples are designed.
- Do not create a custom navigation engine parallel to Fumadocs.
- No database is planned.

## 9. Validation tasks for UX

Test the design against real lookup questions:

1. “I found TCP/445; where is SMB enumeration?”
2. “I need to query domain users from Linux; is that SMB, LDAP or AD?”
3. “I have a Windows shell; how do I enumerate local users and services?”
4. “I need to inspect a Windows service permission; where do native and external commands appear?”
5. “I need to use NetExec; where is its complete option reference?”
6. “I found a low-privilege shell and want a local privilege-escalation checklist.”
7. “I need to reach a different subnet through a pivot.”
8. “I know a vulnerability name but not which tool to use.”

The correct destination should be predictable without users having to understand the internal taxonomy first.

## 10. Decision summary

SECINDEX learns:
- HackIndex's direct lookup and service-first UX;
- HackTricks' practical technical breadth;
- WADComs' contextual/multi-dimensional command discovery;
- The Hacker Recipes' connected technical procedures;
- PortSwigger and WSTG's Web topic coverage;
- ATT&CK's optional technique relationship vocabulary.

SECINDEX does not copy any one project's complete navigation. Its own information architecture is determined by Chinese-language lookup behavior and the target/testing object.
