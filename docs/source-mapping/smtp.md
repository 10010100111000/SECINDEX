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

- SMTP Smuggling：独立攻击技术，后续应建立专题并从 SMTP 页面链接。
- SPF、DKIM、DMARC 的完整配置分析：属于邮件域名身份验证/邮件安全专题，不在 SMTP 服务速查中展开。
- Zimbra 日志注入、Exim 特定内存漏洞等长篇漏洞分析：保留为独立漏洞专题候选，不在服务首页复制完整利用研究。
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

页面不建立强制 Post-Exploitation 章节。SMTP Smuggling、SPF/DKIM/DMARC、特定 MTA 漏洞利用保留为独立专题或后续链接候选。


### SMTP 交互命令补充

对照 HackTricks 的独立 SMTP Commands 页面，补充常用会话命令表：EHLO/HELO、MAIL FROM、RCPT TO、DATA、RSET、VRFY、EXPN、AUTH、STARTTLS、NOOP、QUIT。保留简短操作作用，不复制其 Postfix XCLIENT 专题内容；该功能属于特定实现扩展，待有足够实际测试资料时再单独决定是否纳入。

来源：
- https://github.com/HackTricks-wiki/hacktricks/blob/master/src/network-services-pentesting/pentesting-smtp/smtp-commands.md
