# Tools Taxonomy

Status: draft for review.

## Homepage: two audiences

### A. Tool-name index — experienced users

- Dense multi-column index.
- Names and useful aliases only.
- No descriptions, purpose tags, category labels or explanatory table columns.
- Click a tool name to open its canonical reference.
- Search by name and aliases.

### B. Browse by testing task — learners

Organize the secondary navigation around the shared penetration-testing workflow:

1. Information Gathering & Asset Discovery
2. Port Scanning & Service Identification
3. Service & Application Enumeration
4. Vulnerability Discovery & Validation
5. Exploitation & Initial Access
6. Host Enumeration & Permission Checks
7. Privilege Escalation & Credential Discovery
8. Lateral Movement & Internal Network Expansion
9. Traffic Analysis & Verification

Each phase shows tool-name links only. A tool may be associated with multiple phases but has one canonical page.

## Candidate tool inventory

This is a starter inventory for review, not a complete list.

- Information gathering: Amass, Subfinder, theHarvester, BBOT
- Port scanning: Nmap, Masscan, RustScan, Naabu
- Web discovery: httpx, ffuf, Gobuster, Feroxbuster, Arjun
- Web testing: Burp Suite, Caido, sqlmap, Nuclei
- Service enumeration and protocols: NetExec, Impacket, smbclient
- AD analysis and operations: BloodHound, Certipy, Rubeus
- Password/hash analysis: Hashcat, John the Ripper
- Host enumeration: LinPEAS, WinPEAS, Seatbelt
- Tunneling and proxying: Ligolo-ng, Chisel, Proxychains
- Traffic analysis: Wireshark, tcpdump, tshark

## Multi-purpose tool rule

Tools are not forced into one exclusive category. Nmap may appear in discovery, scanning and service identification. Impacket may appear in service enumeration, authentication and remote execution. NetExec may appear in SMB/LDAP enumeration and credential validation.

Use metadata associations to populate phase indexes. Do not duplicate tool pages.

## Tool article rules

- Common task commands first.
- Only high-value parameters.
- Include tool-specific features (NSE, protocol modules, Repeater/Intruder) where relevant.
- Explain chaining when it materially helps a common workflow.
- Do not write generic tool manuals or force generic output interpretation sections.

Review questions:
- Is the candidate list relevant to the project's actual scope?
- Are phase associations accurate rather than merely plausible?
- Are tool names/aliases normalized?
- Are discontinued or renamed tools identified?
