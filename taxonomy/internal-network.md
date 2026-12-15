# Internal Network Taxonomy

Status: **reviewed draft v2 — retrieval-first**. This is SECINDEX's own internal-network penetration-testing reference structure. It uses upstream material for coverage discovery, but does not copy HackTricks, InternalAllTheThings or The Hacker Recipes folder structures.

## 1. Scope and content ownership

Internal Network covers understanding and navigating network environments beyond the tester's current directly reachable segment. It focuses on network discovery, topology, reachability, segmentation, pivoting, tunnels, proxies and traffic-path validation.

Boundaries:
- Network service identification, protocol enumeration and service-specific exploitation: **Services & Ports**.
- AD domain objects, domain authentication, AD-specific remote execution and domain attack paths: **Active Directory**.
- Local host information, local permissions and local privilege escalation: **Host Security**.
- External security tool command/option reference: **Tools**. Relevant commands still appear in Internal Network topics.
- Web application vulnerabilities and HTTP application behavior: **Web Security**.

Being “inside a corporate network” does not automatically make a topic Internal Network. Classify by the actual test objective:
- Enumerate SMB shares → Services & Ports → SMB.
- Analyze AD domain trust or Kerberos delegation → Active Directory.
- Determine routes and discover another subnet → Internal Network.
- Establish a SOCKS tunnel through a controlled host → Internal Network.
- Use credentials for domain remote execution → Active Directory, with network-path links where relevant.

## 2. Homepage

The homepage should answer: **“I have access to an internal network or a foothold. How do I discover reachable systems and reach the networks/services I need to test?”**

Recommended layout:
1. A compact direct index: host discovery, subnet discovery, route inspection, network interfaces, port forwarding, SOCKS, SSH tunneling, Chisel, Ligolo-ng, Proxychains.
2. A task-based browse area for users who do not know the technique name.
3. A concise network-pivoting overview diagram showing attacker, foothold/pivot host, reachable subnet and target service.
4. Cross-links to Services & Ports, Host Security and Active Directory.

Do not make the homepage a list of every tunneling tool with descriptions. Tool names link to Tools; network tasks remain the primary content.

## 3. Proposed left navigation

### A. Network & Host Discovery
- Identify local network context
  - Interfaces and addresses
  - Routes and routing tables
  - ARP / neighbor tables
  - DNS configuration and search domains
- Discover hosts and subnets
  - Host discovery and sweep
  - ARP-based discovery
  - ICMP and TCP-based discovery
  - UDP-based discovery where appropriate
  - IPv4 and IPv6 discovery
- Discover network topology
  - Identify gateways and next hops
  - Map reachable subnets
  - Identify multi-homed hosts
  - Infer network segments from observed reachability
- Discover network services (link to Services & Ports for actual service enumeration)

### B. Network Reachability & Segmentation
- Test host and port reachability
- Understand routing and return paths
- Identify network boundaries and filtering
- Firewall and ACL behavior
- Egress restrictions
- Segmentation and isolation checks
- DNS and name-resolution reachability
- Validate access from different network positions

Keep this focused on network path and access decisions. Detailed firewall product exploitation or service vulnerabilities belong in their respective domains.

### C. Pivoting & Network Tunneling
- Pivoting concepts and topology
- Single-hop and multi-hop pivoting
- Forward and reverse connections
- SSH tunneling
- Chisel
- Ligolo-ng
- Other tunnel implementations when they add distinct capabilities
- Routing traffic through a pivot interface
- TUN-based routing versus application-level proxying
- Tunnel stability, session management and troubleshooting

Tool-specific option catalogs remain in Tools. This topic explains the network setup and how to use it to reach target networks.

### D. Port Forwarding & Proxies
- Local port forwarding
- Remote port forwarding
- Dynamic port forwarding
- Reverse dynamic forwarding
- SOCKS4 / SOCKS4a / SOCKS5
- HTTP CONNECT proxies
- Proxychains and application proxy configuration
- Proxy chaining
- DNS through proxies
- UDP and non-TCP limitations
- Bind addresses, listener exposure and firewall considerations

Port forwarding and SOCKS are related but not identical. Port forwarding exposes or relays selected endpoints; dynamic proxying routes application connections through a proxy. Keep them separately discoverable and cross-link them.

### E. Traffic Path Validation & Troubleshooting
- Verify routes and selected egress interfaces
- Test DNS resolution through a tunnel/proxy
- Verify TCP/UDP reachability
- Diagnose asymmetric routing and return-path failures
- Diagnose MTU / MSS and fragmentation problems
- Check tunnel connectivity and session state
- Capture and inspect traffic along a path
- Distinguish proxy/application limitations from network filtering

Packet capture fundamentals and protocol-specific analysis can link to the relevant Tools or Services pages. This category is for validating the network path, not a duplicate general Wireshark manual.

## 4. Important classification decisions

### Network discovery vs service enumeration
- Finding live hosts, subnets, interfaces and routes: Internal Network.
- Finding open ports is a network discovery step; the scan command may be shown here when used to map reachability.
- Identifying and enumerating a discovered SMB/LDAP/SSH/HTTP service: Services & Ports.
- Internal Network may link to service pages, but should not duplicate their enumeration procedures.

### Pivoting vs lateral movement
- Pivoting is about using a host or network path to reach otherwise inaccessible networks or services.
- Lateral movement is about using access, credentials or execution mechanisms to move between systems.
- AD-specific lateral movement and domain remote execution belong in Active Directory.
- Network tunneling and routing that make a destination reachable belong here.
- Non-AD lateral movement may be covered in the relevant service/host topic; do not use Internal Network as a catch-all for every remote execution technique.

### Port forwarding vs SOCKS
- Port forwarding relays one or more specified listening/destination port pairs.
- SOCKS provides a proxy interface through which compatible applications can initiate connections.
- Dynamic forwarding commonly provides SOCKS-style access.
- Reverse forwarding changes which side initiates/hosts the listener.
- The exact support for TCP, UDP, DNS and chaining depends on the implementation; record those limits per technique/tool rather than making blanket claims.

### Proxy vs tunnel vs route
- A proxy is an application-facing intermediary.
- A tunnel carries traffic through an encapsulated or relayed connection.
- A route determines where packets for a destination network are sent.
- Some tools provide multiple models; do not treat these terms as synonyms.

### Traffic analysis
- General packet-capture commands and Wireshark/tcpdump option references belong in Tools.
- Network-path troubleshooting and what to verify belong here.
- Protocol-specific analysis belongs in Services & Ports or the relevant protocol page.

## 5. Execution context and command presentation

Internal Network topics may contain commands executed on:
- the attacker workstation;
- a compromised/pivot host;
- an administrative jump host;
- a destination host when validating a route or listener.

Do not create separate articles merely because a command runs on Linux or Windows. Annotate execution context only when it changes the setup or expected result.

Where useful, command metadata can include:
- execution platform;
- execution location (attacker, pivot, target);
- target subnet/host/service;
- connection direction (forward/reverse);
- transport (TCP/UDP);
- authentication or privilege prerequisite;
- tool link.

Show commands in the task page where they are needed. Link Chisel, Ligolo-ng, SSH, Proxychains and other external tools to their canonical Tools pages.

## 6. Source-informed structure decisions

### HackTricks

The current HackTricks navigation has a dedicated “Tunneling and Port Forwarding” topic. It also includes SOCKS as a network service topic and keeps Windows lateral movement in its Windows/AD-related material.

SECINDEX adaptation:
- Keep network tunneling and port-forwarding discoverable as core network-access topics.
- Keep protocol/service enumeration in Services & Ports.
- Keep AD-specific remote execution and domain lateral movement in Active Directory.
- Do not treat all remote execution as pivoting.

Source: https://github.com/HackTricks-wiki/hacktricks/blob/master/src/SUMMARY.md

### InternalAllTheThings

The repository separates:
- docs/cheatsheets/network-discovery.md;
- docs/redteam/pivoting/network-pivoting-techniques.md;
- docs/redteam/pivoting/network-pivoting-tools.md.

The network-discovery note combines interface/neighbor information, DHCP/DNS/NBT-NS/mDNS discovery, ARP and host discovery, and port scanning. Its pivoting notes distinguish SOCKS proxy use from port forwarding and include proxychains, SSH, Netsh, Chisel, Ligolo-ng and other tools.

SECINDEX adaptation:
- Keep network discovery as a user-facing task group.
- Distinguish the technique (pivoting/proxy/forwarding) from the tool catalog.
- Do not reproduce the upstream tool comparison table as the main navigation.

Sources:
- https://github.com/swisskyrepo/InternalAllTheThings/blob/main/docs/cheatsheets/network-discovery.md
- https://github.com/swisskyrepo/InternalAllTheThings/blob/main/docs/redteam/pivoting/network-pivoting-techniques.md
- https://github.com/swisskyrepo/InternalAllTheThings/blob/main/docs/redteam/pivoting/network-pivoting-tools.md

### The Hacker Recipes

The current source tree has a dedicated infrastructure/pivoting section, including separate port-forwarding and socks-proxy pages. The port-forwarding article distinguishes local, remote and dynamic forwarding, and shows SSH, Chisel, Meterpreter and other approaches. The SOCKS article explains proxy use, dynamic/reverse dynamic forwarding, client configuration and chaining.

SECINDEX adaptation:
- Preserve the conceptual distinction between port forwarding and SOCKS.
- Keep practical setup and usage in the same topic, with technique-specific sections.
- Use diagrams to explain chained paths; create original diagrams for SECINDEX.
- Do not copy the upstream folder layout or assume every listed tool deserves a separate article.

Sources:
- https://github.com/The-Hacker-Recipes/The-Hacker-Recipes/blob/main/docs/src/infra/pivoting/port-forwarding.md
- https://github.com/The-Hacker-Recipes/The-Hacker-Recipes/blob/main/docs/src/infra/pivoting/socks-proxy.md

## 7. Initial standalone topic candidates

### First wave
- Internal Network Discovery
- Host Discovery and Network Sweeps
- Interface, Route and Neighbor Enumeration
- Network Segmentation and Reachability Testing
- Pivoting Fundamentals
- SSH Tunneling
- Port Forwarding (Local / Remote)
- SOCKS Proxy and Proxychains
- Chisel
- Ligolo-ng
- Multi-hop Pivoting
- Tunnel and Proxy Troubleshooting

### Later wave
- IPv6 internal network discovery
- UDP reachability through tunnels
- DNS over proxy/tunnel
- Asymmetric routing and complex return paths
- MTU/MSS troubleshooting
- Advanced proxy chaining
- Specialized tunneling over HTTP/WebSocket
- Network access control and NAC-related discovery

Tool-specific full command references remain in Tools. Some techniques (SSH tunneling, Chisel, Ligolo-ng) may be grouped in one article initially and split only if independent lookup needs justify it.

## 8. Review checklist

- [ ] Can a user distinguish host discovery from service enumeration?
- [ ] Are routes, interfaces, neighbors and reachable subnets easy to find?
- [ ] Are network reachability and segmentation checks distinct from service vulnerabilities?
- [ ] Are pivoting, tunneling, port forwarding and SOCKS clearly distinguished?
- [ ] Is lateral movement kept separate from network pivoting?
- [ ] Are AD-specific remote execution paths kept in Active Directory?
- [ ] Are tool commands shown in context and linked to Tools?
- [ ] Does the content explain where commands run (attacker/pivot/target) when that matters?
- [ ] Does every proposed page answer a concrete retrieval need?

## 9. Status

v2 is a source-informed retrieval taxonomy proposal. It separates network discovery, reachability/segmentation, pivoting/tunneling, forwarding/proxies and path troubleshooting. It intentionally does not absorb service enumeration or AD lateral movement.
