# Tools Taxonomy

Status: **reviewed draft v2 — tool-first index with task discovery**.

## 1. Purpose and boundary

Tools is the canonical quick-reference directory for external security tools and their commands/options. It is not the place where all commands used in testing live.

- External tool commands appear in the relevant service/Web/host/AD/internal-network article when they are useful to that task.
- The tool name links to one canonical Tools article for broader command and option lookup.
- Native operating-system commands (Linux utilities, CMD, PowerShell, RSAT and built-in Windows utilities) remain in the relevant technical topic. They do not need to be duplicated as tool entries unless they are substantial standalone utilities with independent lookup value.
- A tool may be linked from multiple topics and task indexes, but has one canonical article.

## 2. Homepage

### A. Direct tool-name index — primary

The first and most prominent area is a compact searchable name index for experienced users.

- Display tool names and useful aliases only.
- No purpose descriptions, category badges, ratings or explanatory table columns.
- Dense multi-column layout similar to a straightforward software index.
- Search by canonical name and aliases.
- Clicking a name opens its canonical tool reference.
- Alphabetical grouping may be used within the index for predictable scanning, but do not make alphabetic ordering the only navigation.

### B. Browse by testing task — secondary

Below the name index, provide concise task-oriented entry points for users who know what they need to do but not which tool to use.

1. Reconnaissance & Asset Discovery
2. Port Scanning & Service Identification
3. Web Discovery & Content Enumeration
4. Service & Protocol Enumeration
5. Web Testing & Vulnerability Validation
6. Active Directory Enumeration & Analysis
7. Host Enumeration & Privilege Assessment
8. Password & Hash Analysis
9. Exploitation & Remote Execution
10. Tunneling, Proxying & Pivoting
11. Traffic Capture & Analysis
12. File Transfer & Data Processing

Each group contains tool-name links only. Avoid explanatory tables and tool-introduction cards. A tool may appear in multiple task groups without duplicating its article.

The task groups are a discovery aid, not a mandatory penetration-testing sequence.

## 3. Left navigation

Organize the Tools sidebar by tool function/task rather than tool name initials. Keep names directly accessible from the homepage index.

### A. Reconnaissance & Asset Discovery
- Amass
- Subfinder
- theHarvester
- BBOT
- dnsx
- httpx (also Web Discovery)

### B. Port Scanning & Service Identification
- Nmap
- Masscan
- RustScan
- Naabu

### C. Web Discovery & Content Enumeration
- ffuf
- Gobuster
- Feroxbuster
- dirsearch
- Arjun
- Katana
- httpx

### D. Web Testing & Vulnerability Validation
- Burp Suite
- Caido
- sqlmap
- Nuclei
- OWASP ZAP

### E. Service & Protocol Enumeration
- NetExec
- Impacket
- smbclient
- enum4linux-ng
- ldapsearch
- snmpwalk
- kerbrute (also AD)

### F. Active Directory Enumeration & Analysis
- BloodHound
- SharpHound
- Certipy
- Rubeus
- PowerView (where maintained and version context is clear)
- PlumHound (if in scope)

### G. Host Enumeration & Privilege Assessment
- LinPEAS
- WinPEAS
- Seatbelt
- PrivescCheck
- Linux Exploit Suggester (with caveats; not proof of exploitability)
- AccessChk

### H. Password & Hash Analysis
- Hashcat
- John the Ripper
- hashid
- name-that-hash
- CeWL
- Mentalist (if in scope)

### I. Exploitation & Remote Execution
- Metasploit Framework
- NetExec (cross-link)
- Impacket (cross-link)
- Sliver (only if scope expands to broader red-team tooling; otherwise omit)
- Searchsploit / Exploit-DB client

### J. Tunneling, Proxying & Pivoting
- Ligolo-ng
- Chisel
- Proxychains-ng
- SSH (native client reference may be linked rather than duplicated as an external tool)
- socat
- rpivot (maintenance status to verify)

### K. Traffic Capture & Analysis
- Wireshark
- tcpdump
- tshark
- termshark
- mitmproxy (also Web testing)

### L. File Transfer & Data Processing
- curl
- wget
- Netcat / Ncat
- Python HTTP server (native/runtime command reference; link from relevant tasks rather than force a tool page)
- rlwrap
- 7-Zip / unzip (only if there is useful security-testing command content)

This is a candidate taxonomy, not an approved exhaustive inventory. Remove tools that do not fit SECINDEX's actual use cases or have no meaningful quick-reference content. Verify maintenance status, canonical name, aliases and supported platforms before authoring.

## 4. Multi-purpose tool rule

Tools are not forced into one exclusive task group. Examples:
- Nmap: host discovery, port scanning, service/version identification, NSE.
- NetExec: SMB/LDAP/WinRM enumeration, credential validation and remote operations.
- Impacket: protocol operations, AD workflows and remote execution.
- Burp Suite: Web proxying, request editing, repeater, intruder and extensions.
- Wireshark/tcpdump: capture, filtering and traffic validation.

Task indexes are metadata-driven links to one canonical tool article.

## 5. Tool article structure

Tool pages are concise operational references, not full manuals. Select relevant sections:

- Installation / invocation only when needed
- Common task commands
- High-value options and parameters
- Important modules/features (e.g. Nmap NSE, Burp Repeater, NetExec protocols)
- Common chained workflows when genuinely useful
- Output fields only when they change the next testing decision
- Version caveats and official documentation links
- Related service, vulnerability, host, AD or internal-network topics

Do not include:
- long product history;
- copied full help output;
- exhaustive low-value option lists;
- generic “what is this tool” essays;
- forced result-interpretation sections;
- duplicated vulnerability/service procedures that belong in technical domains.

## 6. Tool links inside technical content

When a technical article uses an external tool:
- show the actual useful command in the current article;
- link the tool name to the canonical Tools article;
- keep task-specific explanation in the current article;
- keep broad syntax/option reference in Tools.

Do not require the reader to leave the current article just to obtain the command.

## 7. Review checklist

- [ ] Is the name index the first and most prominent homepage element?
- [ ] Are names shown without descriptions or purpose columns?
- [ ] Does the secondary browse area help a less experienced user choose tools by task?
- [ ] Are categories functional/task-oriented rather than alphabetic only?
- [ ] Can multi-purpose tools appear in multiple task groups without duplicate pages?
- [ ] Are native OS commands kept in technical topics rather than forced into Tools?
- [ ] Are external tool commands still visible in the technical topics where used?
- [ ] Are tool versions, aliases, maintenance status and official documentation checked?
- [ ] Are tool pages quick references rather than full manuals?
