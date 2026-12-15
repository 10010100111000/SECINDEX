import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';

export function baseOptions(): BaseLayoutProps {
  return {
    nav: {
      title: (
        <span className="flex items-center gap-2 font-semibold tracking-tight">
          <span className="flex size-7 items-center justify-center rounded-md bg-fd-primary text-xs font-bold text-fd-primary-foreground">
            S
          </span>
          <span>SECINDEX</span>
        </span>
      ),
      url: '/docs/services',
    },
    links: [
      { type: 'main', text: '服务与端口', url: '/docs/services', active: 'nested-url' },
      { type: 'main', text: 'Web', url: '/docs/web', active: 'nested-url' },
      {
        type: 'menu',
        text: '系统与域',
        url: '/docs/host',
        active: 'nested-url',
        items: [
          { type: 'main', text: '主机', url: '/docs/host', active: 'nested-url' },
          { type: 'main', text: 'Active Directory', url: '/docs/active-directory', active: 'nested-url' },
          { type: 'main', text: '内网', url: '/docs/internal-network', active: 'nested-url' },
        ],
      },
      { type: 'main', text: '工具', url: '/docs/tools', active: 'nested-url' },
      { type: 'main', text: '载荷', url: '/docs/payloads', active: 'nested-url' },
      { type: 'main', text: '决策树', url: '/docs/decision-trees', active: 'nested-url' },
    ],
    githubUrl: 'https://github.com/10010100111000/SECINDEX',
  };
}
