# SECINDEX

Penetration Testing Quick Reference & Knowledge Navigation

SECINDEX is a Chinese-first, desktop-first penetration-testing reference system inspired by the practical breadth of HackTricks. Its purpose is to reorganize substantial public security knowledge into a more reliable and efficient Chinese retrieval experience.

- Content: Markdown / MDX
- Framework: Fumadocs
- Data: file-based content and frontmatter; no database planned
- Language: Simplified Chinese with standard English technical terms
- UX: direct name indexes for experienced users, practical task categories for discovery, concise but technically substantive reference pages

## Product boundary

The domains **Services & Ports, Web Security, Host Security, Active Directory and Internal Network** are penetration-testing knowledge references. They explain how to enumerate, test, validate, exploit and continue an authorized assessment.

The **Tools** domain is different: it is the external security-tool command and parameter reference (Nmap, Burp Suite, NetExec, Impacket, etc.).

This does not mean commands from external tools belong only in Tools. Relevant external-tool commands must also appear in context inside service, Web, host, AD and internal-network articles. Link the tool name to its canonical Tools page for broader command and option lookup.

Operating-system-native commands (Linux utilities, CMD, PowerShell and built-in Windows tools) are included directly in the relevant testing topics. SECINDEX does not need a separate generic OS command manual.

## Current top-level navigation baseline

1. Services & Ports — network service penetration-testing reference
2. Web Security — Web application and API penetration-testing reference
3. Host Security — Linux and Windows host penetration-testing reference
4. Active Directory — domain environment penetration-testing reference
5. Internal Network — internal network penetration-testing reference
6. Tools — external security-tool command reference
7. Payloads — not yet designed
8. Decision Trees — not yet designed

Payloads and Decision Trees remain intentionally open until their user tasks and information models are agreed.

## Design principles

The detailed reference model is documented in [UX & Retrieval Model](docs/UX-AND-RETRIEVAL-MODEL.md).

1. Fast lookup first; avoid promotional homepages and verbose descriptions.
2. Support both known-name lookup and guided task/category discovery.
3. Left navigation is a retrieval taxonomy; right TOC is the current article outline.
4. Methodology informs how content is connected but does not force every sidebar into a linear course.
5. One canonical article can be linked from multiple indexes.
6. Show native commands and external-tool commands in the topic where they are useful.
7. Link external tool names to their canonical Tools pages; do not hide practical commands behind a tool index.
8. Tool pages are quick references, not full manuals.
9. Preserve useful technical depth from strong references; reorganize for better retrieval rather than copying upstream navigation.
10. Verify commands and claims against authoritative documentation; distinguish source-checked from tested content.
11. Classify content by the target and testing objective, not by the OS where a command happens to execute.
12. Show native and external-tool commands in context; link external tools to their canonical Tools reference.

## Status

The repository currently contains the information-architecture and content-planning baseline. It is not yet the finished website, and listed topics are not claims of completed or technically verified content.

- [Information Architecture](docs/INFORMATION-ARCHITECTURE.md)
- [UX & Retrieval Model](docs/UX-AND-RETRIEVAL-MODEL.md)
- [Cross-Domain Boundaries](docs/CROSS-DOMAIN-BOUNDARIES.md)
- [Source Mapping](docs/SOURCE-MAPPING.md)
- [Public Cheatsheet Catalog](docs/PUBLIC-CHEATSHEET-CATALOG.md)
- [Content Standards](docs/CONTENT-STANDARDS.md)
- [Roadmap](docs/ROADMAP.md)

## License

To be decided before substantial content is published or external contributions are accepted. Upstream content remains subject to its original license.
