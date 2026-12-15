# Host Security Taxonomy

Status: **draft v5 — workflow-oriented retrieval**. SECINDEX is a quick-reference system, not a textbook. The host sidebar should follow the practical path a tester takes after obtaining local access. It should not be a conceptual encyclopedia of OS objects, nor a rigid course sequence.

## 1. Scope and boundaries

Host Security covers local Linux and Windows assessment after a shell, desktop session or other authorized host access is available.

- Active Directory: domain objects, domain authentication, delegation, GPO, AD CS and domain-level privilege paths.
- Internal Network: subnet discovery, routing, pivoting, tunnels, proxies and multi-hop access.
- Services & Ports: network-service protocol references.
- Host Security: local host enumeration, privilege assessment, local attack-surface checks, credential discovery and local privilege escalation.

## 2. Navigation principle

The sidebar is organized around **what the tester is trying to do next**. It is not a mandatory linear workflow. Users may jump directly to any task.

The homepage should provide direct task entry points for:
- I have just obtained a shell/session.
- I need to enumerate this host.
- I need to understand my current permissions.
- I need to find a local weakness or escalation path.
- I need to find credentials or determine what access is possible next.

The homepage can also expose direct technical-name links for experienced users. Do not use abstract OS textbook categories as the primary navigation.

## 3. Left navigation — Linux

### A. Initial Host Enumeration
- Identify OS and distribution
- Identify kernel and architecture
- Identify hostname and environment
- Inspect network interfaces and routes
- Identify listening ports and local services
- Identify installed software and versions

### B. User & Permission Enumeration
- Identify current user and groups
- Check UID / EUID / GID / EGID
- Inspect login sessions
- Check sudo permissions
- Inspect file and directory permissions
- Identify SUID / SGID files
- Inspect Linux capabilities
- Check ACLs

### C. Local Attack-Surface Enumeration
- Enumerate processes and owners
- Enumerate services and systemd units
- Inspect service accounts and executable/configuration paths
- Enumerate cron and systemd timers
- Inspect local sockets and D-Bus
- Identify local application/database services
- Inspect mounts and writable paths

### D. Sensitive Information & Credential Discovery
- Find interesting files and directories
- Inspect service/application configuration
- Review environment and shell startup files
- Review shell history
- Locate SSH keys and agent context
- Find database/application secrets
- Identify other credential and token artifacts

### E. Local Weakness & Privilege-Escalation Checks
- Validate unsafe file permissions
- Check writable service paths and configurations
- Check scheduled-task weaknesses
- Validate sudo rule abuse conditions
- Validate SUID / SGID and capability conditions
- Assess kernel and package versions
- Check SELinux / AppArmor and execution restrictions
- Assess local IPC and service exposure
- Review restricted-shell or execution constraints

### F. Linux Local Privilege Escalation
- Sudo-based paths
- SUID / SGID-based paths
- Capabilities-based paths
- Service and scheduled-task paths
- Filesystem and application misconfiguration paths
- Kernel and vulnerable-software paths
- Restricted environment escape (where in scope)

Do not create a page for every binary or exploit name. Link specialist indexes such as GTFOBins where they provide the better focused lookup.

### G. Post-escalation & Further Access
- Confirm effective identity and privileges
- Re-check access to sensitive files and credentials
- Inspect SSH keys and reusable secrets
- Inspect application/database credentials
- Identify authorized remote access opportunities
- Link network pivoting to Internal Network

## 4. Left navigation — Windows

### A. Initial Host Enumeration
- Identify Windows edition, version and build
- Identify architecture and patch context
- Identify hostname and domain membership
- Inspect network interfaces, routes and DNS
- Identify listening ports and connections
- Identify installed software
- Identify local services and shares

### B. User & Permission Enumeration
- Identify current user, SID and groups
- Inspect logon sessions
- Inspect access token
- Check Integrity Level
- Inspect enabled/disabled privileges
- Inspect token groups and restrictions
- Check file, registry and service access rights

Domain object relationships and domain-level authorization belong in Active Directory.

### C. Local Attack-Surface Enumeration
- Enumerate processes and owners
- Inspect process token context
- Enumerate Windows services and service accounts
- Inspect service configuration and permissions
- Enumerate Scheduled Tasks
- Inspect startup locations
- Inspect named pipes and local IPC
- Inspect WMI and local management interfaces
- Identify local application listeners

### D. Sensitive Information & Credential Discovery
- Find interesting files and directories
- Inspect service and application configuration
- Inspect registry configuration and permissions
- Review unattended installation artifacts
- Inspect logs and application data
- Inspect Credential Manager and stored secrets
- Review DPAPI-protected material where context permits
- Identify authentication artifacts

### E. Local Weakness & Privilege-Escalation Checks
- Validate weak service permissions
- Check writable service binaries/configuration
- Assess Scheduled Task permissions and execution context
- Check file and registry ACL weaknesses
- Assess token and impersonation privilege conditions
- Assess DLL search-order and COM configuration conditions
- Review UAC and application-control constraints
- Assess patch, driver and software versions

### F. Windows Local Privilege Escalation
- Service permission/configuration paths
- Scheduled-task paths
- Token and impersonation paths
- File and registry permission paths
- DLL / COM loading paths
- Kernel, driver and vulnerable-software paths
- Other validated local misconfiguration paths

Do not create a parallel LOLBAS catalog. Keep exploit-specific examples within relevant topics or link to specialist references where appropriate.

### G. Post-escalation & Further Access
- Confirm current identity, token and Integrity Level
- Reassess accessible local credential material
- Review Credential Manager and DPAPI context
- Identify authorized remote management opportunities
- Link domain credential and AD attack paths to Active Directory
- Link network pivoting to Internal Network

## 5. Methodology overview belongs on the homepage, not as a textbook

A short host-assessment overview should explain the relationship between navigation groups:

1. Establish host context.
2. Enumerate identity and effective permissions.
3. Enumerate local execution surfaces.
4. Search relevant configuration and credential material.
5. Validate whether suspicious findings create an exploitable weakness.
6. Follow a suitable local privilege-escalation path.
7. After escalation, confirm the new context and reassess next access opportunities.

This is a practical mental model, not a checklist that must be completed top to bottom. A finding can send the tester back to another section. Individual reference pages explain relevant context and relationships; the sidebar remains a fast retrieval aid.

## 6. Cross-platform homepage shortcuts

Provide a compact index linking to platform-specific pages:
- Identify OS/build
- Identify current user and groups
- Check effective privileges
- Inspect network configuration
- Enumerate processes and services
- Check scheduled execution
- Find writable paths
- Find credentials
- Check local privilege-escalation paths

Do not create duplicate cross-platform articles.

## 7. Source use

Use broad references for technical depth, not as navigation templates:
- HackTricks Linux and Windows: discover host enumeration, permissions, services, configuration and escalation coverage.
- The Hacker Recipes: supplement Windows/AD procedures where relevant.
- Windows Local Privilege Escalation Cookbook: discover local Windows checks and validation paths.
- Linux man-pages and Microsoft Learn: verify command and platform behavior.
- PEASS-ng: discover automated checks and potential gaps, not as a taxonomy to reproduce.

Do not duplicate GTFOBins or LOLBAS.

## 8. Review checklist

- [ ] Does each sidebar group correspond to a recognizable tester task?
- [ ] Can a user jump directly to a known operation without reading a methodology chapter?
- [ ] Does the homepage explain how tasks fit together without turning the site into a course?
- [ ] Are enumeration, weakness validation and exploitation distinguishable?
- [ ] Are Linux and Windows differences represented accurately?
- [ ] Are AD and Internal Network boundaries maintained?
- [ ] Are specialist binary catalogs linked rather than recreated?
- [ ] Does every leaf topic have independent quick-reference value?

## 9. Status

v5 replaces the subject-catalog style v4 with workflow-oriented retrieval. The stages are practical navigation groups, not a forced sequence. This remains a draft for review.
