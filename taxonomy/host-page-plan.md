# Initial Host Security Page Plan

Status: proposed first batch, aligned with the five-category navigation in hosts.md. These pages are candidates, not authored or technically verified content.

## Linux

### 1. Host Enumeration
- Linux System and Distribution Information
- Linux Network Configuration
- Linux Users and Groups
- Linux Processes and Services
- Installed Software and Versions
- Cron and systemd Timers

### 2. Permissions & Security Configuration
- UID / EUID and Group Enumeration
- Sudo Permissions
- File and Directory Permissions
- SUID / SGID
- Linux Capabilities
- ACLs
- Service and Scheduled-task Permissions

### 3. Sensitive Information & Credentials
- Interesting Files and Configuration
- Shell History and Environment
- SSH Keys and Agent Context
- Application and Database Credentials
- Password, Hash and Token Artifacts

### 4. Local Privilege Escalation
- Linux Local Privilege Escalation Checklist
- Sudo-based Paths
- SUID / SGID and Capability Paths
- Service and Scheduled-task Paths
- Kernel and Vulnerable Package Paths

### 5. Further Access
- Credential Reuse Checks
- SSH and Remote Service Access
- Application/Database Access
- Post-escalation Checks

## Windows

### 1. Host Enumeration
- Windows Edition, Build and Patch Information
- Windows Network Configuration
- Windows Users and Groups
- Windows Processes and Services
- Installed Software
- Scheduled Tasks and Startup Locations

### 2. Permissions & Security Configuration
- Windows SID and Group Enumeration
- Access Tokens, Integrity Levels and Privileges
- File and Directory ACLs
- Registry Permissions
- Service Permissions
- Scheduled Task Permissions
- UAC and Application Control

### 3. Sensitive Information & Credentials
- Interesting Files and Configuration
- Registry and Unattended Installation Secrets
- PowerShell History and Command Artifacts
- Credential Manager
- DPAPI and Authentication Artifacts
- Application and Service Credentials

### 4. Local Privilege Escalation
- Windows Local Privilege Escalation Checklist
- Service-based Paths
- Scheduled Task Paths
- Token and Impersonation Paths
- File/Registry and DLL/COM Paths
- Kernel, Driver and Software Paths

### 5. Further Access
- Credential Reuse Checks
- Remote Management Access
- Post-escalation Checks
- Links to Active Directory and Internal Network

## Page authoring rules

- Keep Linux and Windows commands and semantics separate.
- Include native commands and external-tool commands where useful in each topic.
- Link external tool names to canonical Tools pages while keeping commands visible in context.
- Keep discovery, validation and exploitation together when they form one practical lookup path.
- Do not create a page for every command, binary or exploit.
- Do not recreate GTFOBins or LOLBAS.
- Every page needs a clear lookup purpose and useful technical content.

## Acceptance checklist

- [ ] The page belongs to one of the five retrieval categories.
- [ ] It answers a concrete penetration-testing lookup question.
- [ ] Platform/version assumptions are clear.
- [ ] Commands are checked against authoritative references.
- [ ] External tools link to their canonical Tools pages.
- [ ] Related AD, service and Internal Network topics are linked.
- [ ] Right TOC headings name actual operations or techniques.
- [ ] Verification status is accurate.
