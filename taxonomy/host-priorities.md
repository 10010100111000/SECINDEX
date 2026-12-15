# Host Security Coverage Priorities

Status: proposed first-pass priorities. These are content priorities mapped to the methodology stages in hosts.md, not a separate navigation tree.

## Core — first content batch

### Linux
- Host context: OS/distribution, kernel/architecture, hostname, network interfaces/routes/listeners
- Identity and authority: current user/groups, UID/EUID, sudo, SUID/SGID, capabilities, file access
- Local attack surface: processes, services, systemd, cron/timers, local sockets
- Configuration and secrets: writable paths, service/application config, shell history, SSH keys, application credentials
- Weakness validation: unsafe permissions, writable services/tasks, sudo/SUID/capability conditions, kernel/package assessment
- Local privilege escalation: common configuration and version-dependent paths
- Post-escalation: confirm identity and inspect relevant credential material

### Windows
- Host context: edition/build/patches, architecture, hostname/domain membership, network configuration/listeners
- Identity and authority: user/SID/groups, token, Integrity Level, privileges, object access rights
- Local attack surface: processes, services, service accounts, Scheduled Tasks, startup locations
- Configuration and secrets: service/registry configuration, writable paths, unattended artifacts, Credential Manager/DPAPI basics
- Weakness validation: service/task permissions, file/registry ACLs, token conditions, application loading paths, patch assessment
- Local privilege escalation: common service, token, task, application and version-dependent paths
- Post-escalation: confirm token/context and identify relevant local credential material

## Extended — second wave

### Linux
- PAM and local authentication configuration
- D-Bus and advanced local IPC
- NFS-related local privilege paths
- SELinux / AppArmor details
- Restricted shells and execution constraints
- Container runtime and namespace boundaries
- Database/application secret discovery details
- Symlink, hardlink and file-descriptor edge cases

### Windows
- Named pipes and impersonation details
- WMI and COM/DCOM local surfaces
- DLL search-order and hijacking conditions
- UAC edge cases
- AppLocker / WDAC
- Advanced DPAPI and credential artifacts
- Vulnerable drivers and specialized kernel paths

## Specialized

- Deep kernel exploitation internals
- Rootkits and DKOM
- Complex race-condition exploitation
- Highly version-specific CVE writeups
- Specialized application-specific local escalation
- Deep container runtime exploitation

## Exclusions

- AD domain object/ACL/delegation attacks: Active Directory.
- Network pivoting, multi-hop tunnels and subnet routing: Internal Network.
- Binary-by-binary LOLBAS/GTFOBins catalogs: do not duplicate.
- Full CMD/PowerShell language references: not the host taxonomy.

## Promotion/demotion

Promote a topic when it appears frequently in foothold workflows, has a distinct check/decision path and can be supported by reliable references. Keep isolated exploit names and redundant checks inside relevant pages unless they have independent lookup value.
