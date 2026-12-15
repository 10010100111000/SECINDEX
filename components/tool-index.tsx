'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';

const tools = [
  ['Amass', '/docs/tools/recon/amass'],
  ['Arjun', '/docs/tools/web-discovery/arjun'],
  ['BBOT', '/docs/tools/recon/bbot'],
  ['BloodHound', '/docs/tools/active-directory/bloodhound'],
  ['Burp Suite', '/docs/tools/web-testing/burp-suite'],
  ['Caido', '/docs/tools/web-testing/caido'],
  ['Certipy', '/docs/tools/active-directory/certipy'],
  ['Chisel', '/docs/tools/pivoting/chisel'],
  ['enum4linux-ng', '/docs/tools/services/enum4linux-ng'],
  ['ffuf', '/docs/tools/web-discovery/ffuf'],
  ['Feroxbuster', '/docs/tools/web-discovery/feroxbuster'],
  ['Gobuster', '/docs/tools/web-discovery/gobuster'],
  ['Hashcat', '/docs/tools/passwords/hashcat'],
  ['Impacket', '/docs/tools/services/impacket'],
  ['John the Ripper', '/docs/tools/passwords/john'],
  ['Ligolo-ng', '/docs/tools/pivoting/ligolo-ng'],
  ['Masscan', '/docs/tools/scanning/masscan'],
  ['NetExec', '/docs/tools/services/netexec'],
  ['Nmap', '/docs/tools/scanning/nmap'],
  ['Nuclei', '/docs/tools/web-testing/nuclei'],
  ['Proxychains-ng', '/docs/tools/pivoting/proxychains'],
  ['Rubeus', '/docs/tools/active-directory/rubeus'],
  ['RustScan', '/docs/tools/scanning/rustscan'],
  ['Seatbelt', '/docs/tools/host/seatbelt'],
  ['sqlmap', '/docs/tools/web-testing/sqlmap'],
  ['Subfinder', '/docs/tools/recon/subfinder'],
  ['tcpdump', '/docs/tools/traffic/tcpdump'],
  ['Wireshark', '/docs/tools/traffic/wireshark'],
  ['WinPEAS', '/docs/tools/host/winpeas'],
].sort((a, b) => a[0].localeCompare(b[0]));

export function ToolIndex() {
  const [query, setQuery] = useState('');
  const visible = useMemo(
    () => tools.filter(([name]) => name.toLowerCase().includes(query.trim().toLowerCase())),
    [query],
  );

  return (
    <section className="not-prose my-6 space-y-4">
      <div className="flex items-center gap-3">
        <input
          aria-label="搜索工具名称"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="搜索工具名称或别名"
          className="h-10 w-full max-w-md rounded-lg border bg-fd-background px-3 text-sm outline-none transition focus:border-fd-primary"
        />
        <span className="shrink-0 text-xs tabular-nums text-fd-muted-foreground">{visible.length} 个</span>
      </div>
      <div className="grid grid-cols-2 gap-x-4 gap-y-2 border-y py-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
        {visible.map(([name, href]) => (
          <Link key={name} href={href} className="truncate text-sm font-medium text-fd-foreground hover:text-fd-primary hover:underline">
            {name}
          </Link>
        ))}
        {visible.length === 0 && <p className="col-span-full py-4 text-sm text-fd-muted-foreground">没有匹配的工具</p>}
      </div>
    </section>
  );
}
