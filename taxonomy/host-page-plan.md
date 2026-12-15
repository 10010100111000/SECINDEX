# Initial Host Security Page Plan

Status: proposed first batch. Page candidates follow the methodology stages in hosts.md. They are not authored or technically verified yet.

## Linux

### 1. Host Discovery & Situational Awareness
- Linux Host and Distribution Identification
- Linux Kernel and Architecture
- Linux Network Configuration
- Linux Listening Services
- Installed Software and Runtime

### 2. Identity & Privilege Assessment
- Current User, UID and Groups
- Effective Identity (UID/EUID)
- Sudo Permission Checks
- SUID / SGID Context
- Linux Capabilities
- File and Directory Access

### 3. Local Attack-Surface Enumeration
- Process Enumeration
- Service and systemd Enumeration
- Cron and systemd Timer Enumeration
- Local Sockets and D-Bus
- Local Application Services

### 4. Configuration & Sensitive-Data Review
- Writable Paths and Files
- Service and Application Configuration
- Shell History and Startup Files
- SSH Keys and Agent Context
- Application and Database Secrets

### 5. Weakness Identification & Validation
- Unsafe File and Directory Permissions
- Writable Service Paths
- Scheduled Task Misconfiguration
- Sudo / SUID / Capability Weaknesses
- Kernel and Package Vulnerability Assessment
- Local Security Controls and Restrictions

### 6. Local Privilege Escalation
- Linux Local Privilege Escalation Checklist
- Common Configuration-based Escalation Paths
- Kernel and Vulnerable Software Paths

### 7. Post-escalation & Credential Access
- Confirm Effective Identity
- Credential and Key Access Checks
- Further Access Opportunities

## Windows

### 1. Host Discovery & Situational Awareness
- Windows Edition, Build and Patch Information
- Windows Network Configuration
- Windows Listening Services
- Installed Software

### 2. Identity & Privilege Assessment
- Current User, SID and Groups
- Access Token Inspection
- Integrity Levels and Privileges
- File, Registry and Service Access Rights

### 3. Local Attack-Surface Enumeration
- Process Enumeration
- Windows Service Enumeration
- Scheduled Tasks and Startup Locations
- Named Pipes and Local IPC
- WMI and Local Management Interfaces

### 4. Configuration & Sensitive-Data Review
- Writable Paths and Files
- Service and Application Configuration
- Registry Configuration and Permissions
- Unattended Installation Artifacts
- Credential Manager and DPAPI

### 5. Weakness Identification & Validation
- Weak Service Permissions
- Scheduled Task Permission Weaknesses
- File and Registry ACL Weaknesses
- Token and Impersonation Conditions
- DLL / COM Loading Conditions
- Patch and Driver Assessment

### 6. Local Privilege Escalation
- Windows Local Privilege Escalation Checklist
- Service-based Escalation Paths
- Token and Impersonation Paths
- Application and Configuration-based Paths
- Kernel / Driver / Software Paths

### 7. Post-escalation & Credential Access
- Confirm Identity, Token and Integrity Level
- Local Credential Access Checks
- Further Authorized Access Opportunities

## Authoring rules

- Use the phase order above as navigation grouping, not as a claim that every host requires every check.
- Keep Linux and Windows command semantics separate.
- Do not create separate pages for every command or exploit name.
- Link to canonical tool pages for PEASS-ng and other enumeration tools.
- Do not recreate GTFOBins or LOLBAS databases.
- AD and internal network topics link to their own domains.
- A page is created only when it answers an independently useful lookup question.

## Acceptance checklist

- [ ] Clear lookup purpose.
- [ ] Stage placement is justified.
- [ ] Platform and version assumptions are stated.
- [ ] Enumeration is distinguished from validation and exploitation.
- [ ] Commands are checked against authoritative references.
- [ ] Cross-domain links point to canonical pages.
- [ ] Right TOC headings name concrete operations.
- [ ] Verification status is accurate.
