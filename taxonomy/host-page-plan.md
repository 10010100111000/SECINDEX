# Initial Host Security Page Plan

Status: proposed first batch. These are page candidates, not authored or verified content.

## Linux

### Host context and discovery
- Linux System Information
- Linux Network Configuration
- Linux Users and Groups
- Linux Processes and Services

### Identity and permissions
- Linux Effective Identity and Groups
- Sudo Permissions
- File and Directory Permissions
- SUID / SGID
- Linux Capabilities

### Execution surface and configuration
- Cron and systemd Timers
- Service Configuration and Writable Paths
- Local Sockets and D-Bus (may be second wave)
- Configuration and Credential Artifacts
- SSH Keys and Agent Context

### Validation and escalation
- Linux Local Privilege Escalation Checklist
- Kernel and Package Vulnerability Assessment
- Common Local Misconfiguration Paths

## Windows

### Host context and discovery
- Windows System and Build Information
- Windows Network Configuration
- Windows Users and Groups
- Windows Processes and Services

### Identity and permissions
- Windows Access Tokens
- Integrity Levels and Privileges
- File and Registry ACLs

### Execution surface and configuration
- Windows Service Configuration and Permissions
- Scheduled Tasks and Startup Locations
- Named Pipes and Local IPC (second wave)
- Registry and Application Configuration
- Credential Stores and DPAPI

### Validation and escalation
- Windows Local Privilege Escalation Checklist
- Service Permission Weaknesses
- Token and Impersonation Privilege Checks
- Kernel / Driver / Software Version Assessment

## Page design rules

- Keep Linux and Windows pages separate where commands or semantics differ.
- A cross-platform landing index may link to both pages; do not combine unlike commands into one generic article.
- Do not create pages for individual binaries just to imitate LOLBAS/GTFOBins.
- Keep exploit-specific edge cases within the relevant technique page unless they have independent lookup value.
- PowerShell and CMD are command interfaces. Their common syntax can be referenced from Tools or concise language-reference pages, but they should not replace the host-testing taxonomy.
- Every page needs a clear lookup intent and a concise right-side TOC made from actual operations.

## Acceptance checklist

- [ ] Page answers a concrete host-assessment lookup question.
- [ ] Platform and version assumptions are explicit where relevant.
- [ ] Commands are checked against authoritative documentation.
- [ ] The page distinguishes enumeration from validation and exploitation.
- [ ] Links point to canonical Tools, Services, AD and Internal Network pages.
- [ ] No unnecessary overlap with other host pages.
- [ ] Verification status is accurate.
