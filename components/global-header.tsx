'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';

const primary = [
  { label: '服务与端口', href: '/docs/services' },
  { label: 'Web', href: '/docs/web' },
  { label: '工具', href: '/docs/tools' },
  { label: '载荷', href: '/docs/payloads' },
  { label: '决策树', href: '/docs/decision-trees' },
];

const system = [
  { label: '主机', href: '/docs/host' },
  { label: 'Active Directory', href: '/docs/active-directory' },
  { label: '内网', href: '/docs/internal-network' },
];

function activePath(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function GlobalHeader() {
  const pathname = usePathname();
  const [systemOpen, setSystemOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const systemActive = system.some((item) => activePath(pathname, item.href));

  return (
    <header
      id="secindex-global-header"
      className="[grid-area:header] sticky top-0 z-50 w-full border-b bg-fd-background/95 text-fd-foreground backdrop-blur"
    >
      <div className="mx-auto flex h-14 max-w-[1600px] items-center gap-8 px-5">
        <Link href="/docs/services" className="flex shrink-0 items-center gap-2 font-semibold tracking-tight">
          <span className="flex size-7 items-center justify-center rounded-md bg-fd-primary text-xs font-bold text-fd-primary-foreground">S</span>
          <span>SECINDEX</span>
        </Link>

        <nav aria-label="主导航" className="hidden h-full items-center gap-1 md:flex">
          {primary.slice(0, 2).map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={activePath(pathname, item.href) ? 'page' : undefined}
              className={`flex h-full items-center border-b-2 px-3 text-sm transition-colors hover:text-fd-primary ${activePath(pathname, item.href) ? 'border-fd-primary font-medium text-fd-primary' : 'border-transparent text-fd-muted-foreground'}`}
            >
              {item.label}
            </Link>
          ))}

          <div className="relative flex h-full items-center">
            <button
              type="button"
              aria-expanded={systemOpen}
              onClick={() => setSystemOpen((open) => !open)}
              onBlur={(event) => {
                if (!event.currentTarget.parentElement?.contains(event.relatedTarget as Node | null)) {
                  setSystemOpen(false);
                }
              }}
              className={`flex h-full items-center gap-1 border-b-2 px-3 text-sm transition-colors hover:text-fd-primary ${systemActive ? 'border-fd-primary font-medium text-fd-primary' : 'border-transparent text-fd-muted-foreground'}`}
            >
              系统与域
              <span aria-hidden className="text-[10px]">▾</span>
            </button>
            {systemOpen && (
              <div className="absolute left-0 top-full z-50 min-w-48 rounded-b-lg border border-t-0 bg-fd-popover p-1 shadow-lg">
                {system.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setSystemOpen(false)}
                    className={`block rounded-md px-3 py-2 text-sm hover:bg-fd-accent ${activePath(pathname, item.href) ? 'font-medium text-fd-primary' : ''}`}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            )}
          </div>

          {primary.slice(2).map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={activePath(pathname, item.href) ? 'page' : undefined}
              className={`flex h-full items-center border-b-2 px-3 text-sm transition-colors hover:text-fd-primary ${activePath(pathname, item.href) ? 'border-fd-primary font-medium text-fd-primary' : 'border-transparent text-fd-muted-foreground'}`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <button
          type="button"
          aria-expanded={mobileOpen}
          aria-label="打开导航"
          onClick={() => setMobileOpen((open) => !open)}
          className="ml-auto rounded-md border px-3 py-1.5 text-sm md:hidden"
        >
          导航
        </button>
      </div>

      {mobileOpen && (
        <nav aria-label="移动导航" className="border-t px-5 py-2 md:hidden">
          {[...primary.slice(0, 2), ...system, ...primary.slice(2)].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className={`block rounded-md px-3 py-2 text-sm hover:bg-fd-accent ${activePath(pathname, item.href) ? 'font-medium text-fd-primary' : ''}`}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
