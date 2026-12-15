# Host Security Taxonomy

Status: **draft v4 — retrieval-first**. This version corrects the previous mistake: SECINDEX is a knowledge-retrieval reference, not a staged training course. The sidebar should help users recognize the thing they need to inspect or the operation they want to perform. Methodology explains how topics fit together in a concise overview/checklist; it should not force the sidebar into a linear curriculum.

## 1. Scope

Host Security covers local Linux and Windows host assessment after access is available or an authorized local assessment is underway.

- Active Directory owns domain objects, domain authentication, delegation, GPO, AD CS and domain-level privilege paths.
- Internal Network owns subnet discovery, routing, pivoting, tunnels, proxies and multi-hop access.
- Services & Ports owns network-service protocol references.
- Host Security owns local host information, local identities and permissions, processes/services, files/configuration, credentials and local privilege escalation.

## 2. Homepage and navigation philosophy

The homepage should answer: **“I have a shell or local access. What can I quickly look up?”**

Recommended layout:
1. Linux and Windows entry points.
2. Dense index of common lookup topics (system info, network config, current identity, groups/privileges, processes, services, scheduled tasks, writable files, credentials, local privilege escalation).
3. A compact host-assessment checklist explaining how these checks relate and that the process is iterative.
4. Links to related Tools, Services, Active Directory and Internal Network pages.

Do not turn the homepage or sidebar into a sequence of lessons. Do not use abstract phase labels as the only navigation.

### Sidebar principles

- Organize by recognizable host object, check or lookup task.
- Use concise, concrete names that tell the user what is inside.
- Use a third level only when a category genuinely contains several distinct topics.
- Do not make every command or every sub-step a page.
- The sidebar is a retrieval taxonomy, not a mandatory execution order.

### Methodology belongs in the content

A concise overview/checklist can explain a useful host-assessment loop:

- establish OS, host and network context;
- identify the current user and effective privileges;
- inspect processes, services, scheduled execution and local interfaces;
- inspect files, permissions, configurations and secrets;
- validate suspicious conditions before treating them as vulnerabilities;
- test a plausible local privilege-escalation path;
- after escalation, confirm the new context and reassess accessible credentials and authorized next steps.

These checks are iterative, not linear. This overview should link to relevant reference pages; it should not replace subject-based navigation.

## 3. Left navigation — Linux

### A. System & Host Information
- Distribution and release
- Kernel and architecture
- Hostname and environment
- Installed software and versions
- Shell and runtime environment

### B. Network Configuration & Local Services
- Interfaces and addresses
- Routes and neighbors
- Listening ports and sockets
- Local network connections
- Local application/database services

### C. Users, Groups & Permissions
- Current user and groups
- UID / EUID / GID / EGID
- Login sessions
- Sudo permissions
- File and directory permissions
- ACLs
- SUID / SGID
- Linux capabilities

### D. Processes, Services & Scheduled Tasks
- Process enumeration
- Process owners and command lines
- systemd services and units
- Cron and systemd timers
- Local sockets and D-Bus
- Service executable/configuration paths

### E. Files, Configuration & Sensitive Data
- Interesting files and directories
- Writable paths and files
- Mounts and filesystem behavior
- Service and application configuration
- Environment and shell startup files
- Shell history
- SSH keys and agent context
- Database/application secrets

### F. Security Controls & Restrictions
- SELinux
- AppArmor
- Read-only and no-exec mounts
- Restricted shells and execution constraints
- Namespaces and local container boundaries
- Seccomp and related restrictions

### G. Linux Local Privilege Escalation
- Sudo-based escalation
- SUID / SGID-based escalation
- Capabilities-based escalation
- Service and scheduled-task misconfiguration
- Filesystem and application misconfiguration
- Kernel and package vulnerabilities
- Restricted environment escape (where in scope)

Do not create a page for every binary or exploit name. Link specialist indexes such as GTFOBins where they provide the better focused lookup.

### H. Credentials & Further Access
- Credential and key discovery
- SSH keys and agent forwarding
- Application/database credentials
- Credential reuse checks
- Authorized remote access opportunities

## 4. Left navigation — Windows

### A. System & Host Information
- Windows edition, version and build
- Architecture and patch information
- Hostname and domain membership context
- Installed software
- Environment and PowerShell context

### B. Network Configuration & Local Services
- Network interfaces, routes and DNS
- Listening ports and connections
- Local services and shares
- Local network configuration

### C. Users, Groups, Tokens & Permissions
- Current user, SID and groups
- Logon sessions
- Access tokens
- Integrity levels
- Enabled/disabled privileges
- Token groups and restrictions
- File and directory ACLs
- Registry and service permissions

Domain object relationships and domain-level authorization belong in Active Directory.

### D. Processes, Services & Scheduled Tasks
- Process enumeration and owners
- Process token context
- Windows service enumeration
- Service accounts and configuration
- Scheduled Tasks
- Startup locations
- Named pipes and local IPC
- WMI and local management interfaces

### E. Files, Registry & Sensitive Data
- Interesting files and directories
- Writable paths and files
- Service and application configuration
- Registry configuration and permissions
- Unattended installation artifacts
- Logs and application data
- Credential Manager and stored secrets
- DPAPI-protected material

### F. Security Controls & Restrictions
- User Account Control (UAC)
- PowerShell execution constraints
- AppLocker / WDAC
- Windows Defender and security-product context
- Protected processes and credential protections
- Local security policy

### G. Windows Local Privilege Escalation
- Weak service permissions
- Writable service binaries/configuration
- Scheduled Task permission weaknesses
- Token and impersonation privilege paths
- File and registry permission weaknesses
- DLL search-order and COM configuration paths
- Kernel, driver and software vulnerabilities

Do not create a parallel LOLBAS catalog. Keep specific exploit examples within relevant topics or link to the specialist source when it is the best reference.

### H. Credentials & Further Access
- Local credential material
- Credential Manager
- DPAPI
- Authentication artifacts
- Credential reuse checks
- Authorized remote management opportunities

Domain-level Kerberos, NTLM relay scenarios, AD ACL paths, delegation and domain privilege escalation belong in Active Directory. Network pivoting belongs in Internal Network.

## 5. Cross-platform homepage index

A compact cross-platform index may provide direct lookup links:

- Identify operating system and build
- Inspect network configuration
- Identify current user and groups
- Check effective privileges
- Inspect processes
- Inspect services
- Check scheduled tasks
- Find writable files and configuration
- Locate credential material
- Check local privilege-escalation conditions

Each entry links to Linux and Windows versions. Do not create a third duplicate article.

## 6. Methodology mapping (metadata, not sidebar order)

The same topic may be relevant to more than one assessment phase. Use methodology tags for aggregation rather than forcing the sidebar into a linear sequence.

Suggested tags:
- host-context
- identity-and-permissions
- local-enumeration
- configuration-review
- credential-discovery
- weakness-validation
- local-privilege-escalation
- post-escalation

For example, service permissions can be relevant to local enumeration and weakness validation. Sudo can be relevant to identity/privilege assessment and local privilege escalation. Methodology is a cross-reference dimension, not the sole sidebar hierarchy.

## 7. Source use

Use broad references for content depth, not as navigation templates:

- HackTricks Linux and Windows: discover host enumeration, permission, service, configuration and escalation topics.
- The Hacker Recipes: supplement Windows/AD procedures where relevant.
- Windows Local Privilege Escalation Cookbook: discover Windows local checks and validation paths.
- Linux man-pages and Microsoft Learn: verify command and platform behavior.
- PEASS-ng: identify potential automated checks and coverage gaps, not as a taxonomy to reproduce.

Do not duplicate GTFOBins or LOLBAS. They are narrow specialist indexes and are not needed to define the host taxonomy.

## 8. Review checklist

- [ ] Can a user recognize where a topic belongs without understanding a linear methodology first?
- [ ] Do category names describe searchable subjects and concrete checks?
- [ ] Is methodology explained in a concise overview/checklist rather than imposed as a course sequence?
- [ ] Are Linux and Windows differences represented accurately?
- [ ] Are host-local checks separated from AD and Internal Network?
- [ ] Are specialist binary catalogs linked rather than recreated?
- [ ] Does each leaf topic have a useful independent lookup purpose?
- [ ] Is the left sidebar a retrieval taxonomy and the right TOC an article outline?

## 9. Status

v4 replaces the previous methodology-as-sidebar approach. It treats methodology as a cross-cutting explanatory and metadata layer, while the left navigation is organized for fast retrieval. This is a draft for review, not final approval.
