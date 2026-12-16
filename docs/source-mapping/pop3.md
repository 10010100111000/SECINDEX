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


## Incremental comparison: HackIndex, Hackviser, Samarth's Handbook and Altyence

This pass was performed after the HackTricks-based Chinese draft. Only additions that improve the operational reference were transferred into the page.

### Added from HackIndex

- Compare CAPA on TCP/110 and TCP/995 rather than assuming both listeners share authentication policy.
- Test whether STLS is merely advertised or actually enforced before USER/PASS.
- Check the no-TLS case: TCP/995 closed and no STLS capability on TCP/110.
- Compare SASL mechanisms across plaintext and TLS listeners.
- After obtaining credentials, enumerate STAT/LIST/UIDL first, use TOP to triage headers, then RETR selected messages.
- Treat NTLM metadata as a useful host/domain clue and identify it with the Nmap script.

Source: https://hackindex.io/services/pop3/enumeration and https://hackindex.io/services/pop3/vulnerability-discovery/pop3-weak-authentication

### Added from Hackviser

- Distinguish single-user password testing from multi-user password spraying.
- Include explicit POP3 and POP3S Hydra forms, while keeping testing scope and lockout controls concise.
- Confirm POP3 does not have SMTP's VRFY/EXPN commands; username enumeration, where present, is inferred from USER/authentication response differences and must be tested against the implementation.

Source: https://hackviser.com/tactics/pentesting/services/pop3

### Added from Samarth's Handbook

- Include STARTTLS connection syntax for TCP/110.
- Include curl for testing credentials and retrieving a selected message.
- Cross-check the common interactive command list.

Source: https://handbook.samarthdad.com/handbook/information-gathering/service-enumeration/pop3/

### Added from Altyence Wiki

- Use TOP n 0 to inspect headers before downloading message bodies.
- Provide a complete interactive session from connection through USER/PASS, STAT, LIST, RETR and QUIT.
- Make the DELE/QUIT deletion behavior explicit.

Source: https://wiki.altyence.com/pop3

### CVE research additions

- CVE-2003-0264: NVD records multiple SLMail 5.1.0.4420 buffer overflows, including a long POP3 password. Exploit-DB documents public SLMail 5.5 PASS overflow exploits. The article distinguishes the NVD affected product version from the public exploit target.
  - https://nvd.nist.gov/vuln/detail/CVE-2003-0264
  - https://www.exploit-db.com/exploits/643
  - https://www.exploit-db.com/exploits/16399
- CVE-2020-12673: Dovecot vendor advisory describes an NTLM message handling issue in the auth process. The reproduction uses POP3 on TCP/110, but the advisory's affected-product wording says Dovecot IMAP server. The article describes it narrowly as the shared Dovecot authentication component and requires NTLM to be enabled; it does not claim every POP3 installation is affected.
  - https://dovecot.org/list/dovecot-news/2020-August/000442.html
  - https://openwall.com/lists/oss-security/2020/08/12/2

### Excluded or deferred

- No generic Post-Exploitation heading: mailbox retrieval is already part of POP3 authenticated enumeration/use.
- No SMTP VRFY/EXPN commands: those are SMTP commands, not POP3.
- No IMAP mailbox synchronization commands: those belong to IMAP.
- No generic Dovecot CVEs that only affect IMAP, SMTP Submission, Sieve or unrelated components.
- No claims that CAPA showing STLS means TLS is enforced; enforcement is tested by sending USER before STLS with a dedicated test account.


## Additional material adopted from public notes (incremental review)

Reviewed the actual POP3 pages from HackIndex, Hackviser, h4rithd Pentest Notes, Altyence Wiki, Sfoffo Pentesting Notes, alexelefth/pentest-cheatsheet, and The Open Door enumeration cheatsheet. The following additions were selected for the SECINDEX page:

- Compare TCP/110 and TCP/995 CAPA output, including STLS and SASL differences.
- Include a complete USER/PASS session with the connection context and server replies.
- Use TOP before RETR to triage mail headers, then retrieve only selected messages.
- Add UIDL to map message numbers to stable unique IDs.
- Add a controlled password-spraying example alongside single-account password testing.
- Add Metasploit's POP3 login scanner using its actual module options (USERNAME/PASSWORD or USER_FILE/PASS_FILE, RPORT, SSL).
- Add curl verbose mode to inspect the POP3 command exchange.
- Add batch message download based on the STAT message count, rather than a hard-coded arbitrary range.
- Add local grep examples for searching downloaded messages for credentials, URLs and email addresses.
- Add common mail-header fields (From, To, Return-Path, Received, Subject, Date, Message-ID and X-Originating-IP) as a triage checklist.
- Keep the POP3 command reference compact and link the complete RFC command list.

Sources inspected:
- https://hackindex.io/services/pop3/enumeration
- https://hackindex.io/services/pop3/exploitation/pop3-credential-attacks
- https://hackviser.com/tactics/pentesting/services/pop3
- https://pentest.h4rithd.com/tcp/110-pop3/
- https://wiki.altyence.com/pop3
- https://github.com/alessio-romano/Sfoffo-Pentesting-Notes/blob/master/protocols-and-services/pop3.md
- https://github.com/alexelefth/pentest-cheatsheet
- https://theopendoor.jaimecarmena.es/en/cheatsheets/enum-red.html
- https://github.com/rapid7/metasploit-framework/blob/master/documentation/modules/auxiliary/scanner/pop3/pop3_login.md
- https://github.com/rapid7/metasploit-framework/blob/master/modules/auxiliary/scanner/pop3/pop3_login.rb

Excluded:
- Generic Post-Exploitation heading; POP3 mailbox retrieval and message analysis remain in the POP3 access workflow.
- SMTP-only VRFY/EXPN commands; POP3 has no such commands.
- IMAP mailbox folders and FETCH syntax; these belong in IMAP.
- Arbitrary "download first 100 messages" loops; the SECINDEX example derives the count from STAT.


## Final deduplication and protocol accuracy pass

Reviewed the current reader-facing page and removed repeated command workflows. Current section ownership:

- Enumeration: one canonical service identification/Banner entry, CAPA and Nmap extension discovery, the interactive command reference, one authenticated mailbox enumeration path and message triage.
- Vulnerability Discovery: USER-response comparison, TLS/STLS enforcement, certificate review, Dovecot logging configuration and product CVEs.
- Exploitation: Hydra and Metasploit credential testing, plus curl-based mailbox retrieval. No second copy of the full manual login transcript.
- References: RFC and official tool/vendor documentation only.

Corrections grounded in authoritative sources:

- RFC 2449 CAPA example is used as the capability transcript. USER is a defined CAPA capability; it is not itself a command result or an assumed universal line.
- Nmap POP3 capability and NTLM examples are taken from official NSE documentation.
- RFC 1939 STAT/LIST/UIDL/USER/PASS session values are used for the mailbox transcript, instead of fabricated Dovecot-specific output.
- RFC 1939 explicitly permits a server to return +OK for USER even when the mailbox does not exist. Username enumeration therefore requires comparing known-valid and known-invalid accounts; a single +OK is not proof.
- CVE-2020-12673 remains a cross-protocol note, not a general POP3 CVE: the Dovecot advisory identifies the affected product as the IMAP server, while the reproduction uses TCP/110.
- Hydra POP3S examples use Hydra's generic SSL switch (-S) with port 995, not an unverified pop3s:// service URI.

Sources checked in this pass:
- RFC 1939: https://www.rfc-editor.org/rfc/rfc1939.html
- RFC 2449: https://www.rfc-editor.org/rfc/rfc2449.html
- Nmap pop3-capabilities: https://nmap.org/nsedoc/scripts/pop3-capabilities.html
- Nmap pop3-ntlm-info: https://nmap.org/nsedoc/scripts/pop3-ntlm-info.html
- Dovecot CVE-2020-12673 advisory: https://dovecot.org/list/dovecot-news/2020-August/000442.html
- Hydra POP3 module source: https://github.com/vanhauser-thc/thc-hydra/blob/master/hydra-pop3.c

This pass is a source and editorial review. No live POP3 server execution was performed.


## Tool and CVE verification pass

### Hydra

Checked the upstream Hydra README and POP3 module source. The documented invocation style is hydra [options] TARGET PROTOCOL, with -S enabling SSL and -s setting the destination port. The POP3 module source documents STARTTLS for TCP/110. The page now uses:
- hydra -l username -P passwords.txt pop3://TARGET
- hydra -S -s 995 -l username -P passwords.txt TARGET pop3

The POP3S URI shorthand was removed from the article because the source-backed syntax is the generic -S option with the POP3 module.

### Metasploit

Checked the current Rapid7 pop3_login module source and module documentation. Confirmed the module supports USERNAME, PASSWORD, USER_FILE, PASS_FILE, RPORT and SSL. POP3S requires RPORT 995 and SSL true. The article keeps the module workflow and documents the SSL option.

### curl

Checked curl's official URL syntax. For POP3, the URL path identifies the message number; omitting the number lists waiting messages. Therefore:
- pop3s://TARGET/ lists messages.
- pop3s://TARGET/1 retrieves message 1.
The article keeps these two distinct operations.

### Dovecot logging settings

Updated the config audit to distinguish Dovecot 2.3 and 2.4:
- Dovecot 2.3 uses auth_debug, auth_debug_passwords and auth_verbose_passwords.
- Dovecot 2.4 deprecates auth_debug; use log_debug = category=auth. auth_debug_passwords = yes exposes passwords in debug logs.
Added doveconf -n to inspect effective configuration.

### Additional POP3 CVEs confirmed in NVD

- CVE-2005-1133: IBM iSeries AS/400 POP3 returns distinguishable error messages for existing/non-existing user IDs.
- CVE-2010-3780: Dovecot 1.2.x before 1.2.15; authenticated remote users can cause master-process outage by disconnecting many POP3 sessions simultaneously.
- CVE-2014-3430: Dovecot incomplete SSL/TLS handshakes for IMAP/POP3 can leave old connections open and consume resources; affected ranges are stated in NVD.
- CVE-2021-38084: Courier Mail Server before 1.1.5; a MITM attacker can pipeline commands after POP3 STLS and inject plaintext commands into the encrypted session.
- CVE-2003-0264 retained: SLMail 5.1.0.4420 includes an overflow through a long POP3 password; public Exploit-DB PoCs target SLMail 5.5 and the version distinction is explicit.

CVE-2020-12673 was removed from the reader-facing POP3 CVE section because NVD/vendor wording identifies the affected product as Dovecot IMAP server; a reproduction over TCP/110 alone is insufficient to classify it as a general POP3 vulnerability.

Sources:
- Hydra README: https://github.com/vanhauser-thc/thc-hydra
- Hydra POP3 module: https://github.com/vanhauser-thc/thc-hydra/blob/master/hydra-pop3.c
- Metasploit module source: https://github.com/rapid7/metasploit-framework/blob/master/modules/auxiliary/scanner/pop3/pop3_login.rb
- Metasploit module docs: https://github.com/rapid7/metasploit-framework/blob/master/documentation/modules/auxiliary/scanner/pop3/pop3_login.md
- curl POP3 URL syntax: https://curl.se/docs/url-syntax.html
- Dovecot 2.3 logging: https://doc.dovecot.org/2.3/admin_manual/logging/
- Dovecot 2.4 logging: https://doc.dovecot.org/2.4.0/core/admin/logging.html
- NVD CVE-2005-1133: https://nvd.nist.gov/vuln/detail/CVE-2005-1133
- NVD CVE-2010-3780: https://nvd.nist.gov/vuln/detail/CVE-2010-3780
- NVD CVE-2014-3430: https://nvd.nist.gov/vuln/detail/CVE-2014-3430
- NVD CVE-2021-38084: https://nvd.nist.gov/vuln/detail/CVE-2021-38084
- NVD CVE-2003-0264: https://nvd.nist.gov/vuln/detail/CVE-2003-0264


## Follow-up corrections after command/CVE verification

- The earlier note saying not to publish a Hydra POP3S one-liner is superseded: the current Hydra README documents -S for SSL and -s for an explicit port; the POP3 module source is the protocol handler. The article uses hydra -S -s 995 TARGET pop3 syntax.
- Nmap POP3 output examples were checked directly against the Nmap NSE source comments for pop3-capabilities.nse and pop3-ntlm-info.nse. The article uses the official documented output fields.
- CVE-2005-1133 is a POP3 username-enumeration issue in IBM iSeries AS/400.
- CVE-2010-3780 affects Dovecot 1.2.x before 1.2.15; authenticated remote users can cause a master-process outage by disconnecting many POP3 sessions simultaneously.
- CVE-2014-3430 affects incomplete SSL/TLS handshakes for IMAP/POP3 in Dovecot; the article records the affected upstream and Dovecot EE ranges.
- CVE-2021-38084 affects Courier Mail Server POP3 before 1.1.5; it requires a man-in-the-middle position and exploits command pipelining after STLS.
- Dovecot logging settings are split by version: 2.3 legacy auth_debug settings; 2.4 uses log_debug=category=auth and auth_debug is deprecated. auth_debug_passwords=yes exposes passwords in debug logs.
- curl POP3 URL syntax was checked against curl's official documentation: no message path lists messages; a message-number path retrieves that message. curl -u username prompts for the password and avoids placing it directly in the shell command line.
- Metasploit POP3 login parameters and sample output were checked against Rapid7's module documentation and current module source.

Additional primary sources:
- Nmap pop3-capabilities source: https://github.com/nmap/nmap/blob/master/scripts/pop3-capabilities.nse
- Nmap pop3-ntlm-info source: https://github.com/nmap/nmap/blob/master/scripts/pop3-ntlm-info.nse
- Hydra usage: https://github.com/vanhauser-thc/thc-hydra
- curl POP3 URL behavior: https://curl.se/docs/url-syntax.html
- Dovecot 2.3 logging: https://doc.dovecot.org/2.3/admin_manual/logging/
- Dovecot 2.4 logging: https://doc.dovecot.org/2.4.0/core/admin/logging.html
- NVD CVE-2005-1133: https://nvd.nist.gov/vuln/detail/CVE-2005-1133
- NVD CVE-2010-3780: https://nvd.nist.gov/vuln/detail/CVE-2010-3780
- NVD CVE-2014-3430: https://nvd.nist.gov/vuln/detail/CVE-2014-3430
- NVD CVE-2021-38084: https://nvd.nist.gov/vuln/detail/CVE-2021-38084


### Nmap POP3 brute script

Inspected the upstream Nmap scripts/pop3-brute.nse source. It supports USER, SASL-PLAIN, SASL-LOGIN, SASL-CRAM-MD5 and APOP via the pop3loginmethod script argument. The script is categorized as intrusive and brute. Added it under Exploitation, not routine Enumeration, with that category explicitly stated.

Source: https://github.com/nmap/nmap/blob/master/scripts/pop3-brute.nse


## Authentication coverage pass: APOP, SASL and anonymous access

Reviewed the exact standards and tool implementations before adding these paths.

### APOP

RFC 1939 defines APOP as a separate AUTHORIZATION-state command. The client computes lowercase hexadecimal MD5 over the complete timestamp from the POP3 greeting (including angle brackets) concatenated with the shared secret, then sends APOP username digest. Added the RFC's canonical example and noted that APOP authenticates but does not encrypt subsequent mail retrieval.

Source: https://www.rfc-editor.org/rfc/rfc1939.html (APOP section and example session).

### SASL AUTH

RFC 5034 defines POP3 AUTH and requires servers to support a configuration that does not advertise or permit plaintext password mechanisms until STLS has established TLS. Added the RFC's AUTH PLAIN exchange under TLS and explained that the SASL mechanism list can change after STLS; clients should query CAPA again after the TLS upgrade.

Source: https://www.rfc-editor.org/rfc/rfc5034.html

### SASL ANONYMOUS

RFC 4505 defines ANONYMOUS as a mechanism that grants access without establishing the user's identity. A server that permits it announces ANONYMOUS and generally grants restricted access. Added the POP3 AUTH ANONYMOUS initial-response form using the trace string sirhc encoded as Base64. The reader is instructed to test mailbox visibility and permitted operations after successful login, not assume unrestricted access.

Sources:
- https://www.rfc-editor.org/rfc/rfc4505.html
- https://www.rfc-editor.org/rfc/rfc5034.html

### Nmap and Hydra support

Nmap pop3-brute source and docs confirm USER, SASL-PLAIN, SASL-LOGIN, SASL-CRAM-MD5 and APOP selectors via pop3loginmethod. Hydra's POP3 source implements APOP, LOGIN, PLAIN, CRAM-MD5, CRAM-SHA1, CRAM-SHA256 and DIGEST-MD5 paths, and accepts module-specific authentication selection. Added APOP and CRAM-MD5 examples under each tool's credential-testing section.

Sources:
- https://nmap.org/nsedoc/scripts/pop3-brute.html
- https://github.com/nmap/nmap/blob/master/scripts/pop3-brute.nse
- https://github.com/vanhauser-thc/thc-hydra/blob/master/hydra-pop3.c

Excluded:
- Did not add generic APOP cracking commands: the inspected sources confirm the challenge-response format, but no validated, service-specific offline-cracking workflow was established in this pass.
- Did not present ANONYMOUS as a default login. It is only a test path when the mechanism is advertised and the server accepts it.
