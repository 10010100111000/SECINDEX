# SECINDEX Information Architecture

Status: **cross-domain review baseline v2**. This document consolidates current domain boundaries and retrieval responsibilities before Fumadocs implementation.

## 1. Product identity

SECINDEX is a Chinese penetration-testing quick-reference knowledge base inspired by the technical breadth of HackTricks, but with a more predictable retrieval structure.

It is not an operating-system command manual, a tool catalog only, a sequential course, or a copy of any upstream sidebar.

It is a task- and target-oriented reference system: a Chinese organization of substantial public technical knowledge, with fast lookup for experienced users and task/category discovery for users who do not know the exact term.

## 2. Top-level navigation

| Domain | Canonical scope | Typical lookup question |
|---|---|---|
| Services & Ports | Network-facing services, protocols and their testing | I found 445/SMB; how do I enumerate and test it? |
| Web Security | Web applications, APIs, browser behavior and application vulnerabilities | How do I test this login, input, API or business workflow? |
| Host Security | Local Linux/Windows host state, permissions, credentials and local privilege escalation | I have a shell; what can I inspect and how can I escalate locally? |
| Active Directory | Domain/forest objects, authentication, authorization, policy, trusts and domain attack paths | How do I enumerate and assess this AD environment? |
| Internal Network | Network discovery, topology, reachability, segmentation, tunnels, proxies and pivoting | How do I reach and map other network segments? |
| Tools | External security-tool name index and command/option references | I know the tool, or need to choose one for this task. |
| Payloads | Reserved; design later | Not yet defined |
| Decision Trees | Reserved; design later | Not yet defined |

The first five domains are penetration-testing knowledge references. Tools is a cross-domain tool reference. Payloads and Decision Trees remain deliberately unplanned.

## 3. Core information architecture

### Domain homepage

Each homepage should use the available content area for:
1. A concise domain title and one-line orientation.
2. A direct-name index suited to the domain.
3. Task/category navigation for users who do not know the exact term.
4. Relevant cross-links only.

Homepage priorities differ:
- Services & Ports: port/service index first, service families below.
- Web: vulnerability/technology name index first, testing domains below.
- Host: Linux/Windows entry points and common host-testing task index.
- AD: direct technical-name index and task discovery.
- Internal Network: network task index and common access techniques.
- Tools: tool-name index first; task-based tool discovery below.

Avoid promotional hero sections, oversized explanatory cards, description-heavy tables and repeated copies of the same index.

### Left sidebar

- It is a retrieval taxonomy, not a course sequence.
- Use names that users can predict from their lookup intent.
- Two or three levels are allowed when they represent real categories.
- A third level is for an independent topic/category, not article subsections or commands.
- Each topic has one canonical page; other locations link to it.

### Main article

The article contains practical technical material:
- commands from native operating-system interfaces;
- commands from external security tools;
- protocol/client operations;
- prerequisites and access conditions;
- enumeration, validation and exploitation methods;
- concise technical explanations, caveats and relationships.

Do not split a coherent task into separate articles just because commands execute on different platforms.

### Right TOC

- Generated from actual MDX headings.
- Headings name concrete operations or topics.
- Avoid vague headings such as “High-frequency commands”, “Common usage” or generic “Result interpretation”.
- The right TOC is the outline of the current article, not a duplicate of the left sidebar.

## 4. Canonical content ownership

Classify content by **the target being tested and the testing objective**, not by the operating system on which a command happens to execute.

| Example | Canonical domain | Boundary |
|---|---|---|
| SMB protocol, anonymous access, shares, SMB authentication | Services & Ports → SMB | Linux/Windows client commands stay in the SMB topic |
| LDAP protocol, bind behavior, generic service queries | Services & Ports → LDAP | AD object queries have their own AD home |
| AD users, groups, computers, OUs, SPNs and domain relationships | Active Directory | Includes LDAP/PowerShell queries from Windows or Linux |
| Kerberos service identification and generic protocol facts | Services & Ports → Kerberos | AD ticket attacks and delegation belong in AD |
| Kerberoasting, AS-REP Roasting, delegation, DCSync | Active Directory | Domain authentication/authorization behavior |
| Local Windows users, groups, processes, services, tokens | Host Security → Windows | Local machine scope |
| Local Linux users, groups, processes, services, Sudo/SUID | Host Security → Linux | Local machine scope |
| Local privilege escalation | Host Security | Not AD or generic network pivoting |
| Web routes, parameters, authentication, IDOR, injection, APIs | Web Security | Application behavior, not HTTP listener discovery |
| Host/subnet discovery, routes, reachability, segmentation | Internal Network | Does not duplicate service enumeration |
| Port forwarding, SOCKS, tunnels and pivot routes | Internal Network | Tool-specific syntax links to Tools |
| AD-specific remote execution and domain lateral movement | Active Directory | Network path mechanics link to Internal Network |
| Full Nmap/Burp/NetExec/Impacket command and option reference | Tools | Useful commands also appear in context in technical topics |

### Ambiguous cases

**Port scan vs service enumeration**
- Finding live hosts and mapping reachable ports is a network discovery task; it may appear in Internal Network.
- Once the task is identifying and testing SMB, LDAP, SSH, HTTP or another service, use Services & Ports.
- A scan command can be cross-linked from both contexts without duplicating the service procedure.

**AD Sites and Subnets vs network discovery**
- AD Sites and Services objects, subnet-to-site mappings and their domain significance belong in Active Directory.
- Discovering actual IP subnets, routes, gateways and reachable hosts belongs in Internal Network.
- Link the two when comparing configured AD topology with observed network topology.

**SOCKS service vs SOCKS proxying**
- Generic SOCKS protocol/service facts and a discovered SOCKS listener can be documented in Services & Ports.
- Creating, configuring and using a SOCKS proxy to reach internal networks belongs in Internal Network.
- Tool-specific SOCKS options belong in Tools.

**Local service vs network service**
- Enumerating a local process/service and its local permissions belongs in Host Security.
- Testing a network-exposed protocol endpoint belongs in Services & Ports.
- Link them when a local service exposes a network listener.

**Lateral movement vs pivoting**
- Credential/identity-based remote execution and AD attack paths belong in Active Directory or the relevant host/service topic.
- Establishing network paths, routes, tunnels and proxies to reach otherwise inaccessible segments belongs in Internal Network.

## 5. Execution context metadata

Execution platform is not a content taxonomy. A command can run on Linux and target Windows; PowerShell can query a remote Windows host; a tool may run on a pivot host.

Where it improves applicability or filtering, command blocks may record:
- execution platform: linux / windows / macos / other;
- execution location: attacker / target-local / pivot / admin-host;
- target platform: linux / windows / domain / network-device / web;
- target service or protocol: smb / ldap / winrm / http / etc.;
- access requirement: anonymous / authenticated / local-user / administrator / domain-user / elevated;
- operation: discovery / enumeration / validation / exploitation / access;
- network direction: forward / reverse / not-applicable, where relevant.

These are optional command-level fields. Do not display a metadata form for every command or force every article into Local/Remote sections. Use labels only when they help the reader choose the correct command.

## 6. Tools domain relationship

Tools is the canonical reference for external tools. Technical domains remain responsible for explaining how tools are used in their testing context.

Example:
- SMB article shows a NetExec command and links NetExec to Tools.
- AD user enumeration shows PowerShell/RSAT, ldapsearch, NetExec or Impacket commands where relevant and links external tools.
- Internal Network pivoting page shows SSH/Chisel/Ligolo-ng setup commands and links their full tool references.
- Tools/NetExec provides the broader command syntax, protocol modules and high-value options.

Native OS commands are not forced into Tools. They remain in the relevant technical article.

## 7. Methodology and ATT&CK

Methodology is a cross-domain navigation facet, not the only sidebar structure:
- articles can relate to multiple testing phases;
- real assessments loop between discovery, enumeration, validation, exploitation and follow-on access;
- phase indexes may link to canonical pages without duplicating them.

MITRE ATT&CK Tactic/Technique IDs may be attached when a defensible mapping exists. ATT&CK is an optional relationship and coverage layer; it does not dictate SECINDEX's page boundaries or replace task-based navigation.

## 8. Fumadocs implementation

- Use the official Fumadocs MDX integration and Page Tree as the source of left navigation.
- Generate right TOC from MDX headings.
- Build domain homepages inside Fumadocs' layout and design conventions.
- Use frontmatter/content metadata for aliases, ports, protocols, platforms, phases, tools and related topics.
- Use a reusable MDX command component or structured command data only after representative examples demonstrate a real benefit.
- Generate indexes and cross-links from metadata where practical.
- Do not build a parallel navigation engine.
- No database is planned.
- Desktop-first prototype; defer mobile redesign until desktop IA is accepted.

Official references:
- https://www.fumadocs.dev/docs/mdx/next
- https://www.fumadocs.dev/docs/ui/layouts/page
- https://www.fumadocs.dev/docs/ui/layouts/docs

## 9. UX validation questions

Before approving the information architecture, test these lookups:
1. I found TCP/445; where is SMB enumeration?
2. I need AD users from Linux; where does that topic live?
3. I have a Windows shell; where are local user/token/service checks?
4. I need a Kerberoasting command; where is the AD topic and where is the tool reference?
5. I need to enumerate a local Windows service and its permissions.
6. I need to scan a reachable subnet through a pivot.
7. I need to set up a SOCKS proxy or local port forward.
8. I need the complete NetExec or Nmap option reference.
9. I found a web login; where are authentication and session tests?
10. I know a tool name but not its task category.

A lookup passes when the canonical destination is predictable without knowing the internal taxonomy.

## 10. Current review status

The five technical domains now have working taxonomy drafts. Tools has a revised tool-first homepage and task discovery model. Remaining work:
- approve cross-domain boundaries and remove contradictions in older planning notes;
- validate representative lookup paths;
- finalize command metadata only after testing real examples;
- then build the Fumadocs desktop prototype.
