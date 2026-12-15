import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import InsoNewsArticlePage from '@/components/InsoNewsArticlePage';
import type { Language } from '@/lib/insopharm-data';
import { getNewsBySlug } from '@/lib/news-data';

export async function generateMetadata({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ lang?: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const { lang } = await searchParams;
  const currentLang: Language =
    lang === 'uz' || lang === 'en' || lang === 'zh' || lang === 'ru' ? lang : 'ru';

  const article = getNewsBySlug(slug);
  if (!article) {
    return { title: 'INSO Group — Новости' };
  }

  return {
    title: `${article.title[currentLang]} — INSO Group`,
    description: article.summary[currentLang],
  };
}

export default async function NewsArticleRoute({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ lang?: string }>;
}) {
  const { slug } = await params;
  const article = getNewsBySlug(slug);

  if (!article) {
    notFound();
  }

  const { lang } = await searchParams;
  const initialLang: Language =
    lang === 'uz' || lang === 'en' || lang === 'zh' || lang === 'ru' ? lang : 'ru';

  return <InsoNewsArticlePage article={article} initialLang={initialLang} />;
}
