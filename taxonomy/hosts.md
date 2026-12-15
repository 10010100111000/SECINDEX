# Host Security Taxonomy

Status: draft for review.

Host Security covers local Linux and Windows host assessment. Domain-level AD attacks belong in Active Directory.

## Homepage

Show two clear platform entry points: Linux and Windows. Within each platform, organize by penetration-testing tasks and host security boundaries. Cross-platform task indexes may link to canonical platform-specific pages but must not duplicate them.

## Linux

- Information Gathering
  - System information
  - Network information
  - Users and groups
  - Processes and services
  - Installed software and runtime environment
- Permissions & Access Control
  - File and directory permissions
  - Sudo
  - SUID / SGID
  - Capabilities
  - ACLs
- Configuration & Sensitive Data
  - Configuration files
  - Credentials and keys
  - Shell history and environment
  - Writable paths and files
- Vulnerability Discovery & Privilege Escalation
  - Scheduled tasks and service configuration
  - SUID/capability abuse
  - Kernel and software vulnerabilities
  - Common misconfigurations
- Credentials & Further Access
  - Credential discovery
  - SSH keys
  - Credential reuse
  - Remote access

## Windows

- Information Gathering
  - System and patch information
  - Network information
  - Users and groups
  - Processes and services
  - Installed software
- Permissions & Security Boundaries
  - SID and group membership
  - Access tokens
  - Integrity levels
  - Privileges
  - Object and file ACLs
- Configuration & Sensitive Data
  - Service configuration
  - Registry
  - Scheduled tasks
  - Credential stores
  - Unattended configuration and autologon
- Vulnerability Discovery & Privilege Escalation
  - Insecure service permissions
  - Scheduled-task permissions
  - UAC and security boundaries
  - Kernel and software vulnerabilities
- Credentials & Further Access
  - Local credentials
  - Credential reuse
  - Remote management and execution

## Reference alignment

- HackTricks: Linux and Windows host enumeration/privilege escalation coverage.
- GTFOBins: Unix executable capabilities and contexts; use as a linked capability index, not a replacement for host-testing taxonomy.
- LOLBAS: Windows binaries/scripts/libraries and their documented behaviors.
- Microsoft Learn and Linux man-pages/vendor documentation: authoritative behavior and syntax.

Review questions:
- Is each item local-host security, or does it belong to AD?
- Are enumeration, configuration review and privilege escalation distinct enough?
- Are cross-platform concepts linked without flattening platform-specific behavior?
