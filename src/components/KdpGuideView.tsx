import { CheckCircle2, Download } from 'lucide-react';
import type { BookLanguage } from '../types/book';
import { BOOK_META } from '../data/illustrations';
import { UI_STRINGS } from '../data/i18n';
import { EditionToggle } from './EditionToggle';

interface KdpGuideViewProps {
  lang: BookLanguage;
  onChangeLang: (lang: BookLanguage) => void;
  activeVisualCount: number;
  totalSections: number;
  totalWords: number;
  estimatedKdpPages: number;
  onOpenExport: () => void;
}

export function KdpGuideView({
  lang,
  onChangeLang,
  activeVisualCount,
  totalSections,
  totalWords,
  estimatedKdpPages,
  onOpenExport,
}: KdpGuideViewProps) {
  const g = UI_STRINGS[lang].guide;
  const meta = BOOK_META[lang];
  const displayFont = lang === 'en' ? 'font-display-en' : 'font-display-hi';
  const bookFont = lang === 'en' ? 'font-book-en' : 'font-book-hi';
  const formattedWords = totalWords.toLocaleString(lang === 'en' ? 'en-US' : 'en-IN');

  return (
    <div className="max-w-[960px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
      <header className="pb-6 mb-8 border-b border-[#DDD4C3] flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs text-[#7A5B22] mb-1.5">{g.eyebrow}</p>
          <h1 className={`${displayFont} text-2xl sm:text-3xl font-bold text-[#123722]`}>
            {g.title}
          </h1>
          <p className="text-sm text-[#55574F] mt-2 leading-relaxed">
            {g.subtitle(meta.title, meta.author)}
          </p>
        </div>
        <div className="shrink-0">
          <EditionToggle lang={lang} onChange={onChangeLang} compact />
        </div>
      </header>

      {/* Readiness Summary Strip */}
      <section className="bg-[#FBF9F4] border border-[#DDD4C3] p-6 mb-8">
        <h2 className={`${displayFont} text-lg sm:text-xl font-bold text-[#123722] mb-4`}>
          {g.readinessHeading}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-[#2A2E2B]">
          <div className="flex items-start gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-[#123722] shrink-0 mt-0.5" />
            <span>{g.checkSections(totalSections, formattedWords)}</span>
          </div>
          <div className="flex items-start gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-[#123722] shrink-0 mt-0.5" />
            <span>{g.checkVisuals(activeVisualCount)}</span>
          </div>
          <div className="flex items-start gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-[#123722] shrink-0 mt-0.5" />
            <span>{g.checkToc}</span>
          </div>
          <div className="flex items-start gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-[#123722] shrink-0 mt-0.5" />
            <span>{g.checkCoverAndPages(estimatedKdpPages)}</span>
          </div>
        </div>
      </section>

      {/* 4 Numbered Editorial Steps */}
      <ol className="space-y-6 mb-10">
        {g.steps.map((step) => (
          <li
            key={step.num}
            className="bg-[#FBF9F4] border border-[#E0D8C8] p-6 flex flex-col sm:flex-row gap-4 sm:gap-6"
          >
            <span
              className={`${displayFont} text-2xl font-bold text-[#9A6F26] tabular-nums shrink-0 leading-none pt-0.5`}
            >
              {step.num}
            </span>
            <div>
              <h3 className={`${displayFont} text-lg sm:text-xl font-bold text-[#123722] mb-1.5`}>
                {step.title}
              </h3>
              <p className={`${bookFont} text-sm sm:text-[15px] leading-[1.85] text-[#353935]`}>
                {step.body}
              </p>
            </div>
          </li>
        ))}
      </ol>

      <div className="flex items-center justify-between flex-wrap gap-4 pt-6 border-t border-[#DDD4C3]">
        <p className="text-xs text-[#5C5B54] max-w-xl">{g.tip}</p>
        <button
          type="button"
          onClick={onOpenExport}
          className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium bg-[#123722] hover:bg-[#0B2616] text-[#F7F3EA] rounded-md transition-colors cursor-pointer"
        >
          <Download className="w-4 h-4" />
          <span>{g.openStudioBtn}</span>
        </button>
      </div>
    </div>
  );
}
