# Host Security Coverage Priorities

Status: proposed first-pass priorities for Chinese quick-reference authoring. Priority is based on practical foothold workflow and expected lookup frequency, not vulnerability severity.

## Core — first content batch

### Linux
- System and distribution identification
- Network interfaces, routes and listening sockets
- Current user, UID/EUID and groups
- Processes and services
- File and directory permissions
- Sudo rules
- SUID / SGID
- Linux capabilities
- Cron and systemd timers
- Writable service paths/configuration
- SSH keys and common credential artifacts
- Kernel/package version assessment

### Windows
- OS/build/patch and architecture identification
- Network configuration and listening ports
- Current user, SID and group membership
- Token, Integrity Level and privileges
- Processes and services
- Service configuration and permissions
- Scheduled Tasks and startup locations
- File, directory and registry ACLs
- Credential stores and DPAPI basics
- Local privilege-escalation checklist and validation approach

## Extended — second wave

### Linux
- PAM configuration
- D-Bus and local IPC
- NFS-related local privilege paths
- SELinux / AppArmor assessment
- Restricted shells and execution constraints
- Container runtime and namespace boundaries
- Database and application secret discovery
- File descriptor, symlink and hardlink edge cases

### Windows
- Named pipes and impersonation
- WMI and COM/DCOM local surfaces
- DLL search order and hijacking conditions
- UAC edge cases
- AppLocker / WDAC assessment
- Unattended installation and autologon artifacts
- Advanced DPAPI and credential artifacts
- Vulnerable drivers and version-specific kernel paths

## Specialized

- Deep kernel exploitation internals
- Rootkits and DKOM
- Complex race-condition exploitation
- Highly version-specific CVE exploitation notes
- Specialized application-specific local privilege escalation
- Deep container runtime exploitation (may be a separate future domain)

## Explicitly not part of this taxonomy

- AD domain object/ACL/delegation attacks: Active Directory.
- Network pivoting, multi-hop tunnels and subnet routing: Internal Network.
- Binary-by-binary LOLBAS/GTFOBins catalogs: link to specialist projects; do not duplicate.
- Full CMD/PowerShell language references: keep concise command references under Tools or relevant host topics, not as the main host taxonomy.

## Promotion/demotion criteria

Promote a topic when it:
- occurs frequently in host foothold workflows;
- has a distinct enumeration/check procedure;
- has a clear decision or escalation path;
- can be explained with reliable source material.

Keep a topic grouped when it is only one edge case, one exploit name or a duplicate of an existing canonical topic.
