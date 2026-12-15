# Initial Internal Network Page Plan

Status: proposed first batch. These are topic candidates, not authored or technically verified content.

## 1. Network & Host Discovery
- Network Interface and Address Enumeration
- Route and Gateway Enumeration
- ARP / Neighbor Discovery
- Host Discovery and Subnet Sweeps
- Network Topology Mapping

## 2. Network Reachability & Segmentation
- Host and Port Reachability Testing
- Routing and Return-Path Validation
- Firewall and ACL Filtering Checks
- Egress Filtering
- Network Segmentation Testing

## 3. Pivoting & Network Tunneling
- Pivoting Fundamentals
- SSH Tunneling
- Chisel Tunneling
- Ligolo-ng Routing and Tunnels
- Single-hop and Multi-hop Pivoting

## 4. Port Forwarding & Proxies
- Local and Remote Port Forwarding
- Dynamic Port Forwarding
- SOCKS Proxy
- Proxychains and Application Proxying
- Proxy Chaining

## 5. Traffic Path Validation & Troubleshooting
- Verify Traffic Through a Pivot
- DNS Through Proxies and Tunnels
- TCP/UDP Reachability Through Tunnels
- Tunnel and Route Troubleshooting
- Asymmetric Routing and MTU/MSS Issues (second wave)

## Authoring rules

- Keep network-path setup and validation in the technique page.
- Show commands on the attacker, pivot and target sides where relevant; label the execution location when it changes the procedure.
- Link external tool names to Tools, but keep the useful command visible in context.
- Do not duplicate service enumeration content.
- Do not put AD-specific remote execution techniques here.
- Explain the difference between routes, tunnels, proxies and port forwarding.
- Avoid separate pages for each tool if a shared technique page is more useful; split when tool-specific behavior creates a distinct lookup need.

## Acceptance checklist

- [ ] Clear network task and expected result.
- [ ] Topology and traffic direction are explicit where relevant.
- [ ] Execution location (attacker/pivot/target) is labelled where needed.
- [ ] Required privileges, listeners and reachable interfaces are stated.
- [ ] TCP/UDP and DNS limitations are documented accurately.
- [ ] Commands are verified against current official tool documentation.
- [ ] Related service, AD and host topics are linked.
- [ ] Right TOC headings describe actual setup or validation operations.
- [ ] Verification status is accurate.
