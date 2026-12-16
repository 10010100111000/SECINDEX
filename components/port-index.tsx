import { source } from '@/lib/source';
import { PortIndexClient, type ServiceEntry, type ServiceFamilyGroup } from '@/components/port-index-client';

const familyLabels: Record<string, string> = {
  'file-sharing': '文件传输与共享',
  'directory-auth': '目录、认证与 RPC',
  'remote-access': '远程访问与管理',
  databases: '数据库、缓存与搜索',
  'web-protocols': 'Web 协议与应用接口',
  'network-infrastructure': '名称解析与网络基础设施',
  mail: '邮件与消息',
  development: '开发、构建与编排',
  monitoring: '监控、管理与备份',
  storage: '打印、存储与设备服务',
  'ot-ics': 'OT / ICS 工业协议',
};

const familyOrder = Object.keys(familyLabels);

export function PortIndex() {
  const servicePages = source.getPages().filter(
    (page) => page.slugs[0] === 'services' && page.slugs.length > 1 && page.data.family && page.data.ports?.length,
  );

  const services: ServiceEntry[] = servicePages
    .map((page) => {
      const uniquePorts = Array.from(new Set((page.data.ports ?? []).map((p) => p.number))).sort((a, b) => a - b);
      // Prefer standard default port as primary display port (first declared default, else lowest port).
      const defaultPort = page.data.ports?.find((p) => p.status === 'default')?.number ?? uniquePorts[0];
      const altPorts = uniquePorts.filter((n) => n !== defaultPort);

      return {
        title: page.data.title,
        aliases: page.data.aliases ?? [],
        family: page.data.family ?? '',
        priority: page.data.priority ?? 'extended',
        href: page.url,
        primaryPort: defaultPort,
        altPorts,
        allPorts: uniquePorts,
      };
    })
    .sort((a, b) => a.primaryPort - b.primaryPort || a.title.localeCompare(b.title));

  const families: ServiceFamilyGroup[] = familyOrder
    .map((key) => ({
      key,
      title: familyLabels[key],
      services: services.filter((service) => service.family === key),
    }))
    .filter((family) => family.services.length > 0);

  return <PortIndexClient services={services} families={families} />;
}
