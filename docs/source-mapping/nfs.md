# NFS Source Mapping and Editorial Decisions

Status: source-reviewed and standards/tool-doc-checked. Protocol semantics, RPC port behavior, and mount/export options are cross-checked against RFCs, Linux `nfs(5)` / `exports(5)` manuals, and Nmap NSEDoc; not yet runtime-tested against a live NFS target.

## Sources consulted

| Source | Contribution | How SECINDEX uses it |
|---|---|---|
| [HackIndex NFS](https://hackindex.io/services/nfs) | Phase flow (Enumeration / Vulnerability Discovery) and checkpoints (`showmount`, `nfs-ls`, `AUTH_SYS` UID mapping, `no_root_squash`) | Adopts the structured lookup flow in Chinese; keeps defensive configuration checks clear and avoids weaponized SUID-shell instructions |
| [RFC 1813](https://www.rfc-editor.org/rfc/rfc1813) | NFSv3 stateless model, `MOUNT` (program 100005), `NLM`, and `AUTH_SYS` | Ground truth for NFSv3 auxiliary RPC dependencies |
| [RFC 7530](https://www.rfc-editor.org/rfc/rfc7530) & [RFC 8881](https://www.rfc-editor.org/rfc/rfc8881) | NFSv4 single-port (`2049`) consolidation, pseudo-filesystem `/`, and mandatory-to-implement Kerberos (`RPCSEC_GSS`) | Explains why `showmount -e` fails on pure NFSv4 servers and how to mount `TARGET:/` |
| [Nmap nfs-showmount](https://nmap.org/nsedoc/scripts/nfs-showmount.html), [nfs-ls](https://nmap.org/nsedoc/scripts/nfs-ls.html), [nfs-statfs](https://nmap.org/nsedoc/scripts/nfs-statfs.html) | NSE script behavior and NFSv3 permission display | Verified script names and purposes |
| [Linux exports(5)](https://man7.org/linux/man-pages/man5/exports.5.html) | `root_squash`, `no_root_squash`, `all_squash`, `anonuid`/`anongid` | Ground truth for export squashing behavior |

## Editorial decisions

1. **Contrast NFSv3 vs NFSv4 upfront**: Prevents testers from assuming `showmount -e` or `rpcbind` (111) is always required for NFSv4.
2. **Recommend `-o ro` and `-o nolock` for enumeration**: Avoids accidental state modification and avoids NLM lock hangs behind firewalls.
3. **Cross-link RPCBind**: Keeps RPC program discovery (`rpcinfo -p`) concise and links to `/docs/services/directory-auth/rpcbind`.

## Verification status

- Source comparison: completed.
- Protocol semantics: cross-checked against RFC 1813, RFC 7530, RFC 8881.
- Nmap NSE & Linux man-pages: checked against official documentation.
- Live runtime execution: not performed.
