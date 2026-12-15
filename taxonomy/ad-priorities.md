# Active Directory Coverage Priorities

Status: proposed content priority for the retrieval taxonomy in active-directory.md. Priority is based on general AD assessment value and lookup demand, not severity.

## Core — first content batch

### Domain and directory discovery
- Domain and Domain Controller discovery
- DNS and service location
- Users, groups and computer accounts
- LDAP queries and filters
- OU and domain structure
- BloodHound collection and basic path analysis

### Authentication and credentials
- Kerberos enumeration and ticket concepts
- AS-REP Roasting
- Kerberoasting
- NTLM authentication and relay fundamentals
- Password spraying and lockout considerations
- Credential reuse
- LAPS / gMSA basics

### Permissions and attack paths
- ACL / ACE enumeration
- Effective rights and privileged groups
- Kerberos delegation (unconstrained, constrained, RBCD)
- Attack-path analysis and validation

### Domain services and policy
- GPO enumeration and security review
- AD CS enumeration and common misconfigurations
- AD-integrated DNS

### Trust and domain access
- Domain/forest trust enumeration
- SMB/WinRM/WMI domain-context remote access
- Remote execution fundamentals

## Extended — second wave

- Shadow Credentials
- DCSync and replication rights
- GPP credential exposure
- dMSA
- DSRM credentials
- SID History
- Golden/Silver/Diamond/Sapphire ticket variants
- ADWS
- RODC scenarios
- SCCM/MECM
- Certificate mapping edge cases
- Advanced NTLM coercion/relay combinations
- Cross-forest attack paths and trust ticket operations

## Specialized

- Individual AD CVEs and version-specific exploitation
- Specialized persistence and stealth techniques
- Highly specific enterprise products and management systems
- Deep protocol implementation internals that do not improve practical lookup

## Keep in other domains

- Generic LDAP service discovery and bind behavior: Services & Ports → LDAP.
- Generic Kerberos service and port reference: Services & Ports → Kerberos.
- SMB share enumeration and protocol testing: Services & Ports → SMB.
- Local Windows account/token/service checks: Host Security → Windows.
- Network pivoting, routing and tunnels: Internal Network.

## Priority adjustment

Promote a topic when it is repeatedly encountered, has a distinct reusable workflow and has reliable technical references. Keep a technique as a section when it is a narrow variant of a broader attack and users are more likely to search for the parent concept.
