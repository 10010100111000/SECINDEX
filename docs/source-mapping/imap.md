# IMAP 来源研究记录

## 第一轮：HackTricks 底稿

主要来源：
- https://github.com/HackTricks-wiki/hacktricks/blob/master/src/network-services-pentesting/pentesting-imap.md

保留并翻译的实用内容：
- TCP/143、993 端口及明文、STARTTLS、隐式 TLS 连接方式。
- Netcat、OpenSSL Banner 获取。
- NTLM AUTHENTICATE 信息泄露及 Nmap imap-ntlm-info。
- IMAP 标签式命令语法。
- LOGIN、LIST、LSUB、CREATE、DELETE、RENAME、STATUS、SELECT、FETCH、LOGOUT。
- curl 邮箱枚举、搜索和邮件下载。
- Shodan 查询语法。
- Metasploit imap_version 快速识别。

## 第二轮：其他公开备忘录补充

### gunyakit/command-cheatsheet

来源：
- https://github.com/gunyakit/command-cheatsheet/blob/main/1.Scanning/IT-Ports/143-993-imap.md

吸收内容：
- Nmap imap-capabilities 与 imap-ntlm-info 组合扫描。
- IMAPS 的 Hydra 调用方式交叉对照。
- FETCH 1:* (UID FLAGS) 枚举邮件 UID 和标记。
- SEARCH FROM、SEARCH SUBJECT、SEARCH BODY、SEARCH SINCE 常用搜索条件。
- curl 使用 -X 'SEARCH ...' 发送 IMAP 搜索命令。
- BODY.PEEK[] 读取邮件内容，避免自动设置已读标记。

### h4po0n/pentesting-methodology

来源：
- https://github.com/h4po0n/pentesting-methodology/blob/main/01-Enumeration/_Port-Methodology/143-IMAP.md

吸收内容：
- Nmap -sC -sV 与 IMAP 专用 NSE。
- Telnet、Netcat Banner 获取。
- 完整的标签式交互会话。
- Hydra 和 Medusa 凭据测试方向。
- Metasploit imap_version 版本识别入口。
- SELECT 与 EXAMINE 的读写/只读差异。

### magev0 Obsidian Cheatsheets

来源：
- https://github.com/magev0/magev0.github.io/blob/main/cheatsheets/03-internal-networks/01-cheatsheets/02-service-enumeration/12-imap-143.md

吸收内容：
- LIST、LSUB、STATUS、FETCH、SEARCH 的实际组合操作。
- Nmap imap-brute 自定义 userdb、passdb 参数。
- curl 通过 UID 获取指定邮件。
- SEARCH BODY 搜索凭据和敏感邮件。

### PabloMartinMoreno/Obsidian-2.0

来源：
- https://github.com/PabloMartinMoreno/Obsidian-2.0/blob/main/04%20-%20Content/Services/IMAP%20(143,%20993)%20-%20Enumeraci%C3%B3n.md

吸收内容：
- 端口速查和 Nmap 能力/NTLM 枚举组合。
- 将命令按枚举动作组织，而不是单纯罗列协议介绍。

## 工具实现核对

- Nmap imap-capabilities：脚本输出示例为 LOGINDISABLED IDLE IMAP4 LITERAL+ STARTTLS NAMESPACE IMAP4rev1。
- Nmap imap-ntlm-info：通过无凭据 NTLM challenge 获取 Target_Name、NetBIOS/DNS 名称和 Product_Version。
- Nmap imap-brute：支持 LOGIN、PLAIN、CRAM-MD5、DIGEST-MD5、NTLM；参数 imap-brute.auth 选择认证机制；脚本类别为 brute、intrusive。
- Hydra IMAP 模块：支持 LOGIN、PLAIN、CRAM-MD5、DIGEST-MD5 等；IMAPS 可使用 SSL 模式和 993 端口。
- Metasploit auxiliary/scanner/imap/imap_version：用于 IMAP Banner/版本识别。

Sources:
- https://nmap.org/nsedoc/scripts/imap-capabilities.html
- https://nmap.org/nsedoc/scripts/imap-ntlm-info.html
- https://nmap.org/nsedoc/scripts/imap-brute.html
- https://github.com/nmap/nmap/blob/master/scripts/imap-capabilities.nse
- https://github.com/nmap/nmap/blob/master/scripts/imap-ntlm-info.nse
- https://github.com/nmap/nmap/blob/master/scripts/imap-brute.nse
- https://github.com/vanhauser-thc/thc-hydra/blob/master/hydra-imap.c
- https://github.com/rapid7/metasploit-framework/blob/master/modules/auxiliary/scanner/imap/imap_version.rb

## 内容边界

- 保留服务识别、能力枚举、NTLM 信息、常用命令、邮箱枚举、搜索、邮件读取、认证测试和相关漏洞。
- 不增加邮件客户端安装教程；Evolution 属于客户端使用方式，不是渗透测试速查核心内容。
- 不把 IMAP 写成协议教材；RFC 仅作为命令和行为核对来源。
- 不虚构 Banner、认证成功响应或邮件内容输出。仅使用 HackTricks 原始 NTLM 示例和 Nmap 官方 NSE 输出；其他命令无来源输出时只展示命令。
- 邮箱读取优先使用 BODY.PEEK[]，避免普通 FETCH 操作改变邮件已读标记。


## 第三轮：HackIndex 补充

来源页面：
- https://hackindex.io/services/imap/enumeration/imap-enumeration
- https://hackindex.io/services/imap/vulnerability-discovery/imap-weak-authentication
- https://hackindex.io/services/imap/exploitation/imap-credential-attacks
- https://hackindex.io/services/imap/exploitation/imap-mailbox-data-harvesting

吸收内容：
- 对比 TCP/143 的 TLS 前后 CAPABILITY，重点观察 LOGINDISABLED、STARTTLS 和 AUTH 机制变化。
- 用专用测试账户验证服务器是否真的在 STARTTLS 前拒绝 LOGIN/AUTH；仅看到 STARTTLS 能力不等于强制 TLS。
- 检查 TCP/993 TLS 证书中的 Subject、Issuer、有效期和 SAN。
- 使用已知存在/不存在的用户名和相同错误密码对比 LOGIN 响应，判断是否存在用户名枚举差异。
- 使用 EXAMINE 以只读方式选择邮箱，避免 SELECT 造成已读标记变化。
- 认证攻击先手动确认成功与失败响应，再进行 Hydra 测试；用户名列表优先来自 SMTP VRFY、LDAP 或 Kerberos 枚举结果。
- Password Spraying 控制并发和尝试间隔，关注 Exchange/Dovecot 的失败登录响应和锁定行为。

这些操作已并入 IMAP 正文；未引用 HackIndex 作为读者正文的资料来源，来源只记录在本文件。


## Fourth round: current Dovecot IMAP CVE coverage

Added CVEs from the 2026 Dovecot Security Advisory 3/2026. These are actual IMAP-path issues and were selected for the service reference; administrative remediation steps were not copied into the page.

- CVE-2026-42391: unauthenticated pre-login IMAP ID with excessive parameters causes memory/CPU growth and can terminate imap-login processes. Affected OX Dovecot Pro: 2.3.0–<2.3.22.2, 3.0.0–<3.0.7, 3.1.0–<3.1.6; CE: 2.3.0–<2.4.5.
- CVE-2026-27852: a crafted email header with excessive addresses/MIME parameters can exhaust memory when the message is read over IMAP. Same affected Pro/CE version branches as stated by the vendor advisory.
- CVE-2026-33607: authenticated IMAP LIST matching can consume excessive CPU. Affected Pro: 2.3.x before 3.0.7, 3.1.0–<3.1.6; CE: 2.3.0–<2.4.5.
- CVE-2026-40014: crafted message headers can make IMAP THREAD consume disproportionate CPU when a client processes the message. Affected Pro: 2.3.0–<2.3.22.2, 3.0.0–<3.0.7, 3.1.0–<3.1.6; CE: 2.3.0–<2.4.5.
- CVE-2026-42392: when URLAUTH is enabled, an authenticated user can send invalid IMAP URLFETCH and receive uninitialized memory in the error response. OX Dovecot Pro: 2.3.0–<3.1.6; CE: 2.3.0–<2.4.5. Debian tracker notes that its bookworm 2.3 package is not affected because the vulnerable code was introduced in 2.4.0; use distro package status, not upstream range alone.
- CVE-2026-52687: an authenticated user can select an IMAP compression algorithm with high decompression memory requirements and open multiple connections to exhaust memory. OX Dovecot Pro: 2.3.11–<2.3.22.2, 3.0.0–<3.0.7, 3.1.0–<3.1.6; CE: 2.3.11–<2.4.5.

Primary sources:
- Dovecot Security Advisory 3/2026: https://documentation.open-xchange.com/dovecot/security/advisories/html/2026/oxdc-adv-2026-0003.html
- Dovecot security advisories: https://dovecot.org/security.html
- Debian CVE-2026-42391: https://security-tracker.debian.org/tracker/CVE-2026-42391
- Debian CVE-2026-42392: https://security-tracker.debian.org/tracker/CVE-2026-42392
- Debian CVE-2026-33607: https://security-tracker.debian.org/tracker/CVE-2026-33607
- Debian CVE-2026-52687: https://security-tracker.debian.org/tracker/CVE-2026-52687
- Red Hat CVE-2026-27852: https://access.redhat.com/security/cve/cve-2026-27852
- Red Hat CVE-2026-42391: https://access.redhat.com/security/cve/cve-2026-42391
- Red Hat CVE-2026-42392: https://access.redhat.com/security/cve/cve-2026-42392

No public exploit was identified in the vendor advisory for these issues; the page records the vulnerability conditions and affected versions, not fabricated PoC commands.


## Editorial cleanup and current CVE verification

- Removed the repeated IMAP search-condition table and unverified sample SEARCH output.
- Removed the repeated NTLM information subsection from Vulnerability Discovery; NTLM enumeration is already covered once in Enumeration.
- Removed mailbox administration commands (CREATE, DELETE, RENAME, STORE, CLOSE) from the compact command list. Kept mailbox and message discovery operations.
- Changed mailbox triage to use EXAMINE and BODY.PEEK, avoiding unintended message-state changes during read-only enumeration.
- Added actual pre-/post-STARTTLS CAPABILITY comparison using LOGINDISABLED, AUTH methods and STARTTLS; this is one of the key practical checks from HackIndex.
- Added known-valid/invalid username response comparison and manual success/failure response confirmation before Hydra.
- Added current Dovecot IMAP CVEs from Dovecot Security Advisory 3/2026: CVE-2026-42391, CVE-2026-27852, CVE-2026-33607, CVE-2026-40014, CVE-2026-42392 and CVE-2026-52687. Version ranges follow OX Dovecot CE/Pro advisory; Debian tracker is referenced where distro package backports/status differ.
- No server-administrator mitigation or configuration instructions were added; the page records test surface, exploit conditions and affected versions only.

CVE sources:
- Dovecot Security Advisory 3/2026: https://documentation.open-xchange.com/dovecot/security/advisories/html/2026/oxdc-adv-2026-0003.html
- CVE-2026-42391: https://security-tracker.debian.org/tracker/CVE-2026-42391
- CVE-2026-42392: https://security-tracker.debian.org/tracker/CVE-2026-42392
- CVE-2026-33607: https://security-tracker.debian.org/tracker/CVE-2026-33607
- CVE-2026-52687: https://security-tracker.debian.org/tracker/CVE-2026-52687
- CVE-2026-40014: https://nvd.nist.gov/vuln/detail/CVE-2026-40014
- CVE-2026-27852: https://nvd.nist.gov/vuln/detail/CVE-2026-27852


### IMAP extension command quick reference

Added only the extension commands directly relevant to the reviewed checks/CVEs: ID (CVE-2026-42391), THREAD (CVE-2026-40014), URLFETCH/URLAUTH (CVE-2026-42392), and COMPRESS (CVE-2026-52687), alongside STARTTLS. Added their RFC links for syntax lookup; the page remains a penetration-testing quick reference rather than an extension-protocol tutorial.


## Fifth round: IMAP mailbox triage and attachment retrieval

### Public cheatsheet cross-check

The mailbox workflow was cross-checked against:
- https://github.com/gunyakit/command-cheatsheet/blob/main/1.Scanning/IT-Ports/143-993-imap.md
- https://github.com/h4po0n/pentesting-methodology/blob/main/01-Enumeration/_Port-Methodology/143-IMAP.md
- https://book.hacktricks.wiki/en/network-services-pentesting/pentesting-imap.html

Added the practical MIME workflow:
- `FETCH <n> BODYSTRUCTURE` to identify MIME part numbers and attachment metadata.
- `FETCH <n> BODY.PEEK[<section>.MIME]` to inspect the MIME headers for a part.
- `FETCH <n> BODY.PEEK[<section>]` to retrieve the selected part without marking the message read.
- curl IMAP URL `SECTION` option to download one part. The URL syntax was checked against curl's official IMAP URL syntax: mailbox path, `/;MAILINDEX=n/;SECTION=part`.
- Identify `Content-Transfer-Encoding` before decoding a downloaded part; do not blindly Base64-decode every attachment.

### Command and sample cleanup

- Removed invented server outputs from pre-/post-STARTTLS capability checks and LOGIN validation. These are now interactive commands with no fabricated transcript.
- Kept the official Nmap sample output for `imap-capabilities` and `imap-ntlm-info` only.
- Corrected curl MIME part URL syntax to `INBOX/;MAILINDEX=2/;SECTION=2` based on curl's documentation.
- IMAP search and mail fetch remain read-only-oriented: EXAMINE and BODY.PEEK are preferred for triage.

### Expanded Dovecot CVEs

Added current IMAP-relevant issues from Dovecot Security Advisory 3/2026:
- CVE-2026-40015: authenticated connections to imap-hibernate with invalid commands can crash the process.
- CVE-2026-40017: crafted References header values cause hash collisions during IMAP THREAD and disproportionate CPU usage.
- CVE-2026-40203: cross-response IMAP compression-state side channel; the demonstrated impact is testing whether a small message body matches attacker-chosen text when the attacker can deliver mail and observe IMAP traffic size. Arbitrary unknown-content recovery was not demonstrated.
- CVE-2026-33603: SCRAM TLS channel-binding spoofing via crafted Base64 exchange; requires on-path position.
- CVE-2026-73208: OAuth2 multi-scope validation can be incomplete in certain remote-token configurations.

The earlier six Dovecot IMAP CVEs remain. Version ranges are based on OX Dovecot Pro/CE advisory; package-level backports may differ.

Primary sources:
- curl IMAP URL syntax: https://curl.se/docs/url-syntax.html#imap
- Dovecot Security Advisory 3/2026: https://documentation.open-xchange.com/dovecot/security/advisories/html/2026/oxdc-adv-2026-0003.html
- Dovecot CVE-2026-40015: https://dovecot.org/security.html
- Dovecot CVE-2026-40017: https://dovecot.org/security.html
- Dovecot CVE-2026-40203: https://dovecot.org/security.html
- Dovecot CVE-2026-33603: https://dovecot.org/security.html
- Dovecot CVE-2026-73208: https://dovecot.org/security.html


## Sixth round: authentication semantics and Dovecot advisory corrections

### RFC 9051 authentication behavior

Primary source:
- https://www.rfc-editor.org/rfc/rfc9051.html

Clarified the distinction between the `LOGIN` command and SASL authentication mechanisms:

- `LOGINDISABLED` specifically disables the IMAP `LOGIN` command on a cleartext connection. A server must return a tagged `NO` even when the supplied credentials would otherwise be valid; it does not validate the username or password.
- After successful STARTTLS negotiation, the client must discard cached capability information and should issue `CAPABILITY` again. The server may advertise a different set of capabilities after TLS negotiation and authentication.
- `AUTH=...` advertises a SASL mechanism. It must not be described as proof that authentication has occurred, nor should the `LOGINDISABLED` rule for `LOGIN` be generalized to every `AUTHENTICATE` mechanism.
- For PLAIN or other password-bearing SASL mechanisms, the article directs readers to verify that use occurs over TLS or another protected channel rather than claiming RFC 9051 requires every SASL mechanism to be hidden on cleartext connections.

### Dovecot CVE corrections

Primary sources:
- https://dovecot.org/security.html
- https://lists.debian.org/debian-lts-announce/2026/10/msg00066.html
- https://www.mail-archive.com/dovecot-news%40dovecot.org/msg00458.html

- Corrected CVE-2026-73208: the issue is confusion between OAuth2 `aud` and `scope` claims when the token response lacks a scope claim. An audience identifies the intended recipient; it does not define the permissions granted by the token.
- Added CVE-2026-73209: an authenticated user can send an IMAP COMPRESS packet containing zero-length frames, causing the affected imap or imap-login process to crash.
- Vendor fixed-version thresholds for both issues: OX Dovecot Pro 2.3.22.2, 3.0.7 and 3.1.6; OX Dovecot CE 2.4.5. Distribution packages may backport fixes; check the distribution security tracker and package changelog rather than comparing upstream version strings alone.


## Seventh round: message identity, MIME section numbering and current CVE wording

### RFC 9051 message numbers and MIME parts

Primary source:
- https://www.rfc-editor.org/rfc/rfc9051.html

Verified and clarified:
- Ordinary `FETCH` and `SEARCH` use message sequence numbers in the currently selected mailbox. `UID FETCH` and `UID SEARCH` use message UIDs.
- Message sequence numbers can change as mailbox contents change. A UID is stable within the mailbox's `UIDVALIDITY` epoch; scripts that persist message references should retain both `UIDVALIDITY` and UID.
- `BODYSTRUCTURE` part numbering is not equivalent to a fixed “attachment number”. Multipart parts receive sequential numbers; nested multipart parts use dotted numbering (for example, `2.1`). A non-multipart message has part 1. The reader must inspect the returned structure and choose the actual leaf body part.
- `BODY.PEEK[<section>.MIME]` reads the MIME header for the selected part; `BODY.PEEK[<section>]` retrieves that part without implicitly setting `\\Seen`.

### curl IMAP URL syntax

Primary source:
- https://curl.se/docs/url-syntax.html#imap

Verified:
- `MAILINDEX=n` selects a message by message sequence number.
- `UID=n` selects a message by UID; UID is scoped to the mailbox's UIDVALIDITY.
- `SECTION=n` selects a MIME body section. It is independent of MAILINDEX/UID, which select the message.
- curl's IMAP URL search query returns message sequence numbers by default; a custom `UID SEARCH` request is required when UID results are needed.
- The article now includes both a MAILINDEX attachment-download example and a UID-based alternative.

### Dovecot CVE wording corrections

Primary sources:
- https://dovecot.org/security.html
- https://documentation.open-xchange.com/dovecot/security/advisories/html/2026/oxdc-adv-2026-0003.html
- https://access.redhat.com/security/cve/cve-2026-73209
- https://access.redhat.com/security/cve/cve-2026-52687
- https://access.redhat.com/security/cve/cve-2026-40203

Corrected:
- CVE-2026-52687 specifically concerns IMAP `COMPRESS ZSTD` and excessive decompression-state memory in `imap-login`; the issue can terminate the process and its proxied connections. It is not a generic claim about every compression algorithm.
- CVE-2026-73209 is triggered by an IMAP COMPRESS packet containing zero-length frames. The previous description of recursive decompression was inaccurate and has been replaced.
- CVE-2026-40203 is a cross-response compression-state side channel. The documented result is confirmation of whether a small message body matches attacker-chosen text when the attacker can deliver mail and observe the user's IMAP traffic size. The advisory does not demonstrate recovery of arbitrary unknown content; the page no longer labels it generically as a CRIME-style secret-recovery attack.
- CVE-2026-73208 remains an OAuth2 authentication bypass involving the use of an `aud` claim as a substitute for a missing `scope` claim. These claims express different concepts.

### Nmap and Hydra command checks

Primary sources:
- https://nmap.org/nsedoc/scripts/imap-brute.html
- https://nmap.org/book/nse-usage.html
- https://github.com/vanhauser-thc/thc-hydra/blob/master/hydra.1
- https://github.com/vanhauser-thc/thc-hydra/blob/master/CHANGES

Verified:
- Nmap `imap-brute` supports LOGIN, PLAIN, CRAM-MD5, DIGEST-MD5 and NTLM; `imap-brute.auth`, `userdb` and `passdb` are documented script arguments.
- Hydra lists IMAP/IMAPS modules, uses `-S` for SSL connections and `-s` to specify a port. Its current change log notes TLS behavior for mail modules; keep the explicit SSL mode for implicit-TLS port 993.
- These are command-reference checks only; no live IMAP server was available, so no runtime-tested claim is made.


## Eighth round: Cyrus IMAP vulnerability coverage and NTLM enumeration scope

### Cyrus IMAP upstream and distribution advisories

Primary sources:
- Cyrus IMAP 3.12.3 release notes: https://www.cyrusimap.org/3.12/imap/download/release-notes/3.12/x/3.12.3.html
- Cyrus IMAP 3.10.3 release notes: https://www.cyrusimap.org/3.10/imap/download/release-notes/3.10/x/3.10.3.html
- Cyrus IMAP 3.8.7 release notes: https://www.cyrusimap.org/3.8/imap/download/release-notes/3.8/x/3.8.7.html
- Debian LTS DLA-4766-1: https://lists.debian.org/debian-lts-announce/2026/09/msg00001.html
- Debian package update: https://tracker.debian.org/news/1793174/accepted-cyrus-imapd-361-4deb12u5-source-amd64-all-into-oldstable-security/
- Ubuntu USN-9513-1: https://ubuntu.com/security/notices/USN-9513-1

Added the nine Cyrus issues confirmed by upstream release notes:
- CVE-2026-47081: XAPPLEPUSHSERVICE mailbox-existence oracle and APNS push hijack. The upstream advisory explicitly states that this does not disclose mailbox message content.
- CVE-2026-47082: Sieve vacation `:fcc` delivery bypasses destination mailbox ACL checks.
- CVE-2026-47083: ESEARCH cross-user folder enumeration and content-existence oracle; matching UIDs can be disclosed, but arbitrary message bodies are not read.
- CVE-2026-47084: non-admin users can invoke LOCALDELETE and delete mailboxes without permission.
- CVE-2026-47085: URLAUTH token forgery for a mailbox lacking an authorization key, using a predictable empty mboxkey.
- CVE-2026-47086: GENURLAUTH can issue tokens without checking ACL_READ on the target mailbox.
- CVE-2026-47087: existing URLAUTH URLs remain usable after the authorizer's mailbox access is revoked.
- CVE-2026-47088: nested MIME comment parsing can read past the message boundary and disclose heap contents to an authenticated user.
- CVE-2026-47089: LISTRIGHTS is not restricted to users with admin rights on the target mailbox and discloses mailbox ACL principals/rights.

Upstream fixes are present in Cyrus IMAP 3.12.3, 3.10.3 and 3.8.7 release lines. Debian backported the fixes to bookworm 3.6.1-4+deb12u5 and trixie 3.10.2-1+deb13u2; Ubuntu publishes release-specific package fixed versions in USN-9513-1. Do not compare only upstream version strings when the distribution has backported patches.

### Scope decisions

- These issues are listed under Cyrus IMAP because they affect the Cyrus IMAP server and its mailbox authorization paths. CVE-2026-47082 is specifically the Sieve vacation `:fcc` delivery path, not a command sent directly by an IMAP client; it is included because it bypasses mailbox ACLs in the same mail-store.
- No exploit transcript or success response was invented. Most issues require an authenticated account, a particular extension, a mailbox ACL state, or Sieve/URLAUTH configuration. The page describes the preconditions and what to check rather than giving destructive mailbox-operation commands.
- Exchange is not given a speculative IMAP-only CVE list. Its IMAP4 service is an optional protocol endpoint of Exchange; vulnerabilities should be tied to the exact Exchange product/build and Microsoft Security Update Guide entry. An NTLM response alone does not prove a specific Exchange build or vulnerability.

### Nmap NTLM script scope

Primary source:
- https://nmap.org/nsedoc/scripts/imap-ntlm-info.html

The official Nmap script documentation states that the script sends an IMAP NTLM authentication request with null credentials and extracts NetBIOS, DNS and OS build information from the NTLMSSP response. It is categorized `default`, `discovery` and `safe`. The article now states this prerequisite and no longer shows a fixed manual Exchange banner/challenge transcript as if it were a reusable server response.


### Cyrus IMAP authentication configuration reference

Primary source:
- https://www.cyrusimap.org/imap/reference/manpages/configs/imapd.conf.html

The article adds a short configuration-review note:
- `allowplaintext` controls cleartext password use. The Cyrus documentation states that, by default, cleartext-password authentication requires TLS/SSL before the mechanisms are advertised or allowed.
- `tls_required` requires a TLS/SSL layer before any authentication mechanism is advertised or allowed.
- These are server configuration values, not values that can be reliably inferred from a remote capability response. The article explicitly separates remote protocol observation from an authorized configuration review.
