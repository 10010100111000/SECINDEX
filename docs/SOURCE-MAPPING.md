# Source Mapping & Research Policy

This document records upstream references for coverage, taxonomy and technical verification. It does not authorize copying their prose or code.

## Primary mapping

| SECINDEX domain | References | Use |
|---|---|---|
| Services & Ports | HackTricks, Nmap Reference Guide, protocol/vendor documentation | Discover service topics; verify port/protocol behavior and scan commands |
| Web Security | PortSwigger Web Security Academy, OWASP WSTG, HackTricks | Vulnerability coverage, testing boundaries and practical methods |
| Linux Host Security | HackTricks, GTFOBins, Linux man-pages, vendor documentation | Enumeration, local privilege boundaries and binary behavior |
| Windows Host Security | HackTricks, LOLBAS, Microsoft Learn | Host enumeration and Windows security mechanisms |
| Active Directory | HackTricks, Microsoft Learn, Impacket, NetExec, Certipy docs | AD object, authentication, permission and tool coverage |
| Internal Network | HackTricks, Ligolo-ng, Chisel, Proxychains docs | Routing, tunneling, proxying, reachability and pivoting |
| Tools | Official documentation and maintained upstream repositories | Verify syntax, options, versions and supported features |

## Reference projects

### HackTricks
https://book.hacktricks.wiki/

Use for breadth across services, Web, Linux, Windows, AD and internal network. Treat its navigation as a discovery source, not a taxonomy to reproduce.

### PortSwigger Web Security Academy
https://portswigger.net/web-security/
https://portswigger.net/web-security/all-topics

Use as a major Web vulnerability and testing-topic reference. Its topic coverage includes server-side and client-side topics, authentication, access control, business logic, APIs and emerging areas. Re-check its live topic list during Web reviews.

### OWASP Web Security Testing Guide
https://owasp.org/www-project-web-security-testing-guide/

Use to check Web testing coverage. Adapt it for quick lookup rather than copying its document hierarchy.

### GTFOBins
https://gtfobins.github.io/

Use for Unix executable/function/context indexing: shell, file read/write, upload/download, privilege escalation and contexts such as sudo, SUID and capabilities. Its key design lesson is that one executable can expose multiple functions and contexts.

### LOLBAS
https://lolbas-project.github.io/

Use for Windows living-off-the-land binaries, scripts and libraries. Link entries to Windows host techniques without duplicating canonical content.

### PayloadsAllTheThings
https://github.com/swisskyrepo/PayloadsAllTheThings

Use as a discovery reference for payload families and Web exploitation topics. Payload taxonomy is not yet approved.

### WADComs
https://wadcoms.github.io/

Use as a reference for context-driven command discovery, especially Windows and AD operations. Do not constrain SECINDEX to its platform scope.

### Nmap
https://nmap.org/book/man.html
https://nmap.org/book/man-version-detection.html

Use official references for scan behavior, service/version detection, options and NSE.

### Microsoft Learn
https://learn.microsoft.com/

Use for authoritative Windows and Active Directory behavior, protocol concepts, security features and administrative tools.

## Source use and licensing

1. Prefer original Chinese explanations and independently authored quick-reference material.
2. Verify commands against official documentation or maintained upstream repositories.
3. Record upstream URLs and, where useful, version or retrieval date in article metadata.
4. Do not copy large portions of upstream prose, screenshots, diagrams or code without confirming license compatibility and attribution requirements.
5. Public availability does not mean public domain.
6. If an upstream source is ambiguous or stale, mark it for review rather than silently presenting it as verified.

## Verification status

Use explicit statuses in metadata or review notes:

- unverified: outline only; commands/claims not checked.
- source-checked: checked against a named authoritative source.
- tested: command/procedure executed in a suitable environment.
- version-sensitive: behavior depends on tool, OS or service version; record the relevant version.

Never label a command tested if it was only copied from a reference.


## Broader public cheatsheet catalog

See [PUBLIC-CHEATSHEET-CATALOG.md](PUBLIC-CHEATSHEET-CATALOG.md) for a wider research inventory, including GitHub-only references, specialist projects, source-quality tiers and reuse rules. In particular, SECINDEX should link to excellent dedicated references such as GTFOBins and LOLBAS rather than recreate them.
