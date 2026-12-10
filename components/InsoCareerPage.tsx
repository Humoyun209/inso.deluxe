'use client';

import { useState } from 'react';
import type { Language } from '@/lib/insopharm-data';
import InsoHeader from '@/components/InsoHeader';
import InsoCareers from '@/components/InsoCareers';
import InsoFooter from '@/components/InsoFooter';

export default function InsoCareerPage({ initialLang = 'ru' }: { initialLang?: Language }) {
  const [lang, setLang] = useState<Language>(initialLang);

  const handleSetLang = (nextLang: Language) => {
    setLang(nextLang);
    try {
      window.localStorage.setItem('inso_lang', nextLang);
    } catch {}
  };

  return (
    <div className="min-h-screen flex flex-col bg-[var(--inso-bg-surface,#F7F4EE)] text-[#132342] font-sans">
      <InsoHeader lang={lang} onSelectLang={handleSetLang} isSubpage />
      <main className="flex-1">
        <InsoCareers lang={lang} />
      </main>
      <InsoFooter lang={lang} isSubpage />
    </div>
  );
}
