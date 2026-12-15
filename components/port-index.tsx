import { source } from '@/lib/source';
import { PortIndexClient } from '@/components/port-index-client';

const familyLabels: Record<string, string> = {
  'file-sharing': '文件传输与共享',
  'remote-access': '远程访问与管理',
  'network-infrastructure': '名称解析与网络基础设施',
  'directory-auth': '目录、认证与 RPC',
  'web-protocols': 'Web 协议与应用接口',
  databases: '数据库、缓存与搜索',
  mail: '邮件与消息',
  development: '开发、构建与编排',
  monitoring: '监控、管理与备份',
  storage: '打印、存储与设备服务',
  'ot-ics': 'OT / ICS 工业协议',
};

const familyOrder = Object.keys(familyLabels);

export function PortIndex() {
  const servicePages = source.getPages().filter(
    (page) => page.slugs[0] === 'services' && page.data.family && page.data.ports?.length,
  );

  const services = servicePages.map((page) => ({
    title: page.data.title,
    aliases: page.data.aliases ?? [],
    family: page.data.family ?? '',
    priority: page.data.priority ?? 'extended',
    href: page.url,
    ports: page.data.ports ?? [],
  }));

  const families = familyOrder
    .map((key) => ({
      key,
      title: familyLabels[key],
      services: services.filter((service) => service.family === key),
    }))
    .filter((family) => family.services.length > 0);

  return <PortIndexClient services={services} families={families} />;
}
