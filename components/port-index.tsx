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

function getShortServiceTitle(rawTitle: string): { displayTitle: string; extraAliases: string[] } {
  const parts = rawTitle
    .split('/')
    .map((part) => part.trim())
    .filter(Boolean);
  if (parts.length <= 1) {
    return { displayTitle: rawTitle.trim(), extraAliases: [] };
  }
  return {
    displayTitle: parts[0],
    extraAliases: [rawTitle.trim(), ...parts.slice(1)],
  };
}

export function PortIndex() {
  const servicePages = source.getPages().filter(
    (page) => page.slugs[0] === 'services' && page.slugs.length > 1 && page.data.family && page.data.ports?.length,
  );

  const services: ServiceEntry[] = servicePages
    .map((page) => {
      const declaredPorts = page.data.ports ?? [];
      const defaultPorts = Array.from(
        new Set(declaredPorts.filter((p) => p.status === 'default').map((p) => p.number)),
      );
      const otherPorts = Array.from(
        new Set(
          declaredPorts
            .filter((p) => p.status !== 'default' && !defaultPorts.includes(p.number))
            .map((p) => p.number),
        ),
      ).sort((a, b) => a - b);

      const orderedPorts = [...defaultPorts, ...otherPorts];
      const primaryPort = orderedPorts[0];
      const { displayTitle, extraAliases } = getShortServiceTitle(page.data.title);
      const aliases = Array.from(new Set([...(page.data.aliases ?? []), ...extraAliases]));

      return {
        title: displayTitle,
        aliases,
        family: page.data.family ?? '',
        priority: page.data.priority ?? 'extended',
        href: page.url,
        primaryPort,
        allPorts: orderedPorts,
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
