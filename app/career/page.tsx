import { redirect } from 'next/navigation';

export default async function CareerPage({ searchParams }: { searchParams: Promise<{ lang?: string }> }) {
  const { lang } = await searchParams;
  const targetLang = lang === 'uz' || lang === 'en' || lang === 'zh' ? lang : 'ru';
  redirect(`/?lang=${targetLang}#career`);
}
