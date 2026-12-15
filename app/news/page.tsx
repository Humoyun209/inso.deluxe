import type { Metadata } from 'next';
import InsoNewsFeedPage from '@/components/InsoNewsFeedPage';
import type { Language } from '@/lib/insopharm-data';

export const metadata: Metadata = {
  title: 'Новости и пресс-центр — INSO Group',
  description:
    'Лента новостей и пресс-база INSO Group: события, международные партнёрства и развитие фармацевтической логистики.',
};

export default async function NewsPage({
  searchParams,
}: {
  searchParams: Promise<{ lang?: string; tag?: string }>;
}) {
  const { lang, tag } = await searchParams;
  const initialLang: Language =
    lang === 'uz' || lang === 'en' || lang === 'zh' || lang === 'ru' ? lang : 'ru';

  return <InsoNewsFeedPage initialLang={initialLang} initialTag={tag || 'all'} />;
}
