# SMTP 来源研究记录

## 第一轮：HackTricks 底稿

主要来源：[HackTricks — 25, 465, 587 Pentesting SMTP/s](https://book.hacktricks.wiki/en/network-services-pentesting/pentesting-smtp/index.html)

已吸收的操作内容：

- TCP/25、465、587 连接方式及 Banner 获取。
- MX 记录查询。
- Nmap SMTP 命令枚举和 Open Relay 检查。
- NTLM 信息提取。
- MAIL FROM 地址补全导致的内部主机名泄露。
- VRFY、EXPN、RCPT TO 用户枚举。
- smtp-user-enum、Nmap、Metasploit 自动化枚举。
- DSN 退信信息收集。
- 使用 sendEmail / swaks 发送测试邮件的思路。
- SMTP 漏洞 NSE 脚本入口。

暂不纳入本页的内容：

- SMTP Smuggling 的深入解析、复杂解析器差异和邮件头混淆细节不在服务页展开成长篇研究；但常见检测工具、测试条件、MTA 影响版本和修复配置直接放在 SMTP 页面。
- SPF、DKIM、DMARC 只保留 DNS 快速检查命令和邮件头结果检查；完整配置部署指南不在本服务速查展开。
- Zimbra 日志注入、Exim 特定内存漏洞等需要复杂前置条件的研究，在服务页列出识别线索和原始研究链接，不复制长篇漏洞分析。
- 大规模钓鱼活动和持久化操作：不属于本服务的常规渗透测试速查。

## 第二轮：其他备忘录补充

### HackIndex

来源：
- https://hackindex.io/services/smtp
- https://hackindex.io/services/smtp/enumeration
- https://hackindex.io/services/smtp/vulnerability-discovery/smtp-user-enumeration
- https://hackindex.io/services/smtp/vulnerability-discovery/smtp-open-relay
- https://hackindex.io/services/smtp/exploitation/smtp-credential-attacks

吸收内容：

- 对 25、465、587 三个端口分别检查，比较服务 Banner、EHLO 能力和认证方式。
- 明确 587 的 STARTTLS 与 AUTH 检查。
- RCPT TO 用户枚举与 VRFY/EXPN 交叉验证。
- Open Relay 使用 Nmap 自动化检查，并区分 RCPT 阶段接受与完整邮件成功投递。
- SMTP AUTH 认证失败响应（如 535）及成功/失败响应差异。
- Password Spraying、速率限制和账户锁定检查。
- 使用 swaks 手动验证 AUTH LOGIN。

### Hackviser

来源：
- https://hackviser.com/tactics/pentesting/services/smtp

吸收内容：

- Nmap smtp-commands、smtp-enum-users、smtp-ntlm-info。
- VRFY、EXPN、RCPT TO 三种手动枚举方式。
- smtp-user-enum 的三种模式。
- Open Relay 检查及 SMTP AUTH 口令测试。

未吸收其通用 Post-Exploitation、持久化、恶意邮件投递内容；这些不是 SMTP 服务本身必须具备的章节。

### 其他公开备忘录

来源：
- https://github.com/curtishoughton/Penetration-Testing-Cheat-Sheet/blob/master/Enumeration/SMTP/SMTP.md
- https://wiki.altyence.com/smtp
- https://hackwiki.com/02-reconnaissance/enum-network/smtp.html
- https://theopendoor.jaimecarmena.es/en/cheatsheets/enum-red.html
- https://github.com/gunyakit/command-cheatsheet/blob/main/1.Scanning/IT-Ports/25-smtp.md

吸收内容：

- 将 Banner、命令枚举、用户枚举、Open Relay 和认证测试组织成可快速查找的操作。
- 保留 250、252、550 响应码对照。
- 使用 smtp-user-enum 的 VRFY、EXPN、RCPT 模式。
- Open Relay 采用受控外部收件箱验证，避免仅凭 RCPT TO 被接受就下结论。
- 使用 swaks 处理 TLS、认证和邮件提交，避免复杂手工 DATA 过程。

## 当前页面范围

页面目前覆盖：

1. MX 与端口识别。
2. Banner、EHLO、命令能力及 NTLM 信息。
3. 内部主机名泄露。
4. VRFY、EXPN、RCPT TO 用户枚举及自动化工具。
5. DSN 退信信息。
6. Open Relay 验证。
7. TLS 与 AUTH 配置检查。
8. SMTP 漏洞 NSE 入口。
9. Hydra 认证测试、Password Spraying 和 swaks 邮件提交。

页面不建立强制 Post-Exploitation 章节。SMTP Smuggling 检测、常见 MTA CVE、SPF/DKIM/DMARC 快速检查和邮件安全网关/MX 检查均直接纳入 SMTP 服务页；只有解析器差异研究、复杂漏洞利用链等长篇内容才链接原始研究。


### SMTP 交互命令补充

对照 HackTricks 的独立 SMTP Commands 页面，补充常用会话命令表：EHLO/HELO、MAIL FROM、RCPT TO、DATA、RSET、VRFY、EXPN、AUTH、STARTTLS、NOOP、QUIT。保留简短操作作用，不复制其 Postfix XCLIENT 专题内容；该功能属于特定实现扩展，待有足够实际测试资料时再单独决定是否纳入。

来源：
- https://github.com/HackTricks-wiki/hacktricks/blob/master/src/network-services-pentesting/pentesting-smtp/smtp-commands.md


## SMTP 页面后续补充（统一保留在服务页）

根据用户明确的内容边界，服务速查应把实用检测内容放在当前 SMTP 页面，不为方便维护而拆分专题。本轮已经将以下内容直接加入 smtp.mdx：

- SMTP Smuggling：原理一句话、必要的发送端/接收端条件、入站/出站检测工具及结果判断。
- 工具命令已按项目 README 核对：
  - hannob/smtpsmug：目标主机为位置参数；支持 --port、--tls、--test、--list-tests。
  - The-Login/SMTP-Smuggling-Tools：依赖 requirements.txt；支持 --setup-check、--sender-domain、--outbound-smtp-server、--port、--starttls 等参数。
- MTA CVE 快速表：CVE-2023-51764（Postfix）、CVE-2023-51766（Exim）、CVE-2023-51765（Sendmail）、CVE-2019-10149（Exim），列出关键条件和修复线索。
- SPF、DMARC、DKIM、MTA-STS、TLS-RPT DNS 快速检查。
- 邮件安全网关 MX 路由检查与 DSN/邮件头信息收集。

研究资料：
- HackTricks SMTP Smuggling: https://github.com/HackTricks-wiki/hacktricks/blob/master/src/network-services-pentesting/pentesting-smtp/smtp-smuggling.md
- Hanno Böck smtpsmug README/source: https://github.com/hannob/smtpsmug
- The-Login SMTP Smuggling Tools README: https://github.com/The-Login/SMTP-Smuggling-Tools
- Postfix SMTP Smuggling: https://www.postfix.org/smtp-smuggling.html
- Exim CVE-2023-51766 advisory: https://github.com/Exim/exim/blob/master/doc/doc-txt/cve-2023-51766
- NVD CVE-2023-51764: https://nvd.nist.gov/vuln/detail/CVE-2023-51764
- NVD CVE-2023-51765: https://nvd.nist.gov/vuln/detail/CVE-2023-51765
- NVD CVE-2023-51766: https://nvd.nist.gov/vuln/detail/CVE-2023-51766
- Exim CVE-2019-10149: https://www.exim.org/static/doc/security/CVE-2019-10149.txt
- SEC Consult iCloud header smuggling: https://sec-consult.com/blog/detail/from-anyoneicloudcom-spoofing-arbitrary-apple-icloud-identities

Important research notes:
- CVE-2023-51766 Exim is conditional: inbound Exim offers PIPELINING and CHUNKING, DATA is used rather than BDAT, and a relay forwards one of the affected malformed end-of-data sequences. Upstream fixed it in 4.97.1.
- CVE-2023-51764 Postfix requires attention to configuration and package patch state. Official Postfix guidance documents fixed releases 3.8.5, 3.7.10, 3.6.14 and 3.5.24 and recommends smtpd_forbid_bare_newline=normalize, with exclusions considered carefully.
- CVE-2019-10149 affects Exim 4.87–4.91 inclusive, but successful exploitation depends on specific non-default delivery configuration; vendor package backports must be checked.
- SMTP Smuggling scanner results must not be reported as confirmed vulnerability solely because an individual server accepts malformed input. Confirm the A-to-B relay path and raw received message.


## Final SMTP technical review and added coverage

The user's intended scope is confirmed: practical SMTP checks stay together on the SMTP service page. This pass reviewed Nmap NSE docs/source, Postfix SMTP-smuggling guidance, Exim's CVE-2023-51766 advisory, Hydra's SMTP module and the SMTP-smuggling tool READMEs.

### Corrections and additions
- Corrected the Nmap smtp-open-relay sample output to the official 1/16 tests example; the script reports successful test combinations, not a fixed 16/16.
- Quoted Nmap's smtp-enum-users.methods={...} argument so shell brace expansion does not split it.
- Added Nmap smtp-brute for LOGIN, PLAIN, CRAM-MD5, DIGEST-MD5 and NTLM. Marked it as brute/intrusive and included the smtp-brute.auth selector.
- Expanded the Nmap historical vulnerability scan with exact targets:
  - CVE-2010-4344 / CVE-2010-4345: Exim heap overflow and local privilege escalation.
  - CVE-2011-1720: Postfix using Cyrus SASL mechanisms other than PLAIN/LOGIN.
  - CVE-2011-1764: Exim 4.70–4.75 with DKIM enabled.
- Added corresponding CVE and Nmap script links in the reader-facing references.
- Corrected the Microsoft 365 mail-gateway note: assess the tenant's actual MX / Exchange Online Protection route rather than assuming onmicrosoft.com is the relevant MX hostname.
- Added Postfix short-term SMTP-smuggling mitigations:
  - smtpd_data_restrictions = reject_unauth_pipelining
  - smtpd_discard_ehlo_keywords = chunking, silent-discard
  - For applicable releases, smtpd_forbid_unauth_pipelining = yes.
  These reduce command-pipelining attack paths; they do not replace the long-term malformed-line-ending fix.
- Retained the long-term Postfix smtpd_forbid_bare_newline = normalize configuration and exclusions review.
- SMTP Smuggling tool commands were checked against their actual project READMEs. smtpsmug uses host as positional argument, --test, --port, and --tls (implicit TLS). SMTP-Smuggling-Tools takes a recipient address, sends inbound test messages, and requires relay options for outbound checks.

### Sources used for this pass
- Nmap smtp-open-relay: https://nmap.org/nsedoc/scripts/smtp-open-relay.html
- Nmap smtp-enum-users: https://nmap.org/nsedoc/scripts/smtp-enum-users.html
- Nmap smtp-brute: https://nmap.org/nsedoc/scripts/smtp-brute.html
- Nmap smtp-vuln-cve2010-4344: https://nmap.org/nsedoc/scripts/smtp-vuln-cve2010-4344.html
- Nmap smtp-vuln-cve2011-1720: https://nmap.org/nsedoc/scripts/smtp-vuln-cve2011-1720.html
- Nmap smtp-vuln-cve2011-1764: https://nmap.org/nsedoc/scripts/smtp-vuln-cve2011-1764.html
- Postfix SMTP Smuggling: https://www.postfix.org/smtp-smuggling.html
- Exim CVE-2023-51766: https://github.com/Exim/exim/blob/master/doc/doc-txt/cve-2023-51766
- NCSC Exim vulnerabilities: https://www.ncsc.gov.uk/news/exim-mail-server-vulnerabilities-advisory
- CSA Singapore CVE-2019-10149: https://www.csa.gov.sg/alerts-and-advisories/alerts/al-2020-018/
- Hanno Böck smtpsmug: https://github.com/hannob/smtpsmug
- SMTP Smuggling Tools: https://github.com/The-Login/SMTP-Smuggling-Tools

This is a source review and documentation correction pass; no live SMTP server was tested.


## Final reader-facing cleanup

- Kept all SMTP-specific practical material in `smtp.mdx`; no separate topic pages were created.
- Removed the Postfix server-administration configuration subsection after the user clarified that defensive configuration guidance is outside this penetration-testing quick reference. The SMTP Smuggling detection methods and relevant CVEs remain.
- Rechecked Nmap `smtp-brute` arguments against the script: `smtp-brute.auth` selects LOGIN, PLAIN, CRAM-MD5, DIGEST-MD5 or NTLM; the script is categorized `brute` and `intrusive`.
- Rechecked `smtp-enum-users`: the default method order is RCPT, VRFY, EXPN; valid method argument is a Lua table and the CLI argument is quoted to protect shell braces.
- Rechecked Metasploit `smtp_enum`: it is a VRFY/EXPN/RCPT username-enumeration module and uses `USER_FILE`; avoid describing it as a credential brute-force module.
- Rechecked `smtp-open-relay`: official example output is `Server is an open relay (1/16 tests)`, which means one of the predefined sender/recipient combinations succeeded, not that all tests succeeded.
- Rechecked SMTP Smuggling Scanner README: inbound tests send ordinary and smuggled test messages to the supplied mailbox; outbound tests require an outbound SMTP server, sender, authentication and recipient. Setup-check and actual smuggling checks are separate commands.
- Reformatted representative SMTP sessions so the command and server response are separated by a blank line, consistent with SECINDEX's command-block style.

Sources:
- Nmap smtp-brute source: https://github.com/nmap/nmap/blob/master/scripts/smtp-brute.nse
- Nmap smtp-enum-users source: https://github.com/nmap/nmap/blob/master/scripts/smtp-enum-users.nse
- Nmap smtp-open-relay source: https://github.com/nmap/nmap/blob/master/scripts/smtp-open-relay.nse
- Metasploit smtp_enum source: https://github.com/rapid7/metasploit-framework/blob/master/modules/auxiliary/scanner/smtp/smtp_enum.rb
- SMTP Smuggling Tools README: https://github.com/The-Login/SMTP-Smuggling-Tools
- smtpsmug README: https://github.com/hannob/smtpsmug


## Scope correction

Postfix server-administration configuration examples and short-term/long-term defensive settings were removed from the reader-facing SMTP page after the user clarified that they are not part of this penetration-testing quick reference. SMTP Smuggling detection commands, exploit conditions, CVEs and external technical references remain. Do not re-add Postfix main.cf administration instructions to the service page.
