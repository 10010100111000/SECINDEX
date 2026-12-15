# Cross-Domain Boundary Review

Status: **reviewed working baseline**. Use this document when deciding where a new topic belongs or when reviewing duplicate content.

## 1. Classification rule

Choose the canonical domain by answering:

1. What is the target object or system being tested?
2. What is the actual testing objective?
3. Which page would a user naturally expect after discovering that target?

Do **not** classify by the operating system where a command runs, the tool used, or whether the target happens to be inside a corporate network.

## 2. Domain boundary matrix

| User task / target | Canonical home | Related links |
|---|---|---|
| Find live hosts, routes, subnets and network boundaries | Internal Network | Services & Ports for discovered services |
| Identify and enumerate SMB | Services & Ports → SMB | AD for domain-specific identities/operations |
| Query generic LDAP service behavior/bind | Services & Ports → LDAP | AD for directory object queries |
| Enumerate AD users/groups/computers/OUs/SPNs | Active Directory | LDAP service reference |
| Understand Kerberos service/port behavior | Services & Ports → Kerberos | AD for tickets, roasting, delegation and domain auth |
| Enumerate local Linux users/processes/services | Host Security → Linux | Services & Ports if a network service is exposed |
| Enumerate local Windows users/processes/services/tokens | Host Security → Windows | AD for domain objects and domain rights |
| Test web application routes, sessions, access control, injection and APIs | Web Security | Tools for Burp/sqlmap/etc. |
| Establish SSH/Chisel/Ligolo tunnel or SOCKS proxy to reach a subnet | Internal Network | Tools for full tool syntax |
| Perform AD-context remote execution using domain identity | Active Directory | Internal Network for path/tunnel mechanics |
| Perform service-specific remote access/exploitation | Relevant Services & Ports page | Host/AD if follow-on target context changes |
| Find complete external-tool options and commands | Tools | Link from all technical topics |
| Use native PowerShell/CMD/Linux commands in a testing procedure | The topic being tested | No separate OS command domain |

## 3. Boundary cases to enforce

### SMB
- Port/service discovery, anonymous access, share enumeration, SMB authentication and SMB-specific weaknesses: Services & Ports → SMB.
- AD domain user/group/object enumeration over LDAP: Active Directory, even if the command runs from Linux.
- Domain-context remote execution: Active Directory; SMB protocol details link to SMB.
- Local Windows service/process inspection: Host Security.

### LDAP
- LDAP ports, service identification, bind behavior and generic LDAP protocol checks: Services & Ports → LDAP.
- AD users/groups/computers/OUs/SPNs and domain LDAP filters: Active Directory.
- Do not put generic SMB/LDAP enumeration under Host Security simply because the target is Windows.

### Kerberos and NTLM
- Generic protocol facts and service identification: Services & Ports.
- AD authentication behavior, tickets, roasting, delegation, relay and domain credential attacks: Active Directory.
- Local Windows logon sessions and local credential stores: Host Security.

### Windows local vs domain
- Local SAM accounts, local groups, local tokens, local services and local ACLs: Host Security.
- Domain identities, domain groups, domain ACLs, GPO, trusts and AD CS: Active Directory.

### Network discovery vs service enumeration
- Live host discovery, route discovery, subnet mapping and reachability: Internal Network.
- A port scan can be shown in Internal Network when the goal is mapping reachable hosts/ports.
- Once a service is identified, its protocol-specific enumeration and testing live in Services & Ports.
- Link rather than duplicate the service testing procedure.

### Pivoting vs lateral movement
- Network path creation (routes, tunnels, proxies, port forwarding): Internal Network.
- Credential/identity-based movement and domain remote execution: Active Directory or the relevant host/service topic.
- A lateral movement technique may depend on a pivot; link both topics without merging their content.

### SOCKS
- Generic SOCKS protocol facts or a SOCKS listener discovered as a network service: Services & Ports if meaningful service-testing content exists.
- Creating/using a SOCKS proxy to access hidden networks: Internal Network.
- Proxychains/Chisel/Ligolo command options: Tools, with task commands shown in Internal Network.

### AD Sites and Subnets
- AD Sites and Services objects and their mapping to subnets: Active Directory.
- Actual interface, route, gateway, subnet and reachability discovery: Internal Network.
- Comparing configured AD sites/subnets with observed network topology is a cross-link task, not duplicate content.

## 4. Execution-context metadata

Execution context is orthogonal to content ownership. Where useful, a command may identify:
- execution platform (Linux/Windows/macOS);
- execution location (attacker/target/pivot/admin host);
- target platform;
- target service/protocol;
- access requirement;
- operation;
- connection direction.

These are optional command-level labels. Do not make “local” and “remote” separate articles unless there is a real independent lookup need.

## 5. Duplicate-content policy

- One canonical article per topic.
- Other pages may link to it or surface it in metadata-driven indexes.
- Do not copy the same command sequence into multiple domains; use a short context note and link to the canonical procedure.
- Commands may appear in a second context only when their purpose or prerequisites materially differ.
- Tool option references are canonical in Tools, but practical commands remain visible in technical articles.

## 6. Review examples

A proposed new page passes boundary review only if:
- its target/objective has a clear canonical domain;
- it does not duplicate an existing topic;
- cross-domain dependencies are links, not copied chapters;
- command execution platform is not mistaken for content ownership;
- a user can predict where to find it from the target or task name.
