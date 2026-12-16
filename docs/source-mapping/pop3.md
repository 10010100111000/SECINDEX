# POP3 Source Mapping and Editorial Decisions

Status: first source-mapped service article. This file records which sources informed the POP3 page, what each source contributes, and where SECINDEX intentionally differs. It is not a claim that all commands have been executed against a live POP3 server.

## Sources consulted

| Source | Contribution | How SECINDEX uses it |
|---|---|---|
| [HackIndex POP3](https://hackindex.io/services/pop3) | Service page summary, phase grouping and guide separation | Borrow the useful Enumeration → Vulnerability Discovery → Exploitation progression, not its prose or exact page structure |
| [HackIndex POP3 Enumeration](https://hackindex.io/services/pop3/enumeration/pop3-enumeration) | Banner, CAPA, Nmap NSE, NTLM information, mailbox metadata and TOP examples | Cross-check enumeration coverage; explain what each operation reveals and its limitations |
| [HackIndex POP3 Weak Authentication](https://hackindex.io/services/pop3/vulnerability-discovery/pop3-weak-authentication) | STLS enforcement, cleartext AUTH and authentication policy tests | Use as a test-case checklist; do not assume every CAPA output alone proves a vulnerability |
| [HackTricks Pentesting POP](https://book.hacktricks.wiki/en/network-services-pentesting/pentesting-pop.html) | Basic Information, Enumeration, manual and automated checks, STLS and downgrade concerns | Technical cross-check and identify deeper client downgrade topics for future expansion |
| [Hackviser POP3](https://hackviser.com/tactics/pentesting/services/pop3) | Authentication testing and mailbox follow-on | Cross-check credential testing and post-authentication workflow; do not copy broad username-enumeration claims without implementation evidence |
| [Mail Server Attacks Cheat Sheet](https://github.com/HadessCS/Mail-Server-Attacks-Cheat-Sheet) | POP3/IMAP/SMTP coverage in one mail-service reference | Cross-service comparison; identify shared authentication and mail-access topics |
| [RFC 1939](https://www.rfc-editor.org/rfc/rfc1939) | POP3 states and commands, USER/PASS/APOP, STAT/LIST/RETR/DELE/RSET/QUIT | Protocol ground truth for command semantics and mailbox state changes |
| [RFC 2449](https://www.rfc-editor.org/rfc/rfc2449) | CAPA and extension mechanism | Ground truth for capability discovery |
| [RFC 2595](https://www.rfc-editor.org/rfc/rfc2595) | STLS negotiation and capability refresh after TLS | Ground truth for comparing pre-/post-TLS CAPA |
| [RFC 5034](https://www.rfc-editor.org/rfc/rfc5034) | POP3 SASL AUTH and server requirement to support disabling plaintext password mechanisms until TLS | Ground truth for TLS enforcement assessment |
| [RFC 8314](https://www.rfc-editor.org/rfc/rfc8314) | Cleartext considered obsolete; implicit TLS recommendations for mail access | Security posture context for TCP/995 |
| [RFC 4616](https://www.rfc-editor.org/rfc/rfc4616) | SASL PLAIN mechanism security properties | Avoid incorrectly treating Base64 encoding as encryption |
| [Nmap pop3-capabilities](https://nmap.org/nsedoc/scripts/pop3-capabilities.html) | Capability enumeration script | Verify script purpose and safe/discovery category |
| [Nmap pop3-ntlm-info](https://nmap.org/nsedoc/scripts/pop3-ntlm-info.html) | NTLM metadata extraction | Describe only the metadata this exchange can reveal and note server support is required |
| [Nmap pop3-brute](https://nmap.org/nsedoc/scripts/pop3-brute.html) | Credential guessing script, arguments and intrusive/brute categories | Mark as intrusive and require explicit scope, rate and lockout review |
| [Dovecot authentication settings](https://doc.dovecot.org/main/core/config/auth.html) | Server-side authentication and cleartext-auth policy | Cross-check the defensive configuration implications; implementation-specific settings are not universal POP3 behavior |

## Editorial decisions and corrections

1. **Do not claim TCP/110 is always plaintext.** It can support STLS; the important test is whether password authentication is permitted before TLS.
2. **Do not infer a finding from SASL PLAIN/LOGIN alone.** The mechanism is not encryption, but a TLS-protected session can protect it in transit.
3. **Re-run CAPA after STLS.** RFC 2595 says clients should discard cached capabilities and query again; servers may advertise different capabilities after TLS.
4. **Do not overstate USER enumeration.** RFC 1939 permits different USER responses, but observable account enumeration is implementation-dependent. Validate behavior and avoid presenting it as universal.
5. **Treat Nmap pop3-brute as intrusive.** It performs credential guessing. Do not present it as a routine safe enumeration command.
6. **Do not publish an unverified Hydra POP3S one-liner.** Hydra module names, TLS handling and port syntax should be checked against the installed version before including a reproducible command.
7. **Protect mailbox state.** DELE marks messages for deletion and a successful QUIT may commit the update. Read-only workflows should avoid DELE; RSET clears deletion marks before QUIT.
8. **Do not conflate POP3 with IMAP or SMTP.** POP3 retrieves mail, IMAP provides mailbox synchronization/access semantics, SMTP handles submission/transfer. Cross-link these topics instead of copying their procedures.

## Remaining research topics

- Client-side STLS stripping and downgrade behavior, with a clearly isolated lab procedure.
- POP3-over-TLS certificate verification and hostname validation for common clients.
- Server-specific hardening examples for Dovecot and Exchange, each labelled by product/version.
- Whether additional safe POP3 tooling beyond Nmap and OpenSSL offers meaningful quick-reference value.

## Verification status

- Source comparison: completed for the sources listed above.
- Protocol semantics: cross-checked against RFCs.
- Nmap script intent/categories: checked against official NSE documentation.
- Command execution against a live test server: not yet performed.
- Therefore the page must not be labelled runtime-tested.


## Additional implementation CVE research

The POP3 article now includes only Dovecot issues with a documented POP3 relationship or a clearly stated Dovecot authentication-path condition. It does not list every Dovecot CVE under POP3.

| CVE | Relevance to POP3 | Evidence and editorial treatment |
|---|---|---|
| CVE-2019-3814 | Explicitly affects Dovecot IMAP/POP3/ManageSieve/Submission clients under a specific client-certificate authentication configuration | Vendor's original advisory states the affected protocols, configuration flags, vulnerable/fixed versions and authentication impact. Included with its exact configuration prerequisites. |
| CVE-2014-3430 | Explicitly affects incomplete TLS handshakes for IMAP/POP3 connections | NVD and Debian tracker describe remote resource exhaustion due to old connections not being closed. Included as an old version-specific TLS-handshake issue. |
| CVE-2019-7524 | Explicitly affects Dovecot's POP3-UIDL plugin and FTS index header handling | Vendor advisory says exploitation requires direct write access to Dovecot index files. Included as a local prerequisite issue, not a remote POP3 command exploit. |
| CVE-2025-59028 | Dovecot core SASL authentication path; relevant only where the affected Dovecot version and POP3 SASL AUTH path are in use | Vendor advisory and Ubuntu notice describe invalid Base64 SASL data disconnecting the login process from the auth server. Included with the SASL and version condition; not labelled a POP3 parser bug. |

Sources:
- https://dovecot.org/pipermail/dovecot/2019-February/114575.html
- https://dovecot.org/list/dovecot-news/2019-March/000403.html
- https://www.openwall.com/lists/oss-security/2019/03/28/1
- https://nvd.nist.gov/vuln/detail/CVE-2014-3430
- https://security-tracker.debian.org/tracker/CVE-2014-3430
- https://ubuntu.com/security/notices/USN-8136-1
- https://dovecot.org/security.html

Editorial rule: CVEs for a multi-protocol implementation must not automatically be presented as POP3 vulnerabilities. State whether the affected component is the POP3 protocol handler, shared authentication path, a plugin used by POP3, or a local server-side component, and include the required configuration/privilege conditions.
