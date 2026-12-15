# Host Security Taxonomy

Status: **draft v6 — five-category retrieval model**. SECINDEX is a penetration-testing quick-reference knowledge base inspired by the breadth and practical depth of HackTricks, with a more deliberate retrieval structure. This is not an operating-system textbook or a command manual.

## 1. Scope

Host Security covers Linux and Windows host testing after local access (shell, command execution or desktop session) is available.

- Active Directory owns domain objects, domain authentication, delegation, GPO, AD CS and domain-level attack paths.
- Internal Network owns subnet discovery, routing, pivoting, tunnels, proxies and multi-hop access.
- Services & Ports owns network-facing protocol/service testing.
- Host Security owns host enumeration, permissions/security configuration, sensitive information and credentials, local privilege escalation and further access.

## 2. Homepage and primary navigation

Host network information here means the current host's own interfaces, addresses, routes, DNS settings and listening sockets. Broader subnet discovery, topology mapping, reachability and segmentation assessment belong in Internal Network.

Use the same five retrieval categories for Linux and Windows. The five categories describe common tasks a tester needs to look up; they are not lessons and do not prescribe a mandatory order.

1. **Host Enumeration**
   - System information, network configuration, users, processes, services, software and scheduled tasks.
2. **Permissions & Security Configuration**
   - Users and groups, effective permissions, Token, Sudo, ACL, SUID, capabilities, service permissions and scheduled-task permissions.
3. **Sensitive Information & Credentials**
   - Configuration files, history, SSH keys, passwords, hashes, DPAPI and application credentials.
4. **Local Privilege Escalation**
   - Misconfigurations, special permission abuse, service/task escalation, kernel and software vulnerabilities.
5. **Further Access**
   - Credential reuse, remote management, access to other hosts, and links into Active Directory and Internal Network.

Homepage should provide Linux and Windows entry points, then a dense index of recognizable topics. Avoid generic OS textbook sections and lengthy introductions.

## 3. Linux navigation

### A. Host Enumeration
- System and distribution information
- Kernel and architecture
- Hostname and environment
- Network interfaces, routes and neighbors
- Listening ports, sockets and local connections
- Users and groups (basic enumeration)
- Processes and running services
- Installed software and versions
- Cron, systemd timers and scheduled execution
- Local application and database services

### B. Permissions & Security Configuration
- UID / EUID / GID / EGID
- User and group permissions
- Sudo rules
- File and directory permissions
- SUID / SGID
- Linux capabilities
- ACLs and ownership
- Writable service binaries and configuration
- Cron/systemd task permissions
- SELinux / AppArmor and execution restrictions
- Restricted shells and local security boundaries

### C. Sensitive Information & Credentials
- Interesting files and directories
- Configuration files and backups
- Environment variables and shell startup files
- Shell history
- SSH keys, ssh-agent and forwarding artifacts
- Passwords, hashes and tokens
- Database and application credentials
- Logs and other sensitive local artifacts

### D. Local Privilege Escalation
- Sudo-based paths
- SUID / SGID-based paths
- Capabilities-based paths
- Writable service and scheduled-task paths
- Filesystem and application misconfigurations
- Kernel and vulnerable package paths
- Local IPC and service-specific escalation paths
- Restricted environment escape where in scope

Keep discovery conditions, validation commands and the relevant exploitation path together when they form one useful lookup. Do not split a single technique into artificial “check” and “exploit” pages.

Do not create a binary-by-binary GTFOBins clone. Link to GTFOBins for focused binary/function lookup when useful.

### E. Further Access
- Post-escalation identity and permission confirmation
- Credential reuse checks
- SSH access and key reuse
- Application/database access
- Remote service access
- Connections to Active Directory
- Connections to Internal Network and pivoting

## 4. Windows navigation

### A. Host Enumeration
- Windows edition, version, build and patch information
- Architecture and hostname
- Domain membership context (domain enumeration links to Active Directory)
- Network interfaces, routes, DNS and connections
- Users and groups (basic local enumeration)
- Processes and running services
- Installed software
- Scheduled Tasks and startup locations
- Local shares, named pipes and local interfaces

### B. Permissions & Security Configuration
- User, SID and group membership
- Access tokens
- Integrity Levels
- Enabled/disabled privileges
- File and directory ACLs
- Registry permissions
- Service permissions and service accounts
- Scheduled Task permissions and execution context
- UAC
- AppLocker / WDAC and other execution restrictions
- Protected processes and credential-protection controls

### C. Sensitive Information & Credentials
- Interesting files and directories
- Service and application configuration
- Registry-stored configuration and secrets
- Unattended installation files
- PowerShell history and command artifacts
- Credential Manager
- DPAPI-protected material
- Cached credentials and authentication artifacts
- Application, database and service credentials
- Logs and sensitive local data

### D. Local Privilege Escalation
- Weak service permissions and service configuration
- Writable service binaries and paths
- Scheduled Task weaknesses
- Token and impersonation privilege paths
- File and registry permission abuse
- DLL search-order and COM configuration paths
- Kernel, driver and vulnerable software
- Other validated local misconfiguration paths

Keep discovery, validation and exploitation material together when it answers one practical lookup task. Do not create a parallel LOLBAS catalog.

### E. Further Access
- Post-escalation identity, token and Integrity Level confirmation
- Local credential reuse checks
- Remote management access
- Access to other authorized hosts
- Domain credential and AD attack paths (link to Active Directory)
- Network pivoting and multi-subnet access (link to Internal Network)

## 5. Methodology and retrieval

The five categories are retrieval entry points, not a linear workflow. Host testing is iterative: enumeration may reveal a permission issue; configuration review may expose credentials; a finding may lead directly to a local privilege-escalation technique; post-escalation access may lead to AD or Internal Network.

Explain these relationships in relevant topic pages and concise overview/checklist content. Do not force users to read a methodology chapter before reaching a command or technique.

## 6. Commands and tools inside host articles

Host articles may include both operating-system-native commands and external security-tool commands. Show each command where it is useful in the host-testing topic.

When an external tool command appears:
- display the actual command in the relevant host article;
- link the tool name to its canonical Tools page;
- explain only the options/context needed for that task;
- keep the broader option reference in the Tools domain.

Do not create a separate “native commands only” layer or hide external-tool commands in the Tools section.

## 7. Cross-domain boundaries

- Generic SMB/SSH/LDAP service testing: Services & Ports.
- Local host inspection and local privilege escalation: Host Security.
- Domain users/groups, Kerberos attacks, AD ACLs, delegation and AD CS: Active Directory.
- Routes, tunnels, SOCKS, pivoting and multi-hop network access: Internal Network.
- Tool syntax and broad option reference: Tools; relevant commands are also shown in context in topic pages.

A topic may link across domains but has one canonical content location.

## 8. Source use

Use broad, substantive references for technical depth, not as navigation templates:
- HackTricks Linux and Windows: practical host enumeration, permissions, configuration and escalation material.
- The Hacker Recipes: supplement Windows/AD procedures where relevant.
- Windows Local Privilege Escalation Cookbook: Windows local checks and validation paths.
- Linux man-pages and Microsoft Learn: verify platform behavior and built-in command semantics.
- PEASS-ng: discover automated checks and coverage gaps, not as a taxonomy to reproduce.

Do not duplicate GTFOBins or LOLBAS. Link to them when their specialist lookup is better than recreating it.

## 9. Status

v6 adopts the five-category host navigation proposed in discussion. It replaces the previous seven-stage and eight-subject drafts. The categories are retrieval entry points; methodology is explained in relevant content rather than imposed as a course sequence.
