# Host Security Taxonomy

Status: **reviewed draft v3**. The previous v2 grouped host knowledge by technical object. That was not sufficiently aligned with the agreed penetration-testing methodology. This version reorganizes the left navigation around the work a tester performs after obtaining a foothold, while retaining separate Linux and Windows implementations.

## 1. Scope and boundary

Host Security covers assessment of an individual Linux or Windows host after access is available or an authorized local assessment is underway.

- Active Directory owns domain objects, domain authentication, delegation, GPO, AD CS and domain-level privilege paths.
- Internal Network owns subnet discovery, routing, pivoting, tunnels, proxies and multi-hop access.
- Services & Ports owns network-service protocol references.
- Host Security owns local host context, identity, execution surface, local configuration, local weaknesses and local privilege escalation.

## 2. Methodology-driven navigation

A host assessment is not a fixed linear checklist, but the sidebar should reflect a practical sequence:

1. **Host discovery and situational awareness** — establish what machine and environment the foothold is on.
2. **Identity and privilege assessment** — establish who the current process/user is and what authority it has.
3. **Local attack-surface enumeration** — inspect processes, services, scheduled execution, local interfaces and installed software.
4. **Configuration and sensitive-data review** — inspect permissions, writable locations, application configuration and potentially exposed secrets.
5. **Weakness identification and validation** — connect findings to a plausible, version-appropriate weakness; distinguish an observation from an exploitable condition.
6. **Local privilege escalation** — validate an applicable path to a higher local security context.
7. **Post-escalation assessment and credential access** — establish the new context, identify relevant credential material and determine authorized next access paths.

The sequence is iterative. Service enumeration may reveal a writable path and send the tester back to file-permission checks. Credential discovery may reveal a route into another host, which then moves to Internal Network or Active Directory.

## 3. Left navigation model

- Host Security
  - Linux
    - Methodology stage
      - Independent quick-reference topics
  - Windows
    - Methodology stage
      - Independent quick-reference topics

The stages should be visible and named as testing activities. Do not use technical-object headings such as “Processes, Services & Scheduled Execution” as the primary phase name; those are subjects inside a stage.

## 4. Linux

### A. Host Discovery & Situational Awareness
- Identify OS and distribution
- Identify kernel and architecture
- Identify hostname and environment
- Inspect network interfaces and addresses
- Inspect routes and neighbors
- Identify listening sockets
- Identify installed software and runtime

### B. Identity & Privilege Assessment
- Identify current user and groups
- Check UID / EUID / GID / EGID
- Inspect login sessions
- Check sudo permissions
- Identify SUID / SGID context
- Inspect Linux capabilities
- Check file and directory access

### C. Local Attack-Surface Enumeration
- Enumerate processes
- Inspect process owners and command lines
- Enumerate services and daemons
- Inspect systemd units
- Enumerate cron and systemd timers
- Inspect local sockets and D-Bus
- Identify local application and database services

### D. Configuration & Sensitive-Data Review
- Find interesting files and directories
- Identify writable paths
- Inspect service and application configuration
- Inspect environment and shell startup files
- Review shell history
- Locate SSH keys and agent context
- Identify database/application secrets
- Inspect mounts and filesystem behavior

### E. Weakness Identification & Validation
- Validate unsafe file permissions
- Validate writable service paths/configuration
- Assess scheduled-task weaknesses
- Assess sudo rule weaknesses
- Assess SUID / SGID and capability abuse conditions
- Assess kernel and package versions
- Review SELinux / AppArmor and execution restrictions
- Assess local IPC and service exposure

### F. Local Privilege Escalation
- Sudo-based paths
- SUID / SGID-based paths
- Capability-based paths
- Service and scheduled-task paths
- Filesystem and application misconfigurations
- Kernel and vulnerable-software paths
- Restricted environment escape (where in scope)

This section focuses on validating a path, not cataloguing every binary or exploit. Link specialist binary indexes when useful rather than reproducing them.

### G. Post-escalation & Credential Access
- Confirm effective identity and privileges
- Inspect accessible credential material
- Review SSH keys and reusable secrets
- Inspect application/database credentials
- Identify authorized remote access opportunities
- Link network pivoting to Internal Network

## 5. Windows

### A. Host Discovery & Situational Awareness
- Identify Windows edition, version and build
- Identify architecture and patch context
- Identify hostname and domain membership context
- Inspect network interfaces, routes and DNS
- Identify listening ports and connections
- Identify installed software
- Identify local services and shares

### B. Identity & Privilege Assessment
- Identify current user, SID and groups
- Inspect logon sessions
- Inspect access token
- Check Integrity Level
- Inspect enabled/disabled privileges
- Inspect token groups and restrictions
- Check file, registry and service access rights

Domain group relationships and domain object permissions link to Active Directory.

### C. Local Attack-Surface Enumeration
- Enumerate processes and owners
- Inspect process token context
- Enumerate Windows services
- Inspect service accounts and configuration
- Enumerate Scheduled Tasks
- Inspect startup locations
- Inspect named pipes and local IPC
- Inspect WMI and local management interfaces
- Identify installed applications and local listeners

### D. Configuration & Sensitive-Data Review
- Find interesting files and directories
- Identify writable paths
- Inspect service and application configuration
- Inspect registry configuration and permissions
- Review unattended installation artifacts
- Inspect Credential Manager and stored secrets
- Review DPAPI-protected material (where context permits)
- Inspect logs and application data

### E. Weakness Identification & Validation
- Validate weak service permissions
- Validate writable service binaries/configuration
- Assess Scheduled Task permissions and execution context
- Assess file and registry ACL weaknesses
- Assess token/impersonation privilege conditions
- Assess DLL search-order and COM configuration conditions
- Review UAC and application-control constraints
- Assess patch, driver and software versions

### F. Local Privilege Escalation
- Service permission/configuration paths
- Scheduled-task paths
- Token and impersonation paths
- File, registry and application paths
- DLL/COM loading paths
- Kernel, driver and vulnerable-software paths
- Other validated local misconfiguration paths

Keep exploit-specific examples inside the relevant technique page. Do not create a parallel LOLBAS catalog.

### G. Post-escalation & Credential Access
- Confirm current identity, token and Integrity Level
- Inspect accessible local credential material
- Review Credential Manager and DPAPI context
- Identify authorized remote management opportunities
- Link domain credential and AD attack paths to Active Directory
- Link network pivoting to Internal Network

## 6. Cross-platform homepage index

The Host Security homepage should provide two platform entry points (Linux and Windows), then a compact “what are you trying to do?” index:

- Identify the host
- Identify current identity and privileges
- Inspect network configuration
- Inspect processes and services
- Check scheduled execution
- Find sensitive files and credentials
- Validate local misconfigurations
- Escalate local privileges
- Review post-escalation access

Each shared item links to Linux and Windows-specific pages. It must not create duplicated cross-platform articles.

## 7. Source use

Use broad references for content depth, not as navigation templates:

- HackTricks Linux and Windows: discover host enumeration, permission, service, configuration and escalation topics.
- The Hacker Recipes: supplement Windows/AD procedures where relevant.
- Windows Local Privilege Escalation Cookbook: discover Windows local checks and validation paths.
- Linux man-pages and Microsoft Learn: verify command and platform behavior.
- PEASS-ng: identify potential automated checks and gaps, not as a taxonomy to reproduce.

Do not duplicate GTFOBins or LOLBAS. They are narrow specialist indexes and are not needed to define the host methodology.

## 8. Review checklist

- [ ] Do top-level groups describe what the tester is doing, not merely which OS object is inspected?
- [ ] Can a user with a low-privilege shell follow the stages without already knowing the technique name?
- [ ] Are Linux and Windows differences expressed within the same methodology?
- [ ] Are observation, weakness validation and actual privilege escalation distinct?
- [ ] Are post-escalation credential checks separated from lateral movement?
- [ ] Are AD and Internal Network boundaries maintained?
- [ ] Are specialist binary catalogs linked rather than recreated?
- [ ] Does every leaf topic have a clear quick-reference purpose?

## 9. Status

v3 is a revised proposal that better reflects the agreed methodology-first approach. It requires review before final approval.
