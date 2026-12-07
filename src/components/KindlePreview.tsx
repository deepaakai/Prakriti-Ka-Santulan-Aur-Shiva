import { useState } from 'react';
import { ChevronLeft, ChevronRight, Minus, Plus } from 'lucide-react';
import type { BookLanguage, BookSection, ChapterVisual, KindleTheme } from '../types/book';
import { BOOK_META } from '../data/illustrations';
import { UI_STRINGS } from '../data/i18n';
import { ChapterFigure } from './ChapterFigure';
import { renderInlineRuns } from './EditorialReader';
import { EditionToggle } from './EditionToggle';

interface KindlePreviewProps {
  lang: BookLanguage;
  onChangeLang: (lang: BookLanguage) => void;
  sections: BookSection[];
  activeSectionId: string;
  onSelectSection: (sectionId: string) => void;
  visuals: Record<string, ChapterVisual>;
  coverUrl: string;
  onOpenExport: () => void;
}

const THEME_STYLES: Record<
  KindleTheme,
  { screenBg: string; text: string; muted: string; border: string; grayscale: boolean }
> = {
  paperwhite: {
    screenBg: 'bg-[#F4F4F0]',
    text: 'text-[#141414]',
    muted: 'text-[#555555]',
    border: 'border-[#D4D4CE]',
    grayscale: true,
  },
  sepia: {
    screenBg: 'bg-[#F5ECD9]',
    text: 'text-[#2B2217]',
    muted: 'text-[#6E5C46]',
    border: 'border-[#DFD2B8]',
    grayscale: false,
  },
  colorsoft: {
    screenBg: 'bg-[#FFFFFF]',
    text: 'text-[#151816]',
    muted: 'text-[#5C5F5B]',
    border: 'border-[#E2E2DC]',
    grayscale: false,
  },
  night: {
    screenBg: 'bg-[#171918]',
    text: 'text-[#E7E5DF]',
    muted: 'text-[#9B9A93]',
    border: 'border-[#2E3230]',
    grayscale: false,
  },
};

export function KindlePreview({
  lang,
  onChangeLang,
  sections,
  activeSectionId,
  onSelectSection,
  visuals,
  coverUrl,
  onOpenExport,
}: KindlePreviewProps) {
  const [theme, setTheme] = useState<KindleTheme>('paperwhite');
  const [fontSize, setFontSize] = useState<number>(16);

  const ui = UI_STRINGS[lang].kindle;
  const r = UI_STRINGS[lang].reader;
  const meta = BOOK_META[lang];
  const displayFont = lang === 'en' ? 'font-display-en' : 'font-display-hi';
  const bookFont = lang === 'en' ? 'font-book-en' : 'font-book-hi';

  const currentIdx = Math.max(
    0,
    sections.findIndex((s) => s.id === activeSectionId)
  );
  const section = sections[currentIdx] ?? sections[0];
  const visual = visuals[section.id];
  const themeSpec = THEME_STYLES[theme];

  const handleStep = (delta: number) => {
    const nextIdx = currentIdx + delta;
    if (nextIdx >= 0 && nextIdx < sections.length) {
      onSelectSection(sections[nextIdx].id);
    }
  };

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Control Strip */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 pb-6 mb-8 border-b border-[#DDD4C3]">
        <div>
          <h1 className={`${displayFont} text-2xl sm:text-3xl font-bold text-[#123722]`}>
            {ui.title}
          </h1>
          <p className="text-sm text-[#5C5B54] mt-1">{ui.subtitle}</p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {/* Device Theme Selector */}
          <div className="inline-flex items-center gap-1 p-1 bg-[#EFE9DC] rounded-md border border-[#DDD4C3]">
            {(Object.keys(THEME_STYLES) as KindleTheme[]).map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => setTheme(key)}
                className={`px-2.5 py-1.5 text-xs font-medium rounded whitespace-nowrap transition-colors cursor-pointer ${
                  theme === key
                    ? 'bg-[#123722] text-[#F7F3EA]'
                    : 'text-[#3C403A] hover:text-[#123722]'
                }`}
              >
                {ui.themes[key]}
              </button>
            ))}
          </div>

          {/* Font Size Stepper */}
          <div className="inline-flex items-center gap-1 px-2 py-1 bg-[#FBF9F4] border border-[#DDD4C3] rounded-md">
            <button
              type="button"
              onClick={() => setFontSize((s) => Math.max(13, s - 1))}
              aria-label={r.decreaseFontAria}
              className="p-1 text-[#123722] hover:bg-[#EFE9DC] rounded cursor-pointer"
            >
              <Minus className="w-3.5 h-3.5" />
            </button>
            <span className="text-xs font-medium tabular-nums px-1.5 text-[#1C201D]">
              {fontSize}px
            </span>
            <button
              type="button"
              onClick={() => setFontSize((s) => Math.min(22, s + 1))}
              aria-label={r.increaseFontAria}
              className="p-1 text-[#123722] hover:bg-[#EFE9DC] rounded cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Chapter Picker + Realistic Kindle Bezel */}
      <div className="grid grid-cols-1 lg:grid-cols-[260px_minmax(0,1fr)] gap-8 items-start">
        <aside className="bg-[#FBF9F4] border border-[#DDD4C3] p-4 rounded-md space-y-4">
          <EditionToggle lang={lang} onChange={onChangeLang} />

          <div>
            <label htmlFor="kindle-chapter-select" className="block text-xs font-medium text-[#7A5B22] mb-2">
              {ui.selectChapterLabel}
            </label>
            <select
              id="kindle-chapter-select"
              value={section.id}
              onChange={(e) => onSelectSection(e.target.value)}
              className="w-full text-sm bg-[#F7F3EA] border border-[#D8CEBC] rounded px-3 py-2 text-[#1C201D]"
            >
              {sections.map((s, i) => (
                <option key={s.id} value={s.id}>
                  {String(i + 1).padStart(2, '0')}. {s.shortTitle}
                </option>
              ))}
            </select>
          </div>

          <div className="text-xs text-[#55574F] space-y-2 pt-3 border-t border-[#E3DBC9]">
            <p className="font-medium text-[#123722]">{ui.renderingNoteTitle}</p>
            <p className="leading-relaxed">{ui.renderingNoteBody}</p>
            <button
              type="button"
              onClick={onOpenExport}
              className="w-full mt-2 px-3 py-2 text-xs font-medium bg-[#123722] hover:bg-[#0B2616] text-[#F7F3EA] rounded transition-colors cursor-pointer"
            >
              {ui.exportBtn}
            </button>
          </div>
        </aside>

        {/* Kindle Device Frame */}
        <div className="flex flex-col items-center">
          <div className="w-full max-w-[540px] bg-[#1F2220] rounded-[28px] p-4 sm:p-6 shadow-xl border border-[#343835]">
            {/* Kindle Screen */}
            <div
              className={`${themeSpec.screenBg} ${themeSpec.text} rounded-[6px] border ${themeSpec.border} min-h-[640px] max-h-[700px] flex flex-col overflow-hidden`}
            >
              {/* Kindle Top Status Line */}
              <div
                className={`px-6 py-2.5 text-[11px] ${themeSpec.muted} border-b ${themeSpec.border} flex items-center justify-between`}
              >
                <span className="truncate max-w-[65%]">{meta.title}</span>
                <span className="tabular-nums">{ui.sectionStatus(currentIdx + 1, sections.length)}</span>
              </div>

              {/* Kindle Scrollable Page Area */}
              <div className="flex-1 overflow-y-auto px-6 sm:px-9 py-6">
                {section.kind === 'title' ? (
                  <div className="text-center py-4">
                    <img
                      src={coverUrl}
                      alt={meta.title}
                      referrerPolicy="no-referrer"
                      className={`mx-auto max-h-[420px] w-auto border ${themeSpec.border} ${
                        themeSpec.grayscale ? 'grayscale contrast-105' : ''
                      }`}
                    />
                    <p className={`${displayFont} text-xl font-bold mt-4`}>{meta.title}</p>
                    <p className={`text-sm mt-1 ${themeSpec.muted}`}>{meta.author}</p>
                  </div>
                ) : (
                  <div style={{ fontSize: `${fontSize}px` }} className={`${bookFont} leading-[1.85]`}>
                    <h2 className={`${displayFont} text-[1.35em] font-bold mb-5 leading-snug`}>
                      {section.heading}
                    </h2>

                    {visual?.enabled && visual.placement === 'chapter-opener' && (
                      <ChapterFigure visual={visual} lang={lang} grayscale={themeSpec.grayscale} compact />
                    )}

                    {section.blocks.map((block, bIdx) => {
                      if (block.type === 'paragraph') {
                        const isQuote = block.variant === 'quote';
                        return (
                          <div key={bIdx}>
                            <p
                              className={
                                isQuote
                                  ? `italic my-4 py-3 border-y ${themeSpec.border}`
                                  : block.variant === 'center'
                                    ? 'text-center my-3'
                                    : block.variant === 'no-indent'
                                      ? 'mb-3'
                                      : 'mb-3.5 text-justify indent-5'
                              }
                            >
                              {renderInlineRuns(block.runs)}
                            </p>
                            {isQuote && visual?.enabled && visual.placement === 'after-quote' && (
                              <ChapterFigure visual={visual} lang={lang} grayscale={themeSpec.grayscale} compact />
                            )}
                          </div>
                        );
                      }
                      return (
                        <ul key={bIdx} className="list-disc pl-5 my-4 space-y-1.5">
                          {block.items.map((item, i) => (
                            <li key={i}>{renderInlineRuns(item)}</li>
                          ))}
                        </ul>
                      );
                    })}

                    {visual?.enabled && visual.placement === 'mid-chapter' && (
                      <ChapterFigure visual={visual} lang={lang} grayscale={themeSpec.grayscale} compact />
                    )}
                  </div>
                )}
              </div>

              {/* Kindle Bottom Location Bar */}
              <div
                className={`px-6 py-2.5 text-[11px] ${themeSpec.muted} border-t ${themeSpec.border} flex items-center justify-between`}
              >
                <button
                  type="button"
                  disabled={currentIdx === 0}
                  onClick={() => handleStep(-1)}
                  className="inline-flex items-center gap-1 disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                  <span>{ui.prevBtn}</span>
                </button>
                <span className="tabular-nums">
                  {ui.percentRead(Math.round(((currentIdx + 1) / sections.length) * 100))}
                </span>
                <button
                  type="button"
                  disabled={currentIdx === sections.length - 1}
                  onClick={() => handleStep(1)}
                  className="inline-flex items-center gap-1 disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed"
                >
                  <span>{ui.nextBtn}</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Subtle Kindle Wordmark on Bezel */}
            <p className="text-center text-[11px] tracking-[0.22em] text-[#7A7E7B] mt-3.5 select-none">
              kindle
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
