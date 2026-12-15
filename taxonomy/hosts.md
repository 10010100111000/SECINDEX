# Host Security Taxonomy

Status: **reviewed draft v2**. This is SECINDEX's own navigation proposal informed by broad host-security references. It is not a mirror of HackTricks' folder structure and is not a binary catalog.

## 1. Scope

Host Security covers assessment of a foothold on an individual Linux or Windows machine:

- understand the host and execution context;
- identify the current identity and effective permissions;
- inspect processes, services, scheduled execution and exposed local interfaces;
- inspect files, configurations and sensitive material;
- identify security boundaries and misconfigurations;
- validate plausible local privilege-escalation paths;
- identify credentials or access paths relevant to the next authorized test step.

Domain-level Active Directory object relationships and domain privilege paths belong in Active Directory. Network routing, pivoting and multi-subnet access belong in Internal Network. Host-local network information remains here because it is part of understanding the current machine.

## 2. Homepage

The Host Security homepage should not be a generic list of Windows/Linux commands.

Recommended structure:

1. Two clear platform entry points: **Linux** and **Windows**.
2. A compact index of common host-assessment topics, such as system information, current identity, network configuration, process/service inspection, permissions and local privilege escalation.
3. Below that, a task-oriented browse structure for users who do not know the topic name.
4. A small cross-platform index for genuinely shared tasks, linking to platform-specific canonical pages.

Do not create a third “all platforms” copy of Linux and Windows content.

## 3. Shared methodology model

The following stages are the conceptual backbone. They are not necessarily identical sidebar folders on both platforms; each platform expresses the stage through its own mechanisms.

1. **Establish host context** — OS/version, architecture, hostname, environment and execution context.
2. **Identify identity and authority** — current account, groups, effective identity, privileges and access boundaries.
3. **Inspect execution surface** — processes, services, listeners, scheduled execution, startup mechanisms and local IPC.
4. **Inspect files and configuration** — permissions, writable locations, configuration, application data and sensitive artifacts.
5. **Review security controls** — platform protections and restrictions that affect what is possible.
6. **Validate privilege-escalation paths** — connect observed conditions to a specific, version-appropriate path; do not treat every unusual setting as exploitable.
7. **Identify credentials and further access** — locate relevant credential material and understand what authorized access it may enable.

The flow is iterative. A service or configuration discovery may send the tester back to identity, file-permission or credential checks.

## 4. Linux navigation

### A. Host Context & System Discovery
- OS and Distribution
  - Distribution and release
  - Kernel and architecture
  - Hostname and domain/workgroup context
- Runtime Environment
  - Environment variables
  - Shell and startup context
  - Installed packages and versions
- Host Network Context
  - Interfaces and addresses
  - Routes and neighbors
  - Listening sockets and local services

### B. Identity & Effective Permissions
- Current Identity
  - UID / EUID / GID / EGID
  - User and group membership
  - Login sessions
- Privilege Delegation
  - Sudo rules
  - SUID / SGID execution context
  - Linux capabilities
- Access Control
  - File and directory permissions
  - ACLs
  - Ownership and special permission bits

### C. Processes, Services & Scheduled Execution
- Process Inspection
  - Running processes
  - Process owners and command lines
  - Open files and process relationships
- Services and Daemons
  - systemd units
  - Service executable and configuration paths
  - Writable service resources
- Scheduled and Event-driven Execution
  - Cron and anacron
  - systemd timers
  - At jobs and other schedulers
- Local IPC and Service Interfaces
  - Unix sockets
  - D-Bus
  - Local service APIs

### D. Files, Configuration & Sensitive Data
- Filesystem Discovery
  - Interesting files and directories
  - Writable paths
  - Mounts and filesystem context
- Configuration Review
  - Application and service configuration
  - Environment and startup files
  - Backup and temporary files
- Credential Material
  - SSH keys and configuration
  - Shell history
  - Password and token artifacts
  - Database/application secrets

### E. Security Controls & Restrictions
- Mandatory Access Control
  - SELinux
  - AppArmor
- Execution and Filesystem Restrictions
  - Read-only and no-exec mounts
  - Restricted shells and command environments
  - Namespaces and container boundaries
- Kernel and Runtime Protections
  - Relevant kernel hardening controls
  - Capabilities and privilege boundaries
  - Seccomp and related restrictions

Keep container/runtime security details here only when they concern the host's local execution boundary. Broader container platform and orchestration security should be separately scoped if it becomes a substantial domain.

### F. Vulnerability Validation & Local Privilege Escalation
- Misconfigured Privileged Execution
  - Sudo rule abuse
  - SUID / SGID paths
  - Capability misuse
- Service and Scheduled Task Weaknesses
  - Writable executables or scripts
  - Unsafe service paths and configuration
  - Writable scheduled tasks
- Filesystem and Application Weaknesses
  - Unsafe file operations and permissions
  - Application-specific local weaknesses
- Kernel and Package Vulnerabilities
  - Kernel version assessment
  - Vulnerable installed software
  - Version/configuration prerequisites

Do not make every named exploit or binary its own left-sidebar page. Keep the navigation at the testing-technique level; detailed exploit notes belong within a relevant topic or a focused article when they have independent value.

### G. Credentials & Further Access
- Credential and Key Discovery
- SSH Agent and Key Handling
- Credential Reuse Checks
- Local Service Authentication
- Authorized Remote Access Paths

## 5. Windows navigation

### A. Host Context & System Discovery
- OS and Build
  - Windows edition, version and build
  - Architecture and patch information
  - Hostname and domain membership context
- Runtime Environment
  - Environment variables
  - Installed software
  - PowerShell and command environment
- Host Network Context
  - Interfaces, routes and DNS configuration
  - Listening ports and connections
  - Local services and shares

### B. Identity, Tokens & Access Rights
- Current Identity
  - User, SID and group membership
  - Logon sessions
  - Local and domain identity context (domain relationships link to AD)
- Access Tokens
  - Token type and impersonation level
  - Integrity level
  - Enabled/disabled privileges
  - Token groups and restrictions
- Object Access Control
  - File and directory ACLs
  - Registry ACLs
  - Service object permissions
  - Ownership and security descriptors

### C. Processes, Services & Scheduled Execution
- Process Inspection
  - Processes, owners and command lines
  - Process integrity and token context
  - Handles and loaded modules where relevant
- Windows Services
  - Service configuration
  - Service account
  - Binary and directory permissions
  - Service control permissions
- Scheduled and Startup Execution
  - Scheduled Tasks
  - Startup folders and Run keys
  - Logon/startup scripts
- Local IPC and Management Interfaces
  - Named pipes
  - WMI
  - COM/DCOM
  - Local management interfaces

### D. Files, Registry & Sensitive Data
- Filesystem Discovery
  - Interesting files and directories
  - Writable paths
  - Unattended installation artifacts
- Registry Review
  - Sensitive configuration
  - Writable keys
  - Service and application settings
- Credential Material
  - Credential Manager
  - DPAPI-protected material
  - Cached credentials and authentication artifacts
  - Configuration files and application secrets
- Application and Installation Data
  - Installed application configuration
  - Backup files and logs
  - Service/application secrets

### E. Security Controls & Restrictions
- User Account Control (UAC)
- Windows Defender and security products (assessment context only)
- PowerShell execution policy and language constraints
- AppLocker / WDAC
- Protected processes and credential protections
- Remote management and local security policy

### F. Vulnerability Validation & Local Privilege Escalation
- Token and Privilege Abuse
  - Impersonation-related privileges
  - Token manipulation boundaries
- Service and Scheduled Task Weaknesses
  - Unquoted service paths (where applicable)
  - Weak service permissions
  - Writable service binaries/configuration
  - Task permissions and execution context
- File, Registry and Application Weaknesses
  - Writable privileged paths
  - DLL search order / hijacking conditions
  - COM and application configuration weaknesses
- Kernel and Software Vulnerabilities
  - Build/patch assessment
  - Vulnerable drivers and software
  - Version-specific prerequisites

### G. Credentials & Further Access
- Local Credential Material
- DPAPI and Stored Secrets
- Authentication Artifacts
- Credential Reuse Checks
- Remote Management Entry Points

Domain-level Kerberos, NTLM relay scenarios, AD ACL paths, delegation and domain privilege escalation belong in Active Directory, not in this Windows local-host tree. Generic remote network pathing belongs in Internal Network.

## 6. Cross-platform index

The homepage may offer a compact “common host tasks” index, but every entry must lead to platform-specific material:

| Shared task | Linux destination | Windows destination |
|---|---|---|
| Identify current user | UID/EUID and groups | User/SID and groups |
| Inspect network | Interfaces/routes/sockets | Interfaces/routes/connections |
| Inspect processes | Processes and open files | Processes, owners and tokens |
| Inspect services | systemd/daemons | Windows services |
| Check scheduled execution | Cron/systemd timers | Scheduled Tasks/startup |
| Review file access | Unix mode bits/ACL | NTFS ACL |
| Find credentials | SSH/config/history/secrets | Credential stores/DPAPI/config |
| Validate local privilege boundary | Sudo/SUID/capabilities | Tokens/privileges/service ACL |

This index is a navigation aid, not a new duplicated content tree.

## 7. Source-informed decisions

### HackTricks Linux

The current HackTricks navigation has broad groups for Linux basics, main system information, user information, interesting files and permissions, network information, software information, processes/cron/systemd/D-Bus, containers/namespaces and post-exploitation.

Useful content signals:
- it separates identity, filesystem permissions, network, software and process/scheduler material;
- it includes both discovery topics and specific escalation techniques;
- it has dedicated material for local services, PAM, databases/secrets, D-Bus and container boundaries.

SECINDEX adaptation:
- retain the useful technical coverage;
- regroup it under the seven task stages above;
- avoid reproducing HackTricks' current folder structure or its deep exploit-specific nesting.

Source: https://github.com/HackTricks-wiki/hacktricks/blob/master/src/SUMMARY.md

### HackTricks Windows

The current navigation includes:
- a local privilege escalation checklist and a broad Windows local privilege escalation section;
- token abuse, access tokens, ACLs, integrity levels;
- service/registry permissions, DLL/COM hijacking, named pipes and scheduled execution;
- DPAPI and credential material;
- separate Active Directory methodology, NTLM, lateral movement and Windows credential theft sections;
- basic CMD and PowerShell references.

SECINDEX adaptation:
- organize local Windows host assessment separately from AD domain attacks and network lateral movement;
- use identity/token, execution surface, files/configuration and security controls as the primary testing concepts;
- retain CMD/PowerShell command references as tool/language support rather than allowing them to dictate the whole host taxonomy.

Source: https://github.com/HackTricks-wiki/hacktricks/blob/master/src/SUMMARY.md

### Other sources

- The Hacker Recipes: complementary Windows/AD procedure discovery, especially where a technique has multiple prerequisites and follow-on steps. https://www.thehacker.recipes/
- Windows Local Privilege Escalation Cookbook: candidate source for local Windows checks and technique coverage. https://github.com/nickvourd/Windows-Local-Privilege-Escalation-Cookbook
- Linux man-pages and Microsoft Learn: authoritative behavior and command semantics.
- PEASS-ng: checklist discovery for automated host enumeration, not a taxonomy to reproduce.

## 8. What this taxonomy deliberately does not do

- Does not recreate GTFOBins or LOLBAS.
- Does not create a page for every binary, exploit or CVE.
- Does not put AD domain attacks inside Windows local privilege escalation.
- Does not put network pivoting and tunneling inside host-local enumeration.
- Does not turn CMD or PowerShell into the primary taxonomy; they are execution interfaces used across tasks.
- Does not force a generic output-interpretation chapter into every article.
- Does not assume every unusual configuration is exploitable.

## 9. Review checklist

- [ ] Can a user with a low-privilege shell find the next useful host checks quickly?
- [ ] Are host context, identity, execution surface, files/configuration and security controls distinguishable?
- [ ] Are Linux and Windows differences represented accurately?
- [ ] Are local privilege escalation and AD domain privilege paths separated?
- [ ] Are host-local network checks separated from internal network pivoting?
- [ ] Are CMD and PowerShell treated as command interfaces rather than unrelated content silos?
- [ ] Are specific exploit/binary details kept out of the sidebar unless independently useful?
- [ ] Does every proposed page have a real quick-reference lookup purpose?

## 10. Review status

This v2 is a source-informed proposal. The taxonomy is intentionally broader than a simple privilege-escalation checklist but narrower than a full operating-system encyclopedia. Next review should validate the task boundaries and page granularity before creating host articles.
