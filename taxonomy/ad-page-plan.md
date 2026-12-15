# Initial Active Directory Page Plan

Status: proposed first batch. These pages are candidates, not authored or technically verified content.

## 1. Domain & Forest Discovery
- Domain and Domain Controller Discovery
- AD DNS and Service Location
- Domain and Forest Structure
- Trust Discovery

## 2. Directory Object Enumeration
- AD User Enumeration
- AD Group Enumeration
- Computer Account Enumeration
- OU and Container Enumeration
- LDAP Queries and Filters for AD
- SPN and Service Account Enumeration

## 3. Authentication & Credential Attacks
- Kerberos Enumeration and Ticket Basics
- AS-REP Roasting
- Kerberoasting
- NTLM Authentication and Relay
- Password Spraying
- LAPS and gMSA Credential Retrieval
- Credential Reuse and Validation

## 4. Permissions, Delegation & Attack Paths
- AD ACL / ACE Enumeration
- Effective Rights and Privileged Group Analysis
- Kerberos Delegation
- RBCD
- BloodHound Collection and Attack Path Analysis

## 5. Domain Services & Policy
- GPO Enumeration and Security Review
- SYSVOL and GPP Credential Exposure
- AD CS Enumeration
- AD CS Common Misconfigurations
- AD-Integrated DNS Security

## 6. Trusts & Cross-Domain Access
- Domain and Forest Trust Enumeration
- Trust Direction and SID Filtering
- Cross-Domain Authentication and Access Paths

## 7. Domain Access & Lateral Movement
- SMB-based Domain Remote Access
- WinRM Remote Access
- WMI / DCOM Remote Access
- Impacket Remote Execution Methods
- Domain Controller Access Paths

## Authoring rules

- A topic may include Windows-native PowerShell/RSAT commands and Linux-based LDAP/Kerberos/Impacket/NetExec commands when they answer the same AD testing question.
- Label execution platform, target and authentication/privilege requirements only where they affect applicability.
- Link generic SMB/LDAP/Kerberos protocol details to Services & Ports.
- Link local Windows checks to Host Security.
- Link routing, tunneling and pivoting to Internal Network.
- Link external tools to their canonical Tools pages while keeping useful commands in context.
- Do not create a separate page for every ticket variant, ACL right or AD CS ESC number unless it has independent lookup value.
- Preserve prerequisites, expected access conditions and validation steps.

## Acceptance checklist

- [ ] Clear lookup intent.
- [ ] Correct boundary between AD and generic service/host topics.
- [ ] Windows and Linux methods included where relevant.
- [ ] Commands verified against current official tool documentation.
- [ ] Domain/version prerequisites stated where necessary.
- [ ] Cross-links point to canonical pages.
- [ ] Right TOC headings describe actual operations.
- [ ] Verification status is accurate.
