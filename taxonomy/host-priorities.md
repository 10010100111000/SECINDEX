# Host Security Coverage Priorities

Status: proposed first-pass priorities, organized around the five Host Security retrieval categories in hosts.md. Priority means authoring order, not severity.

## Core — first content batch

### 1. Host Enumeration
- Linux: distribution/kernel/architecture, hostname, network configuration, listening sockets, users/groups, processes/services, installed software, cron/timers.
- Windows: edition/build/patches, hostname/domain membership context, network configuration, listening ports, users/groups, processes/services, installed software, Scheduled Tasks.

### 2. Permissions & Security Configuration
- Linux: UID/EUID/groups, sudo, file permissions, SUID/SGID, capabilities, ACLs, service/task permissions.
- Windows: SID/groups, tokens, Integrity Levels, privileges, file/registry ACLs, service/task permissions, UAC basics.

### 3. Sensitive Information & Credentials
- Linux: configuration files, shell history, SSH keys/agent, application/database secrets, password/hash/token artifacts.
- Windows: unattended files, registry/application secrets, Credential Manager, DPAPI basics, cached credentials and authentication artifacts.

### 4. Local Privilege Escalation
- Linux: sudo, SUID/SGID, capabilities, writable services/tasks, filesystem/application misconfiguration, kernel/package assessment.
- Windows: weak service/task permissions, token/impersonation paths, file/registry weaknesses, DLL/COM conditions, kernel/driver/software assessment.

### 5. Further Access
- Linux: credential reuse, SSH access, application/database access, relevant remote service access.
- Windows: credential reuse, remote management, authorized access to other hosts; link domain paths to AD and network pivoting to Internal Network.

## Extended — second wave

- Linux PAM, D-Bus, advanced local IPC, NFS-related local paths, SELinux/AppArmor details, restricted shells, container boundaries, symlink/hardlink/file-descriptor edge cases.
- Windows named pipes, WMI/COM/DCOM, advanced DPAPI, AppLocker/WDAC, advanced credential artifacts, vulnerable drivers and specialized kernel paths.

## Specialized

- Deep kernel exploitation internals.
- Rootkits and DKOM.
- Complex race-condition exploitation.
- Highly version-specific CVE writeups.
- Specialized application-specific local escalation.
- Deep container runtime exploitation.

## Exclusions

- AD domain object/ACL/delegation attacks: Active Directory.
- Network pivoting, multi-hop tunnels and subnet routing: Internal Network.
- Binary-by-binary GTFOBins/LOLBAS catalogs: do not duplicate.
- Full CMD/PowerShell language manuals: not the Host Security taxonomy.

## Promotion/demotion

Promote a topic when it has a distinct, reusable testing procedure and meaningful lookup value. Keep isolated exploit names and redundant checks within the relevant page unless they justify independent retrieval.
