# Navigation Lookup Test

Status: first-pass validation against current taxonomy drafts. This validates information architecture destinations, not the technical correctness or completeness of future article content.

| Lookup question | Expected canonical destination | Result |
|---|---|---|
| I found TCP/445; where is SMB enumeration? | Services & Ports → SMB | Pass |
| I need AD users from Linux; where does that topic live? | Active Directory → Directory Object Enumeration → Users | Pass |
| I have a Windows shell; where are local user/token/service checks? | Host Security → Windows → Host Enumeration / Permissions & Security Configuration | Pass |
| I need a Kerberoasting command; where is the technique and tool reference? | Active Directory → Authentication & Credential Attacks → Kerberos; external tool page under Tools | Pass |
| I need to enumerate a local Windows service and its permissions. | Host Security → Windows → Host Enumeration / Permissions & Security Configuration | Pass |
| I need to scan a reachable subnet through a pivot. | Internal Network → Network & Host Discovery; route/tunnel setup under Pivoting & Network Tunneling | Pass |
| I need to establish a SOCKS proxy or local port forward. | Internal Network → Port Forwarding & Proxies | Pass |
| I need the complete NetExec or Nmap option reference. | Tools → canonical tool page | Pass |
| I found a Web login; where are authentication and session tests? | Web Security → Identity & Authentication / Authorization & Session Management | Pass |
| I know a tool name but not its task category. | Tools homepage → direct name index first, task groups below | Pass |

## Boundary checks

- SMB enumeration is not placed under Host Security merely because the target is Windows.
- AD domain object enumeration is not placed under Services & Ports merely because LDAP is used.
- Local Windows accounts and tokens are not placed under Active Directory.
- Actual subnet discovery is not placed under AD merely because AD Sites and Services contains subnet objects.
- Pivoting mechanics are not conflated with credential/identity-based lateral movement.
- Tool commands remain visible in the technical article and link to a canonical Tools reference.

## Remaining issues to resolve before prototype

1. Confirm exact Chinese labels and whether all five technical-domain homepages have the right balance of direct index vs browse navigation.
2. Review the Tools candidate inventory for scope, maintenance and duplication (e.g. tools that appear in multiple functional groups).
3. Decide whether SOCKS deserves a standalone Services & Ports page based on actual service-testing content; proxy setup and usage remain in Internal Network.
4. Decide whether service/host scan commands need cross-links or metadata rather than duplicate content.
5. Validate actual Fumadocs Page Tree depth and homepage composition using representative pages.
