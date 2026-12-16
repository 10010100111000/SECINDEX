# Content Standards

## 1. Page purpose

A page answers a concrete penetration-testing lookup need quickly. SECINDEX is a Chinese-language, HackTricks-style technical reference with a more deliberate retrieval structure; it is not a textbook, operating-system command manual or full vendor manual.

Good page units include one service (SMB, DNS, SSH), one vulnerability/technique (SQL injection, SSRF, Kerberoasting), one host-testing topic, one tool, or one focused operation with independent reuse value.

Do not split every command or every article subsection into its own page.

## 2. Page-type outlines

Templates are starting points, not mandatory identical outlines.

### Service page

Select relevant sections only:
- port/protocol facts;
- service identification;
- unauthenticated access checks, if relevant;
- enumeration targets and commands;
- authenticated checks, if relevant;
- configuration weaknesses / known vulnerability paths;
- exploitation and follow-on paths, if relevant;
- related tools and topics.

### Web vulnerability page

Select relevant sections:
- affected input/sink or attack surface;
- quick detection and validation;
- useful variants and contexts;
- concise test workflow;
- relevant bypasses/edge cases;
- tool-assisted checks;
- links to payloads and adjacent topics.

Explain only what is needed to use the reference correctly, but do not over-compress useful technical detail.

### Host testing page

- identify the practical testing question;
- show relevant enumeration/check commands;
- include both native OS commands and external security-tool commands where useful;
- keep discovery conditions, validation and exploitation together when they form one practical technique;
- explain relevant prerequisites and platform/version caveats;
- link external tools to their canonical Tools pages;
- link adjacent service, AD and Internal Network topics.

Do not write a generic paragraph saying host topics “use native commands”. Simply present relevant commands and tools in context.

### Tool page

- common task commands first;
- high-value parameters and syntax notes;
- tool-specific features (e.g. Nmap NSE, Burp Repeater, NetExec protocols);
- concise chained workflow only when commonly used;
- version caveats and official references.

Do not include product history, exhaustive option catalogs, copied help output or generic output-interpretation chapters.

### Workflow/checklist page

- objective and scope;
- ordered checks only when the task is genuinely sequential;
- links to canonical service/technique/tool pages;
- branch/return conditions where workflow is iterative.

A workflow page aggregates canonical content; it does not duplicate command blocks.

## 3. Command blocks

- Commands must be complete and syntactically plausible for the stated environment.
- Use consistent placeholders such as TARGET, DOMAIN, USER, WORDLIST, LHOST and LPORT.
- State context (local/remote, authenticated/anonymous, Linux/Windows, TCP/UDP) when it affects execution.
- Show native commands and external tool commands in the topic where they are relevant.
- Link external tool names to their canonical Tools pages, but keep the executable command visible in context.
- Separate alternatives when they differ materially.
- Do not use editorial placeholders such as [insert command here].
- Do not invent flags. Verify syntax against authoritative documentation.
- Avoid long command lists that differ only cosmetically.

## 4. Right-side TOC

Good:
- Discover live hosts
- Scan selected TCP ports
- Scan all TCP ports
- Identify service versions
- Enumerate SMB shares
- Query LDAP users

Avoid:
- High-frequency commands
- Common usage
- Result interpretation
- Advanced content
- Other information

Use heading text that lets readers decide whether a section is relevant without reading the body.

## 5. Density and typography

- Prioritize scanability and information density.
- Use compact tables and multi-column name indexes when they speed up lookup.
- Tool-name index: names/aliases only; no purpose descriptions or category badges.
- Tool homepage: name index first; task/methodology navigation below.
- Keep descriptions short and only when they disambiguate.
- Do not fill space with promotional cards or generic introductions.

## 6. Canonical content and cross-links

A topic has one canonical page. It may appear in several indexes through metadata and links.

Examples:
- Generic Kerberos service identification: Services & Ports.
- Kerberos in AD authentication/attacks: Active Directory.
- NetExec: one Tools article, linked from SMB, LDAP, credential validation and lateral access.
- SUID: Linux Host Security; GTFOBins can be linked as a binary/function reference.

Cross-links clarify relationships; they do not create duplicate copies.

## 7. Metadata baseline

Suggested frontmatter (only applicable fields should be used):

~~~yaml
---
title: SMB
type: service
aliases:
  - microsoft-ds
ports:
  - number: 445
    protocol: tcp
  - number: 139
    protocol: tcp
platforms:
  - windows
  - linux
phases:
  - service-enumeration
  - vulnerability-validation
related:
  - tools/netexec
  - services/kerberos
sources:
  - https://www.samba.org/
verification:
  status: source-checked
  checked_at: YYYY-MM-DD
---
~~~

Define and validate the actual schema before bulk authoring.

## 8. Language and source depth

- Chinese is the primary explanatory language.
- Preserve standard English names for protocols, tools, flags, Windows objects and security concepts.
- Do not translate tool names, command names, protocol identifiers or standard acronyms.
- Preserve useful technical detail from strong references; do not turn substantive procedures into shallow summaries.
- Reorganize source material for better retrieval rather than copying its navigation structure.
- Cite/link upstream sources and follow their licenses when adapting material.
- Keep terminology consistent across pages.


## 9. Execution context and content ownership

Classify an article by the target and testing objective, not by the operating system where a command happens to run.

- SMB enumeration remains in Services & Ports → SMB, whether the client command runs on Linux or Windows.
- LDAP service queries remain in Services & Ports → LDAP; AD domain object enumeration belongs in Active Directory.
- Local Windows process/user/service enumeration belongs in Host Security → Windows.
- A PowerShell command querying a remote Windows host remains in the relevant target-topic page; execution location does not change the topic's canonical domain.

Where useful, annotate individual command blocks with optional context: execution platform, execution location, target platform, target service/protocol, access requirement and operation. These are optional command-level attributes, not mandatory article sections.

Do not force every article to have separate “local” and “remote” sections. Use them only when both execution modes are meaningful and the distinction helps the reader.


## 10. Service reference article pattern

For Services & Ports, use a phase-oriented flow inspired by practical service references such as HackIndex, while preserving SECINDEX's own structure and Chinese explanations. Use only phases supported by the service's actual attack surface. Common phases are Basic Information, Enumeration, Vulnerability Discovery and Exploitation. **Post-Exploitation is not a default service section**; include follow-on actions only when they are a direct, service-specific part of the testing workflow and have concrete commands or checks. Do not add generic credential harvesting, lateral movement or persistence sections merely to complete a template.

Each operation should have:
- a concrete right-TOC heading naming the check or action;
- a short statement of what it establishes;
- a minimal, verified command or protocol exchange;
- relevant prerequisites and transport/authentication context;
- expected evidence or the next decision, only when it helps;
- safe handling notes for state-changing commands.

Preserve useful technical depth from HackTricks and other reliable cheatsheets, but distinguish upstream reference material from independent verification. Use RFCs and vendor/tool documentation for protocol semantics and command syntax. Do not copy text verbatim; reorganize, explain and cite sources.


## 11. Multi-source research and source traceability

Do not build a service article from a single cheatsheet. For each service, compare HackTricks, HackIndex, at least one additional reputable cheatsheet/practical reference, and the applicable RFC/vendor/official tool documentation. Use cheatsheets to discover practical checks and useful organization; use standards and official documentation to settle protocol semantics, command behavior and tool options.

Create a source-mapping note for each researched service. Record each source's actual contribution, conflicting claims, what SECINDEX adopted or intentionally omitted, and the verification state. Do not silently merge incompatible advice or copy upstream prose. Preserve useful technical depth, rewrite in Chinese, and explain only the prerequisites and command effects needed to perform the check. Do not turn a cheatsheet into protocol theory or general security education.

Use separate labels for source-reviewed, standards/tool-doc-checked and live-tested. A successful build or reading official documentation does not mean commands were executed against a live service.


## 12. Interactive protocol commands in Enumeration

When a service exposes an interactive text protocol or command shell (for example POP3, SMTP, IMAP, FTP, Redis, Memcached, PostgreSQL psql, or an LDAP client), its service article must include a compact command quick-reference in the **Enumeration** phase.

- List the common commands a tester can enter after connecting, grouped by practical purpose (capability discovery, listing/querying, reading, authentication, session control, etc.).
- Show concise syntax and a one-line description; include a short interactive session where it materially helps.
- Include commands relevant to later authenticated use when they are part of the same protocol, but clearly label authentication prerequisites and transport requirements.
- Identify state-changing or destructive commands (delete, write, reset, publish, send, shutdown) and warn about their effects. Do not present them as routine read-only enumeration.
- Do not reproduce the entire protocol command set in the article. End the quick-reference with a link to the authoritative complete command reference (RFC, official protocol documentation, or official implementation manual).
- The complete command reference link is a lookup destination, not a substitute for listing the common commands locally.
- Apply this only where an interactive command set exists. Do not force artificial command lists onto services that are primarily queried through other interfaces.

This rule is service-specific content guidance. It does not mean every service page must have identical headings or identical command tables.


## 13. 命令说明必须可直接执行和判断

服务速查正文的命令说明必须让读者一眼知道“输入什么、查看什么、得到什么”。禁止把说明写成泛泛的概念解释或 AI 式提醒。

### 命令表写法

- 命令列写出完整命令和参数占位符，例如 `TOP <message-number> <line-count>`，不能只写 `TOP`。
- 作用列说明具体对象和结果，例如“列出邮箱中每封邮件的编号与字节数”，不能写“查看邮件列表”。
- 参数需要区分时，直接解释参数，例如“第一个参数是邮件编号，第二个参数是要读取的正文行数”。
- 交互式命令按真实执行顺序排列，必要时给出一段可直接复制的会话。
- 认证命令注明所需身份、凭据和加密连接要求。
- 有状态副作用的命令必须明确写出改变什么状态、何时提交、如何撤销。
- 同一个命令不要在多个章节重复解释；Enumeration 给完整常用命令表，后续章节直接引用并展示具体使用链。

### 禁止的写法

避免以下空泛句式：
- “并非所有服务都支持……”
- “没有输出不代表服务异常。”
- “根据实际情况进行判断。”
- “可结合环境进一步分析。”
- “注意相关配置和安全风险。”
- “这可能泄露一些信息。”
- “具体行为取决于实现。”（除非紧接着列出需要核实的具体差异）

如果功能确实有前提，直接写前提和对应检查方法。例如：“Nmap 的 pop3-ntlm-info 通过 NTLM 认证交换提取主机名、域名和 Windows 版本；使用该脚本：……” 不要写一段没有操作价值的免责声明。

### 来源和事实核对

- 命令语法与参数必须对照官方工具文档或源代码核实。
- 协议命令与响应含义对照 RFC/官方协议手册。
- Cheatsheet 用来发现测试操作和常见利用链，不直接当作所有技术事实的最终依据。
- 不要将来源中的操作描述改写成含糊的“可能”“通常”“视情况”；先核实，再给出明确适用条件。
- 若某个命令的准确语法或行为无法核实，暂不放入正文，不能用猜测填充。


## 14. 上游资料的研究与正文呈现方式

- HackTricks、HackIndex、Hackviser、其他 cheatsheet 是内部研究素材，不是最终正文的署名来源列表。
- 正文必须由 SECINDEX 自己用中文编写，按本项目确定的检索和操作逻辑重新组织；不得把上游标题、英文段落或页面结构直接搬进正文。
- 默认不在服务正文末尾罗列“参考了哪些 cheatsheet”，也不在每个段落后标注上游网站。上游对照记录放在仓库内部的 source-mapping 文档中。
- 正文保留对读者有直接帮助的权威操作手册链接，例如 RFC 的完整命令表、Nmap NSE 脚本说明、工具官方参数文档。它们是进一步查阅入口，不是把正文内容外包给外链。
- 研究顺序采用增量方式：先选一份高质量 cheatsheet 作为基准，完整梳理其有价值的服务操作；整理成 SECINDEX 中文初稿后，再逐一查看其他资料，只补充确实有价值且核实过的遗漏。不要一开始把多个来源的内容机械拼接。
- 正文使用中文标题和说明。保留必要的英文协议名、命令、参数、产品名和业内通用术语；避免整篇使用英文阶段标题。
- 不设置没有该服务专属内容的阶段。服务没有后利用操作就不写“后利用”；没有独立漏洞检查就不为凑章节添加“漏洞发现”。


## 15. 命令、交互输入与输出的排版规范

### 命令与输出

- Shell 命令和对应输出必须放在同一个代码块中。
- 命令与输出之间空一行，形成明确的视觉分隔。
- 不要把一条命令、输出示例拆成前后两个代码块。
- 输出只保留对判断有用的关键行；扫描器启动横幅、进度条、耗时、冗长握手细节等无关内容可以省略。
- 输出后紧接一条简短说明，指出需要关注的字段、状态或结果。不要把输出逐字翻译一遍。
- 只有来源资料确实提供输出，或输出已通过工具/测试环境核实，才展示具体输出。来源没有输出时只保留命令，不要为了版面完整而编造输出。
- 若使用经过整理的代表性输出，应明确标注“示例输出”，不能伪装成真实目标的扫描结果。

### Shell 提示符与执行环境

- Linux/macOS Shell 使用 `$ ` 提示符。
- Windows CMD 使用 `C:\>` 或具体工作目录提示符。
- Windows PowerShell 使用 `PS C:\>`。
- 不得把 CMD、PowerShell 和 Bash 语法混在同一个命令块中；不同环境分别标注并分别展示。
- 只有在确实需要展示 Windows 原生命令时，才给 CMD/PowerShell 示例，不要为了格式而机械提供 Windows 版本。

### 交互式协议会话

- 连接命令、服务端欢迎信息、用户输入、服务端响应必须放在同一个代码块中，保证读者可以按顺序完整复现。
- 连接命令以对应 Shell 提示符开头；连接建立后的协议命令是会话输入，不加 Shell 提示符。
- 每一组交互命令和对应响应之间空一行。例如 USER、PASS 登录必须在同一个会话块中展示，不得把登录命令孤立到另一个代码块。
- 不要使用“依次输入：”后另起一个没有连接上下文的代码块。
- 不要把协议交互命令误标为 Bash、CMD 或 PowerShell 命令。
- 多步骤操作必须包含必要的上下文，例如先连接哪个端口、是否 TLS、认证成功后再执行哪些命令。

### 示例结构

~~~console
$ nc -nv TARGET 110

+OK POP3 server ready.

USER username
+OK

PASS password
+OK Logged in.

STAT
+OK 2 1807
~~~

上面仅展示排版结构；具体 Banner 和响应必须来自所引用资料或实际测试，不得直接将占位输出当作真实产品输出。
