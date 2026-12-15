# Public Cheatsheet & Knowledge References

Research date: 2026-12-15

## Purpose

SECINDEX is a Chinese-language knowledge organization and quick-reference project for personal use. The goal is to **collect, study, translate/adapt and reorganize substantial, useful public pentesting knowledge into one coherent Chinese reference system**.

This is not primarily a link directory, and it is not a project to recreate every specialist cheatsheet.

The most valuable sources are broad references that contain real explanatory material, testing methodology, enumeration paths, command examples, attack workflows and cross-topic relationships. They may be websites or GitHub-only Markdown repositories.

## 1. What we want to collect and organize

Prioritize sources with substantial content and reusable learning/reference value:

- broad pentesting knowledge bases (services, Web, Linux, Windows, AD, internal network);
- methodology-oriented guides and checklists;
- topic-specific cheatsheets with commands and practical workflows;
- GitHub-only repositories containing detailed Markdown notes;
- official learning materials that explain testing concepts and demonstrate practical validation.

SECINDEX should produce original Chinese notes that preserve the source's technical meaning, terminology, useful organization and practical detail. It should not merely link away to the source, nor blindly translate entire repositories without editorial review.

## 2. What we generally should NOT recreate

Some specialist projects already solve a narrow lookup problem exceptionally well. They are not priority targets for duplication.

### GTFOBins
- Website: https://gtfobins.github.io/
- Repository: https://github.com/GTFOBins/GTFOBins.github.io
- Scope: Unix binaries and their documented functions/contexts.
- Decision: do not recreate its binary database or interface. When a SECINDEX Linux topic needs a binary-specific reference, link to GTFOBins. Only write broader contextual material if it adds value beyond that specialist index.

### LOLBAS
- Website: https://lolbas-project.github.io/
- Repository: https://github.com/LOLBAS-Project/LOLBAS
- Scope: Windows binaries, scripts and libraries and their documented behaviors.
- Decision: do not build a parallel LOLBAS catalog. Link to it when appropriate. Do not research its entire dataset merely to design the Windows host taxonomy.

These projects are examples of excellent specialist indexes. Their existence is a reason not to duplicate them.

## 3. High-priority broad references

### HackTricks
- Website: https://book.hacktricks.wiki/
- Repository: https://github.com/HackTricks-wiki/hacktricks
- Format: broad website and Markdown source repository.
- Coverage: network services, Web, Linux, Windows, Active Directory, internal network, methodology and many specialist topics.
- SECINDEX use: one of the main breadth references. Inspect relevant chapters, reorganize into the SECINDEX taxonomy and write concise but sufficiently detailed Chinese quick references. Do not copy its entire navigation tree or assume every topic deserves a standalone SECINDEX page.

### InternalAllTheThings
- Repository: https://github.com/swisskyrepo/InternalAllTheThings
- Format: GitHub-only Markdown cheatsheets.
- Description: Active Directory and Internal Pentest Cheatsheets.
- Coverage: AD and internal pentest techniques, command examples and related workflows.
- SECINDEX use: major source for Chinese AD/internal notes. Preserve useful technical details and command context while reorganizing the navigation around our own taxonomy.

### The Hacker Recipes
- Website: https://www.thehacker.recipes/
- Repository: https://github.com/The-Hacker-Recipes/The-Hacker-Recipes
- Format: structured website and source repository.
- Coverage: practical offensive-security recipes, especially Active Directory, Windows and related enterprise attack paths.
- SECINDEX use: important complementary source for AD/Windows procedures and relationships. Compare its explanations and command workflows with HackTricks and official tool documentation.

### PayloadsAllTheThings
- Repository: https://github.com/swisskyrepo/PayloadsAllTheThings
- Format: GitHub-only Markdown and payload collections.
- Coverage: Web vulnerabilities, payload variants, bypasses, injection families and other practical exploitation references.
- SECINDEX use: use substantive topic notes and payload examples when they add value to Chinese vulnerability pages. Do not treat its folder hierarchy as our Web taxonomy, and do not reduce it to a link-only reference.

### PortSwigger Web Security Academy
- Website: https://portswigger.net/web-security/
- Format: structured learning website with detailed topic explanations and labs.
- Coverage: Web vulnerability concepts, testing methodology and practical examples.
- SECINDEX use: major Web source. Translate/adapt useful explanations and practical testing knowledge into concise Chinese quick-reference pages. Preserve distinctions among vulnerability types and testing contexts.

### OWASP Web Security Testing Guide
- Website: https://owasp.org/www-project-web-security-testing-guide/
- Repository: https://github.com/OWASP/wstg
- Format: formal testing guide and source repository.
- Coverage: systematic Web application testing domains.
- SECINDEX use: completeness and methodology reference. Use it to check what testing areas are missing, not as the only page hierarchy.

### Awesome Pentest Cheat Sheets
- Repository: https://github.com/coreb1t/awesome-pentest-cheat-sheets
- Format: curated GitHub link collection.
- SECINDEX use: discovery index for finding further specialist and GitHub-only cheatsheets. It is a source directory, not itself a technical authority. Follow promising links and inspect the original source.

## 4. Domain-specific supplementary references

These sources are useful for particular topics, but should not automatically become a whole-domain content model.

### Linux host security
- HackTricks Linux sections: https://book.hacktricks.wiki/
- Linux man-pages: https://man7.org/linux/man-pages/
- PEASS-ng: https://github.com/peass-ng/PEASS-ng
- Linux privilege-escalation community notes (candidate references):
  - https://github.com/m3dium/linux-privilege-escalation-checklist
  - https://github.com/isch1zo/Linux-PrivEsc-cheatsheat
  - https://github.com/r1sh1x/Linux-Privilege-Escalation-Field-Manual

Use broad guides and checklists for methodology and topic coverage. Use PEASS-ng as a source of enumeration checks, not as a replacement for manual understanding. Use GTFOBins only for its specialist binary lookup.

### Windows host security
- HackTricks Windows sections: https://book.hacktricks.wiki/
- The Hacker Recipes: https://www.thehacker.recipes/
- Windows Local Privilege Escalation Cookbook: https://github.com/nickvourd/Windows-Local-Privilege-Escalation-Cookbook
- Microsoft Learn: https://learn.microsoft.com/
- PEASS-ng: https://github.com/peass-ng/PEASS-ng

Use broad host-security guides and cookbooks to organize enumeration and local privilege escalation. Verify Windows behavior and commands against Microsoft documentation and suitable test environments. LOLBAS remains a specialist link-out, not a catalog to reproduce.

### Active Directory
- HackTricks AD sections: https://book.hacktricks.wiki/
- InternalAllTheThings: https://github.com/swisskyrepo/InternalAllTheThings
- The Hacker Recipes: https://www.thehacker.recipes/
- Active Directory Exploitation Cheat Sheet: https://github.com/Tib3rius/Active-Directory-Exploitation-Cheat-Sheet
- BloodHound documentation: https://bloodhound.specterops.io/
- Impacket: https://github.com/fortra/impacket
- Microsoft Learn: https://learn.microsoft.com/

These should be compared to build a Chinese AD knowledge base with clear distinctions among directory objects, authentication, authorization, delegation, GPO, AD CS, trust and lateral movement.

### Web security
- PortSwigger Web Security Academy: https://portswigger.net/web-security/
- OWASP WSTG: https://owasp.org/www-project-web-security-testing-guide/
- HackTricks Web sections: https://book.hacktricks.wiki/
- PayloadsAllTheThings: https://github.com/swisskyrepo/PayloadsAllTheThings

These sources complement one another: structured learning and labs, formal testing coverage, broad technique discovery, and practical payload variants.

### Services and network
- HackTricks Network Services: https://book.hacktricks.wiki/
- Nmap Reference Guide: https://nmap.org/book/man.html
- Nmap source: https://github.com/nmap/nmap
- Protocol standards and vendor documentation.
- Impacket: https://github.com/fortra/impacket
- NetExec: https://github.com/Pennyw0rth/NetExec

Use HackTricks for topic discovery and practical service testing; use standards/vendor docs and official tool docs for technical verification.

## 5. Source use: Chinese adaptation, not shallow summaries

For each substantial source topic:

1. Identify the exact upstream chapter/file and its scope.
2. Preserve the source's actual technical distinctions and terminology.
3. Translate/adapt into clear Chinese; retain English names for protocols, flags, tools and standard concepts.
4. Keep practical commands, parameters, conditions and workflow relationships that make the topic useful.
5. Remove repetition and unrelated narrative, but do not over-compress technical steps into vague summaries.
6. Add context or corrections only when independently supported; clearly distinguish editorial additions from source-derived content.
7. Link the original source and record its license/attribution requirements.
8. Verify commands against current official tool documentation; do not claim execution testing unless actually performed.

## 6. Source quality and reuse

### Authority levels

1. **Authoritative:** protocol standards, vendor documentation, official tool documentation, Microsoft Learn, IANA, OWASP standards.
2. **Established specialist knowledge base:** HackTricks, PortSwigger Academy, The Hacker Recipes, InternalAllTheThings, PayloadsAllTheThings.
3. **Community cheatsheets:** useful for discovery and alternate workflows; verify every technical claim.
4. **Personal notes and unmaintained repositories:** research leads only.

### License rules

- Public GitHub access does not mean public domain.
- Check the license of each repository and the specific files being adapted.
- Preserve attribution and notices where required.
- Do not copy large amounts of prose, diagrams, screenshots or code without confirming license compatibility.
- Prefer original Chinese writing based on researched sources; where a translation or derivative is permitted, follow the upstream license exactly.

## 7. Research priority

For current SECINDEX planning, prioritize:

1. HackTricks — broad coverage across services, Web, Linux, Windows, AD and internal network.
2. PortSwigger + OWASP WSTG — Web.
3. InternalAllTheThings + The Hacker Recipes — AD and internal network.
4. PayloadsAllTheThings — Web vulnerability detail and payload variants.
5. Domain-specific community cookbooks — fill clearly identified gaps.

Do not spend research time cataloguing all entries in GTFOBins or LOLBAS. They are already good specialist resources and should be linked when useful.
