import { notFound } from 'next/navigation';
import { DecisionTree } from '@/components/decision-tree/decision-tree';

export function generateStaticParams() {
  return [{ specialty: 'web' }];
}

export const metadata = {
  title: '决策树 · Web 渗透测试',
  description: '按渗透流程展开的 Web 决策树：从侦察指纹到 RCE 与凭据。',
};

export default async function TreeSpecialtyPage({
  params,
}: {
  params: Promise<{ specialty: string }>;
}) {
  const { specialty } = await params;
  if (specialty !== 'web') notFound();
  return <DecisionTree />;
}
