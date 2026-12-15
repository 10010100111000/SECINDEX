# Internal Network Coverage Priorities

Status: proposed first-pass priorities for the retrieval taxonomy in internal-network.md. Priority reflects general pentest lookup value, not severity.

## Core — first content batch

### Network & Host Discovery
- Network interface and address enumeration
- Route and gateway discovery
- ARP / neighbor discovery
- Host discovery and subnet sweeps
- Basic network topology mapping

### Network Reachability & Segmentation
- Host and port reachability checks
- Routing and return-path validation
- Firewall/ACL filtering checks
- Egress restrictions
- Network segmentation validation

### Pivoting & Network Tunneling
- Pivoting fundamentals
- SSH tunneling
- Chisel
- Ligolo-ng
- Single-hop and multi-hop routing

### Port Forwarding & Proxies
- Local and remote port forwarding
- Dynamic forwarding
- SOCKS proxy
- Proxychains
- Proxy configuration for common clients
- Proxy chaining basics

### Traffic Path Validation & Troubleshooting
- Validate routes and egress interface
- Validate TCP reachability through a tunnel
- DNS resolution through a proxy/tunnel
- Tunnel session and connectivity troubleshooting

## Extended — second wave

- IPv6 internal discovery
- UDP reachability through tunnels
- Reverse dynamic forwarding
- HTTP CONNECT proxying
- Advanced proxy chaining
- Asymmetric routing
- MTU/MSS and fragmentation issues
- Multi-hop DNS and name resolution
- Specialized HTTP/WebSocket tunnels
- NAC and network access control discovery

## Specialized

- Complex multi-segment enterprise topology analysis
- Advanced routing protocol abuse
- Specialized OT/ICS network discovery (if not covered by a dedicated future domain)
- Deep packet-level tunnel analysis
- Vendor-specific network access appliances

## Keep in other domains

- SMB/LDAP/SSH/HTTP service enumeration and exploitation: Services & Ports.
- AD domain remote execution and domain lateral movement: Active Directory.
- Local host enumeration and local privilege escalation: Host Security.
- Full Nmap, tcpdump, Wireshark, Chisel, Ligolo-ng and Proxychains option references: Tools.

## Promotion/demotion

Create a dedicated page when the task has a distinct network setup, decision path or troubleshooting need. Keep tool-specific options in Tools and link them from the technique page.
