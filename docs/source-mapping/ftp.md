# FTP Source Mapping and Editorial Decisions

Status: source-reviewed and standards/tool-doc-checked. Commands and protocol behaviors are cross-checked against RFCs and official tool documentation; not yet runtime-tested against a live FTP server.

## Sources consulted

| Source | Contribution | How SECINDEX uses it |
|---|---|---|
| [HackIndex FTP](https://hackindex.io/services/ftp) | Phase grouping (Enumeration / Vulnerability Discovery / Exploitation) and practical checkpoint list | Adopts the phase flow and actionable checkpoints (banner, anonymous access, writable dirs, TLS, bounce, version CVEs), rewritten in Chinese without copying prose |
| [RFC 959](https://www.rfc-editor.org/rfc/rfc959) | Control/data connection model, PORT/PASV, active/passive data ports, core commands and reply codes | Protocol ground truth for command syntax, port 21/20 semantics, and interactive session formatting |
| [RFC 2389](https://www.rfc-editor.org/rfc/rfc2389) | `FEAT` command specification | Ground truth for capability discovery |
| [RFC 4217](https://www.rfc-editor.org/rfc/rfc4217) | Explicit FTPS (`AUTH TLS`), `PBSZ 0`, `PROT P`, and data connection initial Clear state | Ground truth for TLS upgrade checks and why `AUTH TLS` without `PROT P` leaves data unencrypted |
| [RFC 2577](https://www.rfc-editor.org/rfc/rfc2577) | FTP bounce and port-stealing considerations | Context for `PORT` parameter validation |
| [Nmap ftp-anon](https://nmap.org/nsedoc/scripts/ftp-anon.html) | Anonymous login check, directory listing, and `[NSE: writeable]` output format | Exact script behavior and representative output |
| [Nmap ftp-syst](https://nmap.org/nsedoc/scripts/ftp-syst.html) | `SYST` / `STAT` enumeration | Script purpose and arguments |
| [Nmap ftp-bounce](https://nmap.org/nsedoc/scripts/ftp-bounce.html) | FTP bounce check via `PORT` | Script purpose and usage |
| [CVE-2015-3306 / ProFTPD](https://www.cve.org/CVERecord?id=CVE-2015-3306) | `mod_copy` unauthenticated file copy (`SITE CPFR` / `SITE CPTO`) | Included as a conditional version/module check, not a universal FTP flaw |

## Editorial decisions

1. **Separate FTP/FTPS from SFTP**: SFTP is an SSH subsystem (TCP/22) and shares no wire protocol with FTP; cross-linked to `/docs/services/remote-access/ssh`.
2. **Interactive command quick-reference in Enumeration**: Covers capability discovery (`FEAT`, `SYST`, `STAT`), authentication/TLS (`AUTH TLS`, `USER`, `PASS`, `PBSZ 0`, `PROT P`), directory navigation, and marks state-changing commands (`STOR`, `APPE`, `DELE`, `MKD`, `RMD`, `RNFR`/`RNTO`) clearly.
3. **No generic Post-Exploitation padding**: Ends at Vulnerability Discovery & configuration checks + tool links per `AGENTS.md`.
4. **Explicit TLS check detail**: Highlights RFC 4217 Section 9 (`PROT P` requirement) rather than treating `AUTH TLS` alone as full encryption.

## Verification status

- Source comparison: completed.
- Protocol semantics: cross-checked against RFC 959, RFC 2389, RFC 4217, RFC 2577.
- Nmap NSE scripts: checked against official NSEDoc pages.
- Live runtime execution: not performed.
