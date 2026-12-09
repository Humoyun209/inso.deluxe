import type { Metadata } from 'next';
import { notFound, redirect } from 'next/navigation';
import InsoBrandPage, { type InternalBrandSlug } from '@/components/InsoBrandPage';
import { SUBBRANDS, type Language } from '@/lib/insopharm-data';

const EXTERNAL_BRAND_URLS: Record<string, string> = {
  greenwell: 'https://greenwell.uz/',
  nl: 'https://www.neuesleben.uz/',
};

const VALID_INTERNAL_SLUGS = new Set<InternalBrandSlug>(['inom', 'hb', 'lps', 'service']);

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const subbrand = SUBBRANDS.find((s) => s.id === slug);
  if (!subbrand) {
    return { title: 'INSO Group' };
  }
  return {
    title: `${subbrand.name} — INSO Group`,
    description: subbrand.description.ru,
  };
}

export default async function BrandDetailRoute({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ lang?: string }>;
}) {
  const { slug } = await params;

  if (slug in EXTERNAL_BRAND_URLS) {
    redirect(EXTERNAL_BRAND_URLS[slug]);
  }

  if (!VALID_INTERNAL_SLUGS.has(slug as InternalBrandSlug)) {
    notFound();
  }

  const resolvedSearch = await searchParams;
  const rawLang = resolvedSearch?.lang;
  const initialLang: Language =
    rawLang === 'uz' || rawLang === 'en' || rawLang === 'ru' || rawLang === 'zh' ? rawLang : 'ru';

  return <InsoBrandPage brandId={slug as InternalBrandSlug} initialLang={initialLang} />;
}
