import type { Metadata } from 'next';
import InsoCareerPage from '@/components/InsoCareerPage';
import type { Language } from '@/lib/insopharm-data';

export const metadata: Metadata = {
  title: 'Карьера в INSO Group',
  description: 'Присоединяйтесь к команде INSO Group в Ташкенте и 14 регионах Узбекистана.',
};

export default async function CareerPage({
  searchParams,
}: {
  searchParams: Promise<{ lang?: string }>;
}) {
  const { lang } = await searchParams;
  const initialLang: Language =
    lang === 'uz' || lang === 'en' || lang === 'zh' || lang === 'ru' ? lang : 'ru';
  return <InsoCareerPage initialLang={initialLang} />;
}
