# SECINDEX Information Architecture

Status: working baseline; review before implementation.

## 1. Product model

SECINDEX is a task-oriented quick-reference system, not a textbook or a collection of tool manuals.

Two lookup modes must coexist:

- Experienced users know a port, service, vulnerability, technique, binary or tool name and want to open it immediately.
- Learners do not know the exact term and browse by testing phase, platform, protocol family or task.

Every domain homepage should use its available space effectively:

1. Compact title and one-line orientation.
2. Dense direct-name index appropriate to the domain.
3. Task/methodology/category navigation for guided discovery.
4. Only useful cross-links.

Avoid promotional hero sections, oversized cards, verbose descriptions and duplicated indexes.

## 2. Top-level navigation

| Domain | Scope |
|---|---|
| Services & Ports | Network-facing protocols, services, middleware, databases and service-specific testing |
| Web Security | Web applications, APIs, browser/client-side and application-layer vulnerabilities |
| Host Security | Local Linux and Windows enumeration, security boundaries and privilege escalation |
| Active Directory | AD DS objects, domain authentication, permissions, policy, certificate services and domain attack paths |
| Internal Network | Network discovery, routing, reachability, segmentation, tunneling, proxying and lateral network access |
| Tools | Tool-name index plus task/methodology-based discovery |
| Payloads | Reserved; taxonomy not yet designed |
| Decision Trees | Reserved; decision model and taxonomy not yet designed |

### Why Host Security, Active Directory and Internal Network are separate

- Host Security concerns local operating-system state and local privilege boundaries.
- Active Directory concerns directory objects, domain identity, authentication, authorization relationships and domain-level paths.
- Internal Network concerns topology, reachability, routing, segmentation, tunnels, proxies and access between network zones.

They should cross-link where appropriate, not be collapsed into a vague Systems & Internal Network bucket.

## 3. Navigation responsibilities

| Region | Responsibility |
|---|---|
| Top navigation | Switch domain |
| Left sidebar | Browse taxonomy: categories, subcategories and standalone topics |
| Main content | Quick-reference commands, parameters, compact tables and testing paths |
| Right TOC | Jump within the current article |

### Left sidebar

A third level represents a real taxonomy level, not article subsections.

Example:

- Host Security
  - Linux
    - Information Gathering
      - System Information
      - Network Information
      - Users and Groups
      - Processes and Services

Opening System Information leads to one article. Commands such as uname, hostname and /etc/os-release belong in that article, not as sidebar children.

Use two levels when sufficient. Do not force every branch to depth three.

### Right TOC

- Generated from actual MDX headings.
- Use specific operation names, e.g. Scan all TCP ports, Identify service versions, Enumerate NFS exports.
- Avoid vague headings such as High-frequency commands, Common usage or generic Result interpretation.
- Do not reproduce the left taxonomy.
- Do not force one outline across every tool or service.

## 4. Services & Ports

### Homepage

Primary entry: compact port/service index, sorted by port where a default port is meaningful. Support TCP/UDP distinctions and search by port, service, protocol and aliases.

Secondary entry: browse by service family.

A port is a clue, not proof of the service running there. Model multiple ports/protocols per service and allow non-standard ports.

### Left taxonomy

- File Transfer & File Sharing: FTP, TFTP, SMB/CIFS, NFS, Rsync, WebDAV
- Remote Access & Remote Management: SSH, Telnet, RDP, VNC, WinRM, legacy r-services
- Name Resolution & Network Infrastructure: DNS, NetBIOS, LLMNR/NBT-NS, mDNS, SNMP, NTP, DHCP
- Directory Services & Authentication: LDAP/LDAPS, Kerberos, MSRPC/RPC, RADIUS, TACACS+
- Web Servers & Middleware: HTTP/HTTPS, IIS, Apache/Nginx, Tomcat/AJP, Jenkins, management interfaces
- Databases & Messaging: MSSQL, MySQL/MariaDB, PostgreSQL, Oracle, MongoDB, Redis, Memcached, Elasticsearch, RabbitMQ
- Mail: SMTP, POP3, IMAP
- Development, Monitoring & Infrastructure: Git services, Docker API, Kubernetes API, JMX/RMI, Prometheus, Grafana, Zabbix, Consul/etcd

This is a starting taxonomy. Do not create empty pages just to fill the tree.

### Service article outline

No universal mandatory template. Select relevant sections based on service behavior:

- Port and protocol facts
- Service identification and fingerprinting
- Unauthenticated/anonymous access, if applicable
- Resource/object enumeration, if applicable
- Authenticated enumeration and credential checks, if applicable
- Configuration weaknesses and known vulnerability paths, if applicable
- Exploitation or post-access paths, where relevant
- Related tools and adjacent topics

A service page is a concise testing reference, not a protocol textbook.

## 5. Web Security

### Homepage

Show a direct index of vulnerability and technology names first. Below it, provide testing-domain navigation for users who do not know the exact term.

Keep vulnerability topics, test actions and tools as distinct content types linked by metadata.

### Left taxonomy

- Web Reconnaissance & Attack Surface: HTTP entry checks, technology fingerprinting, directory/file discovery, subdomains/VHosts, parameter discovery, API endpoint discovery, source/configuration leaks
- Authentication: username discovery, password policy, authentication bypass, MFA, password reset, OAuth/SSO, JWT
- Authorization & Access Control: IDOR/BOLA, horizontal and vertical privilege violations, authorization boundary checks
- Injection: SQLi, NoSQL injection, OS command injection, SSTI, LDAP injection, XXE, XPath injection
- Server-side Requests & File Handling: SSRF, file upload, file read, path traversal, LFI/RFI, file inclusion and parser behavior
- Client-side Security: XSS, CSRF, CORS, CSP, clickjacking, DOM-based vulnerabilities, WebSockets
- Business Logic & State: race conditions, workflow bypass, price/quantity manipulation, duplicate actions, business authorization
- APIs & Modern Web: REST, GraphQL, WebSocket, API authentication and authorization
- Configuration & Deployment: security headers, TLS, default configuration, debug interfaces, error disclosure

Use PortSwigger Web Security Academy and OWASP WSTG as complementary references. Adapt for quick lookup rather than copying either hierarchy.

### Content boundaries

- Network-level HTTP service identification belongs in Services & Ports; application vulnerability testing belongs here.
- A vulnerability topic (SQL injection), test action (parameter discovery) and tool (sqlmap) are separate entities.
- Keep one canonical article and connect entities through links and metadata.

## 6. Host Security

Homepage divides Linux and Windows clearly. Within each platform, organize by penetration-testing work rather than a flat list of OS concepts.

### Linux

- Information Gathering: system information, network information, users/groups, processes/services, installed software/runtime
- Permissions & Access Control: file/directory permissions, sudo, SUID/SGID, capabilities, ACLs
- Configuration & Sensitive Data: configuration files, credentials/keys, shell history/environment, writable paths/files
- Vulnerability Discovery & Privilege Escalation: scheduled tasks/service configuration, SUID/capability abuse, kernel/software vulnerabilities, misconfigurations
- Credentials & Further Access: credential discovery, SSH keys, credential reuse, remote access

### Windows

- Information Gathering: system/patch information, network information, users/groups, processes/services, installed software
- Permissions & Security Boundaries: SID/group membership, access tokens, integrity levels, privileges, object/file ACLs
- Configuration & Sensitive Data: service configuration, registry, scheduled tasks, credential stores, unattended configuration/autologon
- Vulnerability Discovery & Privilege Escalation: insecure service permissions, scheduled-task permissions, UAC/security boundaries, kernel/software vulnerabilities
- Credentials & Further Access: local credentials, credential reuse, remote management and execution

Do not place domain-level AD escalation under Windows local privilege escalation.

## 7. Active Directory

AD is a standalone domain, not a subfolder of Windows host security.

### Left taxonomy

- Domain Discovery & Fundamentals: domain/forest/DC discovery, DNS and domain service location, domain/forest structure, trust relationships
- Directory Object Enumeration: users, groups, computer accounts, OUs/containers, LDAP queries
- Authentication Protocols: Kerberos, NTLM, LDAP authentication, Netlogon/secure channel
- Credentials & Tickets: AS-REP roasting, Kerberoasting, ticket operations, keys and hashes
- Permissions & Delegation: ACL, DACL/SACL, ownership, delegation, RBCD
- Group Policy & Certificate Services: GPO, SYSVOL, AD CS, certificate templates and permissions
- Domain Access & Lateral Movement: remote management, credential reuse, remote execution, path analysis

Generic LDAP/Kerberos service identification stays in Services & Ports. AD-specific enumeration and attack scenarios live here and link to protocol references.

## 8. Internal Network

Focus on network reachability and movement between network zones, not duplicated AD directory content.

### Left taxonomy

- Network Discovery: subnets/hosts, interfaces, routes, ARP/neighbour discovery
- Network Boundaries & Access Control: firewalls, ACLs, segmentation, egress
- Service Reachability & Access Paths: reachability, port forwarding, proxy access
- Tunnels & Proxies: SOCKS, SSH tunnels, Chisel, Ligolo-ng, Proxychains
- Lateral Network Access: credential reuse, remote management protocols, multi-subnet access, jump hosts and multi-hop paths
- Traffic Analysis: packet capture, protocol identification, filters, connection troubleshooting

AD-specific lateral movement remains canonically documented in Active Directory; Internal Network covers network path and access mechanics.

## 9. Tools

### Homepage: two zones

**A. Tool-name index for experienced users**

- Dense multi-column name index.
- Names and useful aliases only.
- No description column, purpose tags, category badges or tool-introduction cards.
- Click a name to open its canonical quick-reference page.
- Search by name and aliases.

**B. Browse by penetration-testing task for learners**

- Information gathering and asset discovery
- Port scanning and service identification
- Service and application enumeration
- Vulnerability discovery and validation
- Exploitation and initial access
- Host enumeration and permission checks
- Privilege escalation and credential discovery
- Lateral movement and internal network access
- Traffic analysis and verification

Show tool-name links in each task group. A tool can associate with multiple phases but has one canonical article.

### Tool article rules

Tool pages are quick references, not product manuals:

- Put directly useful commands near the top.
- Include only high-value parameters.
- Explain command composition only when it helps users chain operations.
- Include a small number of important workflows when the tool is commonly used in sequence.
- Do not force generic output-interpretation sections onto every tool.
- Use tool-specific sections (e.g. Nmap NSE, Burp Repeater/Intruder, NetExec protocol modules).
- Right TOC labels name the operation, e.g. Scan all TCP ports, not High-frequency commands.

## 10. Methodology as a cross-domain index

Shared methodology index:

1. Information Gathering & Asset Discovery
2. Port Scanning & Service Identification
3. Service & Application Enumeration
4. Vulnerability Discovery & Validation
5. Exploitation & Initial Access
6. Host Enumeration & Permission Checks
7. Privilege Escalation & Credential Discovery
8. Lateral Movement & Internal Network Expansion
9. Verification & Reporting

These are navigation facets, not a rigid one-way sequence. Articles and tools may belong to multiple phases; real tests loop between phases.

## 11. Reserved domains

Payloads and Decision Trees remain intentionally unspecified. Do not create detailed taxonomies until their primary user tasks, content units and interaction model are agreed.

## 12. Fumadocs implementation constraints

- Use Fumadocs MDX and its content source/Page Tree.
- Use nested Page Tree for left navigation; do not invent a parallel hard-coded sidebar taxonomy.
- Generate right TOC from MDX headings.
- Build domain landing pages as custom MDX/React pages inside Fumadocs layout and design system.
- Use frontmatter/collections for aliases, ports, protocols, platforms, phases, tools and related topics.
- Keep one canonical article per topic; generate indexes and cross-links from metadata where practical.
- Preserve Fumadocs typography, DocsPage/DocsBody, code blocks, tables, spacing and TOC conventions.
- Desktop-first for the initial prototype. Mobile adaptation is out of scope until desktop IA is accepted.
- No database planned.

Official references:
- https://www.fumadocs.dev/docs/mdx/next
- https://www.fumadocs.dev/docs/ui/layouts/page
- https://www.fumadocs.dev/docs/ui/layouts/docs
