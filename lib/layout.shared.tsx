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
    },
    githubUrl: 'https://github.com/10010100111000/SECINDEX',
  };
}
