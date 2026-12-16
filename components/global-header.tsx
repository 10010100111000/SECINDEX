'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { FullSearchTrigger, SearchTrigger } from 'fumadocs-ui/layouts/shared/slots/search-trigger';
import { ThemeSwitch } from 'fumadocs-ui/layouts/shared/slots/theme-switch';

export const TOP_DOMAINS = [
  { key: 'services', label: '服务与端口', href: '/docs/services' },
  { key: 'web', label: 'Web', href: '/docs/web' },
  { key: 'host', label: '主机', href: '/docs/host' },
  { key: 'active-directory', label: 'AD 域', href: '/docs/active-directory' },
  { key: 'internal-network', label: '内网', href: '/docs/internal-network' },
  { key: 'tools', label: '工具', href: '/docs/tools' },
  { key: 'payloads', label: '载荷', href: '/docs/payloads' },
  { key: 'decision-trees', label: '决策树', href: '/docs/decision-trees' },
] as const;

function isActivePath(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function GlobalHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header
      id="nd-subnav"
      className="[grid-area:header] sticky top-(--fd-docs-row-1,0px) z-30 w-full border-b bg-fd-background/85 text-fd-foreground backdrop-blur-md transition-colors layout:[--fd-header-height:--spacing(14)]"
    >
      <div className="mx-auto flex h-14 w-full max-w-[1440px] items-center gap-4 px-4 md:px-6">
        <Link
          href="/docs/services"
          className="flex shrink-0 items-center gap-2 text-sm font-semibold tracking-tight text-fd-foreground"
        >
          <span className="flex size-6 items-center justify-center rounded-md bg-fd-primary text-xs font-bold text-fd-primary-foreground">
            S
          </span>
          <span>SECINDEX</span>
        </Link>

        <nav
          aria-label="主导航"
          className="hidden h-full min-w-0 flex-1 items-stretch gap-0.5 overflow-x-auto md:flex"
        >
          {TOP_DOMAINS.map((item) => {
            const active = isActivePath(pathname, item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? 'page' : undefined}
                className={`relative flex h-full shrink-0 items-center px-2.5 text-[13px] whitespace-nowrap transition-colors hover:text-fd-foreground ${
                  active
                    ? 'font-medium text-fd-foreground after:absolute after:inset-x-2.5 after:bottom-0 after:h-0.5 after:bg-fd-primary'
                    : 'text-fd-muted-foreground'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="ml-auto flex shrink-0 items-center gap-2">
          <FullSearchTrigger
            hideIfDisabled
            className="hidden h-8 w-44 rounded-lg text-xs md:inline-flex lg:w-56"
          />
          <SearchTrigger hideIfDisabled className="md:hidden" />
          <ThemeSwitch mode="light-dark-system" className="hidden sm:inline-flex" />
          <button
            type="button"
            aria-expanded={mobileOpen}
            aria-label="打开导航"
            onClick={() => setMobileOpen((open) => !open)}
            className="rounded-md border bg-fd-card px-2.5 py-1 text-xs font-medium text-fd-foreground md:hidden"
          >
            导航
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav aria-label="移动导航" className="border-t bg-fd-background px-4 py-2 md:hidden">
          <div className="grid grid-cols-2 gap-1">
            {TOP_DOMAINS.map((item) => {
              const active = isActivePath(pathname, item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-md px-3 py-2 text-sm transition-colors hover:bg-fd-accent ${
                    active ? 'bg-fd-primary/10 font-medium text-fd-primary' : 'text-fd-muted-foreground'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>
          <div className="mt-2 flex items-center justify-end border-t pt-2 sm:hidden">
            <ThemeSwitch mode="light-dark-system" />
          </div>
        </nav>
      )}
    </header>
  );
}
