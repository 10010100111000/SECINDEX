# SMB Source Mapping and Editorial Decisions

Status: source-reviewed and tool-doc-checked. Commands, NSE scripts, and CVE prerequisites are cross-checked against Nmap NSEDoc, Samba documentation, and vendor advisories; not yet runtime-tested against a live SMB target.

## Sources consulted

| Source | Contribution | How SECINDEX uses it |
|---|---|---|
| [HackIndex SMB](https://hackindex.io/services/smb) | Phase progression (Enumeration / Vulnerability Discovery) and practical checkpoints (null sessions, shares, signing, MS17-010, SMBGhost, Samba) | Adopts the structured testing flow in Chinese; keeps AD-specific lateral movement and relay exploitation linked to Active Directory per `CROSS-DOMAIN-BOUNDARIES.md` |
| [Nmap smb-protocols](https://nmap.org/nsedoc/scripts/smb-protocols.html) | SMBv1/v2/v3 dialect probing | Verified script name and dialect list |
| [Nmap smb-security-mode](https://nmap.org/nsedoc/scripts/smb-security-mode.html) & [smb2-security-mode](https://nmap.org/nsedoc/scripts/smb2-security-mode.html) | Message signing configuration checks | Ground truth for distinguishing `enabled and required` vs `enabled but not required` |
| [Nmap smb-enum-shares](https://nmap.org/nsedoc/scripts/smb-enum-shares.html) | Anonymous vs restricted share enumeration | Script behavior and share access classification |
| [Nmap smb-vuln-ms17-010](https://nmap.org/nsedoc/scripts/smb-vuln-ms17-010.html) | Safe MS17-010 detection | Detection method and affected Windows versions |
| [Microsoft MS17-010](https://learn.microsoft.com/en-us/security-updates/securitybulletins/2017/ms17-010) & [CVE-2020-0796](https://www.cve.org/CVERecord?id=CVE-2020-0796) | Exact affected scope and preconditions | Ensures version and feature prerequisites (SMBv1 / SMBv3.1.1 compression) are stated accurately |
| [Samba CVE-2017-7494](https://www.samba.org/samba/security/CVE-2017-7494.html) | Samba version range and writable-share precondition | States exact version range (`3.5.0` before `4.6.4`/`4.5.10`/`4.4.14`) and writable share condition |

## Editorial decisions

1. **Enforce Cross-Domain Boundaries**: AD-specific user/group attacks, Kerberos delegation, NTLM relay chains, and lateral execution (`psexec`/`wmiexec`) belong in Active Directory and Tools, linked rather than duplicated here.
2. **Separate TCP/445 and TCP/139**: Clarifies Direct Hosted SMB vs NetBIOS Session Service without merging NetBIOS Name Service (`137/udp`) into SMB.
3. **Actionable right-side TOC**: Every heading names a concrete check (`服务识别与方言探测`, `匿名与空会话共享枚举`, `连接共享与列举文件`, `认证后共享与权限检查`, `SMB 消息签名未强制要求`, `SMBv1 启用与已知高危漏洞核对`).

## Verification status

- Source comparison: completed.
- Nmap NSE & Samba CLI flags: checked against official documentation.
- Live runtime execution: not performed.
