# Active Directory Taxonomy

Status: **reviewed draft v2 — retrieval-first**. This is SECINDEX's own AD penetration-testing reference structure, informed by HackTricks, InternalAllTheThings, The Hacker Recipes and Microsoft documentation. It is not a course sequence and does not reproduce any upstream folder tree.

## 1. Scope and content ownership

Active Directory covers domain and forest environments: domain discovery, directory objects, domain authentication, credential/ticket attacks, authorization relationships, delegation, Group Policy, AD CS, trusts and domain-level access paths.

Boundaries:

- Generic LDAP/Kerberos service identification, port facts and generic protocol testing: **Services & Ports**.
- AD-specific LDAP queries, domain users/groups/computers/OUs and domain relationships: **Active Directory**.
- Local Windows users, local groups, local tokens, local services and local privilege escalation: **Host Security**.
- Network routes, proxies, tunnels and multi-subnet access: **Internal Network**.
- Full command/option reference for NetExec, Impacket, Rubeus, Certipy, BloodHound and other external tools: **Tools**. Their useful commands must still appear in the relevant AD topic.

A command's execution platform does not determine its content location. For example, Linux-based LDAP enumeration of domain users remains an AD topic; PowerShell querying AD from a domain-joined Windows host also remains an AD topic.

## 2. Homepage

The AD homepage should serve both experienced operators and users who know the task but not the exact technique name.

### Direct technical-name index

Provide a dense, searchable index of common terms, for example:

- LDAP
- Kerberos
- NTLM
- BloodHound
- Users / Groups / Computers / OU
- ACL / DACL / ACE
- Kerberoasting
- AS-REP Roasting
- Delegation / RBCD
- GPO
- AD CS
- Trusts
- DCSync
- Pass-the-Hash / Pass-the-Ticket

Names link directly to canonical topics. Do not turn this into a description-heavy table.

### Browse by task

Below the direct index, provide concise task groups:
- Discover the domain and domain controllers
- Enumerate directory objects and relationships
- Understand and test authentication
- Find and validate credential exposure
- Analyze permissions and delegation paths
- Assess domain services and policy configuration
- Access other domain systems and validate attack paths

The homepage is an entry point, not a long methodology lesson.

## 3. Proposed left navigation

### A. Domain & Forest Discovery
- Identify domain and forest context
- Discover domain controllers
- Domain DNS and service location
- Domain and forest structure
- AD Sites and Services objects and subnet-to-site mappings (actual subnet/route discovery belongs in Internal Network)
- Trust discovery
- Domain functional level and environment information


- Identify domain and forest context
- Discover domain controllers
- Domain DNS and service location
- Domain and forest structure
- Sites and subnets
- Trust discovery
- Domain functional level and environment information

### B. Directory Object Enumeration
- Users
  - User attributes and account state
  - SPNs and service accounts
  - Password-related attributes and account metadata
- Groups
  - Group membership
  - Privileged groups
  - Nested group relationships
- Computers
  - Computer accounts
  - Operating system and host attributes
  - Machine account properties
- Organizational Units & Containers
- LDAP Queries & Filters
- Directory ACL and relationship discovery (link to Permissions & Attack Paths for analysis)

### C. Authentication & Credential Attacks
- Kerberos
  - Kerberos authentication and ticket flow (AD context)
  - AS-REP Roasting
  - Kerberoasting
  - Ticket extraction and inspection
  - Pass-the-Ticket
  - Overpass-the-Hash / Pass-the-Key
  - Ticket forging (Golden / Silver and related variants)
  - Delegation-related Kerberos operations (link to Delegation)
- NTLM
  - NTLM authentication context
  - Credential capture and challenge-response
  - Pass-the-Hash
  - NTLM relay
  - NTLM coercion and relay prerequisites
- Password Attacks
  - Password spraying
  - Password policy and lockout considerations
  - Credential reuse
- Other Credential Material
  - LAPS / Windows LAPS
  - gMSA / dMSA
  - GPP credentials
  - DSRM credentials
  - Shadow Credentials
  - Cached or exposed domain credentials

Generic protocol fundamentals remain linked to Services & Ports. This section focuses on AD authentication and security testing.

### D. Permissions, Delegation & Attack Paths
- Directory Permissions
  - ACL / DACL / ACE
  - Object ownership
  - Write and control rights
  - Inherited permissions
  - Security descriptors
- Group-based Privilege
  - Privileged group relationships
  - Nested groups and effective rights
- Kerberos Delegation
  - Unconstrained Delegation
  - Constrained Delegation
  - Resource-Based Constrained Delegation (RBCD)
  - S4U operations
- Attack Path Analysis
  - BloodHound / graph-based analysis
  - Identify and validate privilege paths
  - Chained relationships and path prerequisites

Keep the relationship model and how to query it together. Avoid treating every individual ACE right as a top-level sidebar page.

### E. Domain Services & Policy
- Group Policy
  - GPO discovery and linking
  - GPO permissions and security filtering
  - SYSVOL and policy preference exposure
  - Policy-based configuration weaknesses
- Active Directory Certificate Services
  - CA and template enumeration
  - Template and enrollment permissions
  - Certificate mapping and enrollment behavior
  - ESC-style misconfiguration families
  - Certificate-based authentication and persistence implications
- AD-Integrated DNS
  - DNS records and zones
  - Dynamic updates and permissions
  - Domain service discovery implications
- Other Domain Infrastructure
  - AD Web Services
  - SCCM / MECM
  - LAPS infrastructure
  - Domain controller and replication-related services

GPO and AD CS are separate technical subjects under a broader domain-services/policy group. Their individual exploitation paths belong in their own pages.

### F. Trusts & Cross-Domain Access
- Domain and forest trust relationships
- Trust direction and transitivity
- Cross-domain authentication
- SID History and filtering
- Trust key and ticket-related attacks
- Cross-forest access paths

Trust discovery is linked from Domain & Forest Discovery; detailed trust security and cross-domain attack paths live here.

### G. Domain Access & Lateral Movement
- Remote Services
  - SMB / service execution (AD context)
  - WinRM
  - WMI / DCOM
  - RDP
- Remote Execution
  - Impacket execution methods
  - PowerShell remoting
  - Scheduled task and service-based remote execution
- Credential-based Access
  - Reuse domain credentials
  - Pass-the-Hash / Pass-the-Ticket (cross-link to Authentication & Credential Attacks)
- Domain Controller Access
- Post-compromise domain operations

The underlying service protocol reference remains in Services & Ports. This section covers domain-context remote access and attack paths. Network tunneling and pivoting mechanics remain in Internal Network.

## 4. Important classification rules

### LDAP service vs AD directory enumeration
- LDAP protocol, ports, generic bind behavior and service identification: Services & Ports → LDAP.
- Querying AD users, groups, computers, OUs, SPNs and domain relationships: Active Directory → Directory Object Enumeration.
- LDAP query syntax and filters should be taught in the AD topic when used for domain object discovery, with a link to the generic LDAP reference.

### Kerberos service vs AD Kerberos attacks
- Generic Kerberos protocol and service/port facts: Services & Ports → Kerberos.
- Domain ticket attacks, SPNs, delegation, ticket operations and AD authentication behavior: Active Directory.

### Local Windows vs domain identity
- Local SAM users/groups, local tokens and local permissions: Host Security → Windows.
- Domain users/groups, domain security groups, domain ACLs and domain authentication: Active Directory.

### Service access vs lateral movement
- SMB protocol and share enumeration: Services & Ports → SMB.
- Domain-context remote execution and access paths using SMB/WinRM/WMI: Active Directory.
- Tunnels, routes and proxy chains to reach the target: Internal Network.

### Credentials and attack paths
Credential discovery may appear in multiple contexts, but canonical ownership follows the credential system:
- local Windows credential stores: Host Security;
- domain tickets, hashes, gMSA/LAPS and domain credential exposure: Active Directory;
- remote network access and pivot credentials: Internal Network where the primary topic is pathing.

## 5. Execution context and command presentation

AD topics may contain commands from multiple execution environments:

- Windows-native CMD / PowerShell / RSAT / ADUC / ADSI tools where relevant;
- Linux clients such as ldapsearch and Kerberos utilities;
- external tools such as NetExec, Impacket, BloodHound, Rubeus and Certipy.

Keep commands in the AD topic where they answer the AD testing question. Label context only when it changes applicability:
- execution platform/location;
- target domain/DC/service;
- authentication state and required privileges;
- protocol used;
- tool link to the canonical Tools page.

Do not split an AD topic into separate Windows and Linux articles merely because commands run on different platforms. Do not force a Local/Remote split if it does not improve lookup.

## 6. Source-informed structure decisions

### HackTricks

Its current SUMMARY places Active Directory Methodology under Windows hardening and includes ACL/ACE abuse, AD CS, AD DNS, ADWS, AS-REP roasting, BloodHound, delegation, DCSync, Kerberos authentication, Kerberoasting, LAPS, MSSQL AD abuse, LDAP signing/channel binding, Pass-the-Ticket, password spraying, privileged groups, RBCD, security descriptors, SID History, Golden/Silver tickets and related topics. It then has separate NTLM, Lateral Movement and Windows Credential Theft sections.

SECINDEX adaptation:
- Keep these substantive topic areas, but group them by the user's retrieval question.
- Do not copy the current split across several top-level HackTricks folders if it makes a user search across multiple places.
- Keep protocol-level SMB/LDAP/Kerberos references in Services & Ports and link them.

Source: https://github.com/HackTricks-wiki/hacktricks/blob/master/src/SUMMARY.md

### InternalAllTheThings

Its current repository has an AD-focused Markdown collection including:
- AD DS enumeration, groups and ACL/ACE;
- Group Policy Objects and integrated DNS;
- AD CS and ESC families;
- AS-REP roasting, Kerberoasting and Timeroasting;
- Kerberos delegation and tickets;
- NTLM capture, Pass-the-Hash and relay;
- coercion and relay;
- LAPS, gMSA, dMSA, GPP and other credential sources;
- trusts, SID History and ticket abuse;
- SCCM/MECM, PXE and other enterprise infrastructure.

SECINDEX adaptation:
- Use it as a substantial GitHub-only technical source for Chinese topic research.
- Preserve useful command detail and prerequisites.
- Reorganize into object enumeration, authentication/credentials, permissions/attack paths, domain services/policy, trusts and domain access.
- Do not mirror its file tree.

Source: https://github.com/swisskyrepo/InternalAllTheThings/tree/main/docs/active-directory

### The Hacker Recipes

Its current source tree separates AD reconnaissance (including BloodHound and enum4linux), movement topics (Kerberos, NTLM, DACL, AD CS, trusts), credential dumping and persistence. Under Kerberos it further groups roasting, delegation, forged tickets, pass-the operations and principal confusion. AD CS and DACL have their own topic collections and supporting diagrams.

SECINDEX adaptation:
- Borrow the practice of keeping a technique's prerequisites, relationships, operation and consequences together.
- Use its focused diagrams where they clarify complex relationships, but create original diagrams for SECINDEX.
- Do not adopt its Recon / Movement / Persistence folder structure as the SECINDEX sidebar.

Source: https://github.com/The-Hacker-Recipes/The-Hacker-Recipes/tree/main/docs/src/ad

### Microsoft Learn

Use Microsoft documentation as the authority for AD DS concepts, LDAP behavior, Kerberos, Group Policy, AD CS, trust and Windows administration. Community cheatsheets are discovery and practical-workflow sources, not final authority for platform semantics.

Source: https://learn.microsoft.com/windows-server/identity/

## 7. Initial standalone topic candidates

### First wave
- Domain and Domain Controller Discovery
- AD DNS and Service Location
- AD User Enumeration
- AD Group Enumeration
- Computer Account Enumeration
- LDAP Queries and Filters for AD
- BloodHound Collection and Analysis
- Kerberos Enumeration
- AS-REP Roasting
- Kerberoasting
- NTLM Enumeration and Relay Fundamentals
- Password Spraying
- AD ACL / ACE Enumeration and Abuse
- Kerberos Delegation
- GPO Enumeration and Security Review
- AD CS Enumeration and Common Misconfigurations
- Domain Trust Enumeration
- Domain Remote Access and Execution

### Later wave
- DCSync and replication rights
- Shadow Credentials
- LAPS / Windows LAPS
- gMSA / dMSA
- GPP credential exposure
- SID History attacks
- Golden / Silver / Diamond / Sapphire tickets
- SCCM / MECM
- ADWS
- RODC-specific scenarios
- Specialized AD CS ESC cases
- Domain controller persistence and specialized post-compromise techniques

These are candidate pages, not completed content. Related sub-techniques may remain sections of a broader page until their independent lookup value justifies separate pages.

## 8. Review checklist

- [ ] Can a user find domain discovery without first knowing LDAP or Kerberos?
- [ ] Are directory objects separated from authentication mechanisms?
- [ ] Are credential sources separated from ticket/relay attack techniques where that improves lookup?
- [ ] Are ACL/ACE and delegation grouped around privilege relationships and attack paths?
- [ ] Are GPO and AD CS independently discoverable?
- [ ] Are trusts discoverable without mixing them into generic domain discovery?
- [ ] Are AD remote access paths separated from network pivoting mechanics?
- [ ] Are SMB/LDAP/Kerberos generic service topics linked rather than duplicated?
- [ ] Do commands from Windows and Linux appear together when they answer the same AD task?
- [ ] Does each proposed page have independent retrieval value?

## 9. Status

v2 is a source-informed retrieval taxonomy proposal. It intentionally reorganizes upstream material rather than copying its directory structure. Final approval should follow review of the first-wave page boundaries and cross-domain ownership.
