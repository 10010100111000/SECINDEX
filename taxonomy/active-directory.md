# Active Directory Taxonomy

Status: draft for review.

AD is a standalone domain. Generic service discovery remains in Services & Ports; AD-specific object enumeration and domain attack paths live here.

## Homepage

- Direct name index for major AD technologies and attack concepts.
- Browse-by-domain-task section for learners.
- Do not present AD as merely a Windows host subsection.

## Left navigation

- Domain Discovery & Fundamentals
  - Domain, forest and DC discovery
  - DNS and domain service location
  - Domain and forest structure
  - Trust relationships
- Directory Object Enumeration
  - Users
  - Groups
  - Computer accounts
  - OUs and containers
  - LDAP queries
- Authentication Protocols
  - Kerberos
  - NTLM
  - LDAP authentication
  - Netlogon / secure channel
- Credentials & Tickets
  - AS-REP Roasting
  - Kerberoasting
  - Ticket operations
  - Keys and hashes
- Permissions & Delegation
  - ACL
  - DACL / SACL
  - Object ownership
  - Delegation
  - RBCD
- Group Policy & Certificate Services
  - GPO
  - SYSVOL
  - AD CS
  - Certificate templates and permissions
- Domain Access & Lateral Movement
  - Remote management
  - Credential reuse
  - Remote execution
  - Attack-path analysis

## Reference alignment

- HackTricks: AD enumeration and attack-topic discovery.
- Microsoft Learn: authoritative AD DS, Kerberos, LDAP, Group Policy and AD CS behavior.
- Impacket, NetExec, BloodHound, Certipy and Rubeus documentation: tool syntax and implementation-specific behavior.

Review questions:
- Are protocol fundamentals separated from AD-specific attack scenarios?
- Are directory objects, authentication and authorization relationships distinguishable?
- Are GPO and AD CS represented as separate technical areas?
- Does the taxonomy avoid treating every attack technique as a separate top-level group?
