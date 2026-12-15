# Internal Network Taxonomy

Status: draft for review.

Focus on network reachability and movement between network zones. Do not duplicate AD directory content.

## Homepage

Provide direct entry to network tasks and common tunneling/proxy tools, followed by task-based categories.

## Left navigation

- Network Discovery
  - Subnets and hosts
  - Interfaces
  - Routes
  - ARP and neighbor discovery
- Network Boundaries & Access Control
  - Firewalls
  - ACLs
  - Segmentation
  - Egress
- Service Reachability & Access Paths
  - Reachability checks
  - Port forwarding
  - Proxy access
- Tunnels & Proxies
  - SOCKS
  - SSH tunnels
  - Chisel
  - Ligolo-ng
  - Proxychains
- Lateral Network Access
  - Credential reuse
  - Remote management protocols
  - Multi-subnet access
  - Jump hosts and multi-hop paths
- Traffic Analysis
  - Packet capture
  - Protocol identification
  - Filters
  - Connection troubleshooting

## Boundaries

- AD-specific lateral movement techniques remain in Active Directory.
- This domain covers network path, reachability, routing and access mechanics.
- General service enumeration remains in Services & Ports.

## Reference alignment

- HackTricks: internal network and pivoting topic discovery.
- Ligolo-ng, Chisel and Proxychains documentation: tool-specific tunnel/proxy syntax.
- Nmap and packet-analysis documentation: discovery and traffic validation.

Review questions:
- Does each item concern network topology/access rather than host-local privilege?
- Are proxy, tunnel and port-forwarding concepts distinguishable?
- Are AD relationships linked without duplicating AD articles?
