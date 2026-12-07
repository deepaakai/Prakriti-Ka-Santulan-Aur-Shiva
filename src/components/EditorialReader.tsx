import { useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Download,
  Eye,
  EyeOff,
  ImagePlus,
  List,
  Minus,
  Plus,
} from 'lucide-react';
import type {
  BookBlock,
  BookLanguage,
  BookSection,
  ChapterVisual,
  FigurePlacement,
  InlineRun,
} from '../types/book';
import { BOOK_META } from '../data/illustrations';
import { UI_STRINGS } from '../data/i18n';
import { ChapterFigure } from './ChapterFigure';
import { ArchivalPlate } from './ArchivalPlate';
import { EditionToggle } from './EditionToggle';

interface EditorialReaderProps {
  lang: BookLanguage;
  onChangeLang: (lang: BookLanguage) => void;
  sections: BookSection[];
  activeSectionId: string;
  onSelectSection: (sectionId: string) => void;
  visuals: Record<string, ChapterVisual>;
  coverUrl: string;
  companionCoverUrl: string;
  onUploadCustomImage: (sectionId: string, dataUrl: string) => void;
  onResetCustomImage: (sectionId: string) => void;
  onUpdateVisual: (sectionId: string, patch: Partial<ChapterVisual>) => void;
  onOpenKindlePreview: () => void;
  onOpenExport: () => void;
  stats: {
    chapterCount: number;
    totalWords: number;
    totalReadingMinutes: number;
    estimatedKdpPages: number;
  };
}

export function renderInlineRuns(runs: InlineRun[]) {
  return runs.map((run, idx) => {
    if (run.type === 'em') {
      return (
        <em key={idx} className="italic">
          {run.value}
        </em>
      );
    }
    if (run.type === 'sup') {
      return (
        <sup key={idx} className="text-[0.72em] align-super">
          {run.value}
        </sup>
      );
    }
    return <span key={idx}>{run.value}</span>;
  });
}

export function EditorialReader({
  lang,
  onChangeLang,
  sections,
  activeSectionId,
  onSelectSection,
  visuals,
  coverUrl,
  companionCoverUrl,
  onUploadCustomImage,
  onResetCustomImage,
  onUpdateVisual,
  onOpenKindlePreview,
  onOpenExport,
  stats,
}: EditorialReaderProps) {
  const [mobileTocOpen, setMobileTocOpen] = useState(false);
  const [readingSizePx, setReadingSizePx] = useState(17.5);
  const sideFileInputRef = useRef<HTMLInputElement>(null);

  const ui = UI_STRINGS[lang];
  const r = ui.reader;
  const meta = BOOK_META[lang];
  const companionLang: BookLanguage = lang === 'hi' ? 'en' : 'hi';
  const companionMeta = BOOK_META[companionLang];
  const displayFont = lang === 'en' ? 'font-display-en' : 'font-display-hi';
  const bookFont = lang === 'en' ? 'font-book-en' : 'font-book-hi';
  const localeNum = lang === 'en' ? 'en-US' : 'en-IN';

  const activeIndex = Math.max(
    0,
    sections.findIndex((s) => s.id === activeSectionId)
  );
  const currentSection = sections[activeIndex] ?? sections[0];
  const prevSection = activeIndex > 0 ? sections[activeIndex - 1] : null;
  const nextSection = activeIndex < sections.length - 1 ? sections[activeIndex + 1] : null;
  const currentVisual = visuals[currentSection.id];
  const activeVisualCount = Object.values(visuals).filter((v) => v.enabled).length;

  const headingToSectionId = new Map<string, string>();
  sections.forEach((sec) => {
    headingToSectionId.set(sec.heading.trim(), sec.id);
  });

  const handleSelectAndScroll = (id: string) => {
    onSelectSection(id);
    setMobileTocOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSideUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !currentVisual) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onUploadCustomImage(currentVisual.sectionId, reader.result);
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const renderSectionBlocks = (section: BookSection) => {
    const showVisual = Boolean(currentVisual && currentVisual.enabled);
    const elements: React.ReactNode[] = [];

    const figureNode =
      showVisual && currentVisual ? (
        <ChapterFigure
          key={`fig-${lang}-${currentVisual.sectionId}`}
          visual={currentVisual}
          lang={lang}
          editable
          onUploadCustomImage={onUploadCustomImage}
          onResetCustomImage={onResetCustomImage}
        />
      ) : null;

    if (showVisual && currentVisual?.placement === 'chapter-opener') {
      elements.push(figureNode);
    }

    let figureInserted = currentVisual?.placement === 'chapter-opener';
    const bodyBlocksCount = section.blocks.filter(
      (b) => b.type === 'paragraph' && b.variant === 'body'
    ).length;
    const midTarget = Math.max(1, Math.floor(bodyBlocksCount / 2));
    let bodySeen = 0;

    section.blocks.forEach((block: BookBlock, idx: number) => {
      if (block.type === 'paragraph') {
        if (block.variant === 'quote') {
          elements.push(
            <blockquote
              key={`b-${idx}`}
              className={`my-7 py-5 px-2 sm:px-6 border-y border-[#D8CEBC] ${displayFont} italic text-lg sm:text-xl text-[#1F2D24] leading-[1.75] text-center`}
            >
              {renderInlineRuns(block.runs)}
            </blockquote>
          );
          if (showVisual && !figureInserted && currentVisual?.placement === 'after-quote') {
            elements.push(figureNode);
            figureInserted = true;
          }
        } else if (block.variant === 'center') {
          elements.push(
            <p
              key={`b-${idx}`}
              style={{ fontSize: `${readingSizePx}px` }}
              className={`${bookFont} leading-[1.92] text-[#222623] text-center my-4`}
            >
              {renderInlineRuns(block.runs)}
            </p>
          );
        } else if (block.variant === 'no-indent') {
          elements.push(
            <p
              key={`b-${idx}`}
              style={{ fontSize: `${readingSizePx}px` }}
              className={`${bookFont} leading-[1.92] text-[#222623] mb-4`}
            >
              {renderInlineRuns(block.runs)}
            </p>
          );
        } else {
          bodySeen += 1;
          elements.push(
            <p
              key={`b-${idx}`}
              style={{ fontSize: `${readingSizePx}px` }}
              className={`${bookFont} leading-[1.95] text-[#1E221F] mb-5 text-justify ${
                bodySeen === 1 && (section.kind === 'chapter' || section.kind === 'prologue')
                  ? 'indent-0'
                  : 'indent-7'
              }`}
            >
              {renderInlineRuns(block.runs)}
            </p>
          );
          if (showVisual && !figureInserted && currentVisual?.placement === 'mid-chapter' && bodySeen === midTarget) {
            elements.push(figureNode);
            figureInserted = true;
          }
        }
      } else if (block.type === 'list') {
        elements.push(
          <ol key={`b-${idx}`} className="my-6 divide-y divide-[#E4DCCB] border-y border-[#DDD4C3]">
            {block.items.map((itemRuns, itemIdx) => {
              const plain = itemRuns.map((r) => r.value).join('').trim();
              const targetId = headingToSectionId.get(plain);
              const targetVisual = targetId ? visuals[targetId] : undefined;
              return (
                <li key={itemIdx} className="py-3.5">
                  {targetId ? (
                    <button
                      type="button"
                      onClick={() => handleSelectAndScroll(targetId)}
                      className="w-full text-left flex items-baseline justify-between gap-4 group cursor-pointer"
                    >
                      <span
                        className={`${bookFont} text-base text-[#1E221F] group-hover:text-[#123722] transition-colors`}
                      >
                        {renderInlineRuns(itemRuns)}
                      </span>
                      <span className="text-xs text-[#737269] tabular-nums whitespace-nowrap shrink-0">
                        {targetVisual?.enabled
                          ? `${r.figLabel} ${targetVisual.figureNumber}`
                          : r.readAction}
                      </span>
                    </button>
                  ) : (
                    <span className={`${bookFont} text-base text-[#1E221F]`}>
                      {renderInlineRuns(itemRuns)}
                    </span>
                  )}
                </li>
              );
            })}
          </ol>
        );
      }
    });

    if (showVisual && !figureInserted && figureNode) {
      elements.splice(Math.min(1, elements.length), 0, figureNode);
    }

    return elements;
  };

  const progressPercent = Math.round(((activeIndex + 1) / sections.length) * 100);

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
      {/* Subtle Top Reading Progress Hairline */}
      <div className="h-[2px] w-full bg-[#E5DEC9] overflow-hidden" aria-hidden="true">
        <div
          className="h-full bg-[#123722] transition-transform duration-300 origin-left"
          style={{ transform: `scaleX(${progressPercent / 100})` }}
        />
      </div>

      {/* Mobile Chapter Selector & Language Edition Bar */}
      <div className="lg:hidden py-3 border-b border-[#DDD4C3] flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => setMobileTocOpen((v) => !v)}
          className="inline-flex items-center gap-2 text-sm font-medium text-[#123722] py-1.5 px-3 bg-[#EFE9DC] rounded-md cursor-pointer min-w-0"
        >
          <List className="w-4 h-4 shrink-0" />
          <span className="truncate max-w-[150px] sm:max-w-[240px]">{currentSection.shortTitle}</span>
        </button>

        <div className="flex items-center gap-2 shrink-0">
          <EditionToggle lang={lang} onChange={onChangeLang} compact />
          <span className="text-xs text-[#5C5B54] tabular-nums whitespace-nowrap">
            {activeIndex + 1}/{sections.length}
          </span>
        </div>
      </div>

      {mobileTocOpen && (
        <aside className="lg:hidden my-3 p-4 bg-[#FBF9F4] border border-[#DDD4C3] rounded-md max-h-[60vh] overflow-y-auto">
          <p className="text-xs font-medium text-[#737269] mb-2">{r.chapterListTitle}</p>
          <ul className="space-y-1">
            {sections.map((sec, idx) => {
              const isCurrent = sec.id === currentSection.id;
              return (
                <li key={sec.id}>
                  <button
                    type="button"
                    onClick={() => handleSelectAndScroll(sec.id)}
                    className={`w-full text-left px-3 py-2 text-sm rounded transition-colors cursor-pointer ${
                      isCurrent
                        ? 'bg-[#123722] text-[#F7F3EA] font-medium'
                        : 'text-[#2B2F2C] hover:bg-[#EFE9DC]'
                    }`}
                  >
                    <span className="tabular-nums opacity-70 mr-2">
                      {String(idx + 1).padStart(2, '0')}.
                    </span>
                    <span>{sec.shortTitle}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </aside>
      )}

      {/* Main 3-Column Museum Editorial Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-[260px_minmax(0,1fr)] xl:grid-cols-[260px_minmax(0,1fr)_250px] gap-8 xl:gap-12 py-8 lg:py-10 items-start">
        {/* Left Sticky Table of Contents Rail */}
        <aside
          aria-label={r.tocAria}
          className="hidden lg:block sticky top-20 max-h-[calc(100vh-6rem)] overflow-y-auto pr-4 border-r border-[#E2DAC9]"
        >
          <div className="mb-4 pb-4 border-b border-[#E2DAC9]">
            <p className="text-xs text-[#6B6A62] mb-2">{r.editionTag}</p>
            <EditionToggle lang={lang} onChange={onChangeLang} />
            <p className={`${displayFont} text-base font-bold text-[#123722] mt-3 leading-snug`}>
              {meta.title}
            </p>
            <p className="text-xs text-[#5C5B54] mt-0.5">
              {r.authorPrefix} {meta.author}
            </p>
          </div>

          <ul className="space-y-0.5">
            {sections.map((sec, idx) => {
              const isCurrent = sec.id === currentSection.id;
              const vis = visuals[sec.id];
              return (
                <li key={sec.id}>
                  <button
                    type="button"
                    onClick={() => handleSelectAndScroll(sec.id)}
                    aria-current={isCurrent ? 'location' : undefined}
                    className={`w-full text-left px-2.5 py-2 rounded text-[13.5px] leading-snug transition-colors duration-150 flex items-baseline justify-between gap-2 cursor-pointer ${
                      isCurrent
                        ? 'bg-[#123722] text-[#F7F3EA] font-medium'
                        : 'text-[#353935] hover:bg-[#EFE9DC] hover:text-[#123722]'
                    }`}
                  >
                    <span className="truncate">
                      <span className="tabular-nums opacity-65 mr-1.5 text-xs">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      {sec.shortTitle}
                    </span>
                    {vis?.enabled && (
                      <span
                        className={`text-[11px] tabular-nums shrink-0 ${
                          isCurrent ? 'text-[#E5D3A6]' : 'text-[#8C6523]'
                        }`}
                      >
                        {r.figShort}
                        {vis.figureNumber}
                      </span>
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
        </aside>

        {/* Center Reading Column */}
        <main className="min-w-0">
          {currentSection.kind === 'title' ? (
            /* Book Cover & Curatorial Bilingual Opening Spread */
            <article className="bg-[#FBF9F4] border border-[#E0D8C8] p-6 sm:p-10 lg:p-12">
              <div className="grid grid-cols-1 md:grid-cols-[260px_minmax(0,1fr)] gap-8 lg:gap-10 items-stretch">
                {/* Active Edition Official Book Cover */}
                <div className="mx-auto md:mx-0 w-full max-w-[270px] flex flex-col">
                  <div className="overflow-hidden border border-[#D4CBB7] bg-[#EFE9DC] shadow-md">
                    <img
                      src={coverUrl}
                      alt={`${meta.title} — ${meta.author}`}
                      referrerPolicy="no-referrer"
                      className="w-full h-auto block object-cover"
                    />
                  </div>
                  <p className="mt-2.5 text-center text-xs text-[#6B6A62]">{r.coverFooterNote}</p>
                </div>

                {/* Editorial Book Details */}
                <div className="flex flex-col justify-between py-1">
                  <div>
                    <p className="text-xs text-[#7A5B22] tracking-wide mb-3">
                      {r.editionMetaLine(stats.chapterCount, activeVisualCount)}
                    </p>
                    <h1
                      className={`${displayFont} text-3xl sm:text-4xl lg:text-[44px] font-bold text-[#123722] leading-[1.15] mb-3`}
                    >
                      {meta.title}
                    </h1>
                    <p className={`${bookFont} text-base sm:text-lg text-[#454944] leading-relaxed mb-6`}>
                      {meta.subtitle}
                    </p>

                    <div className="py-4 border-y border-[#E3DBC9] grid grid-cols-2 sm:grid-cols-3 gap-4 text-sm">
                      <div>
                        <p className="text-xs text-[#6E6D65]">{r.authorLabel}</p>
                        <p className="font-medium text-[#1C201D] mt-0.5 whitespace-nowrap">
                          {meta.author}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-[#6E6D65]">{r.verbatimLabel}</p>
                        <p className="font-medium text-[#1C201D] mt-0.5 tabular-nums whitespace-nowrap">
                          {stats.totalWords.toLocaleString(localeNum)} {r.wordsUnit}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-[#6E6D65]">{r.kdpEstimateLabel}</p>
                        <p className="font-medium text-[#1C201D] mt-0.5 tabular-nums whitespace-nowrap">
                          ~{stats.estimatedKdpPages} {r.pagesUnit}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-7 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => handleSelectAndScroll('prologue')}
                      className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium bg-[#123722] hover:bg-[#0B2616] text-[#F7F3EA] rounded-md transition-colors whitespace-nowrap cursor-pointer"
                    >
                      <BookOpen className="w-4 h-4" />
                      <span>{r.startReadingCta}</span>
                    </button>
                    <button
                      type="button"
                      onClick={onOpenExport}
                      className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-[#123722] bg-[#EFE9DC] hover:bg-[#E5DEC9] rounded-md transition-colors whitespace-nowrap cursor-pointer"
                    >
                      <Download className="w-4 h-4" />
                      <span>{r.downloadWebEbookCta}</span>
                    </button>
                    <button
                      type="button"
                      onClick={onOpenKindlePreview}
                      className="px-4 py-2.5 text-sm font-medium text-[#454944] hover:text-[#123722] border border-[#DDD4C3] hover:border-[#123722]/40 rounded-md transition-colors whitespace-nowrap cursor-pointer"
                    >
                      {r.openKindleCta}
                    </button>
                  </div>
                </div>
              </div>

              {/* Companion Bilingual Edition Strip (Displays the Other Book Cover) */}
              <div className="mt-8 pt-6 border-t border-[#E3DBC9] flex flex-col sm:flex-row items-center justify-between gap-4 bg-[#F7F3EA] border px-5 py-4">
                <div className="flex items-center gap-4 min-w-0">
                  <img
                    src={companionCoverUrl}
                    alt={companionMeta.title}
                    referrerPolicy="no-referrer"
                    className="w-12 h-18 object-cover border border-[#D4CBB7] shrink-0 shadow-xs"
                  />
                  <div className="min-w-0">
                    <p className="text-xs text-[#7A5B22]">{ui.companionSwitchPrompt}</p>
                    <p
                      className={`${
                        companionLang === 'en' ? 'font-display-en text-lg' : 'font-display-hi text-base'
                      } font-bold text-[#123722] truncate`}
                    >
                      {companionMeta.title}
                    </p>
                    <p className="text-xs text-[#5C5B54] truncate">{companionMeta.subtitle}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onChangeLang(companionLang)}
                  className="px-4 py-2 text-xs sm:text-sm font-medium text-[#123722] bg-[#FBF9F4] hover:bg-[#EFE9DC] border border-[#123722]/30 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {ui.companionSwitchAction}
                </button>
              </div>

              {/* Curated Visual Chapter Index Strip */}
              <div className="mt-10 pt-8 border-t border-[#E3DBC9]">
                <div className="flex items-baseline justify-between gap-4 mb-5">
                  <h2 className={`${displayFont} text-xl sm:text-2xl font-bold text-[#123722]`}>
                    {r.illustratedChaptersHeading}
                  </h2>
                  <span className="text-xs text-[#6B6A62]">{r.illustratedChaptersHint}</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                  {sections
                    .filter((s) => visuals[s.id])
                    .map((sec) => {
                      const vis = visuals[sec.id];
                      const previewImg =
                        vis.customImageUrl || (vis.kind === 'photo' ? vis.imageUrl : undefined);
                      return (
                        <button
                          key={sec.id}
                          type="button"
                          onClick={() => handleSelectAndScroll(sec.id)}
                          className="group text-left bg-[#F7F3EA] border border-[#E2DAC9] hover:border-[#123722]/45 transition-colors overflow-hidden flex flex-col cursor-pointer"
                        >
                          <div className="w-full aspect-[16/9] bg-[#F6F1E6] overflow-hidden border-b border-[#E2DAC9]">
                            {previewImg ? (
                              <img
                                src={previewImg}
                                alt={vis.alt}
                                referrerPolicy="no-referrer"
                                className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                              />
                            ) : vis.plateId ? (
                              <ArchivalPlate
                                plateId={vis.plateId}
                                lang={lang}
                                className="w-full h-full object-contain group-hover:scale-[1.02] transition-transform duration-300"
                              />
                            ) : null}
                          </div>
                          <div className="p-3.5">
                            <p className="text-[11.5px] text-[#7A5B22] tabular-nums mb-1">
                              {r.figLabel} {vis.figureNumber} · {r.minRead(sec.readingMinutes)}
                            </p>
                            <p
                              className={`${bookFont} text-sm font-semibold text-[#1C201D] group-hover:text-[#123722] line-clamp-2 leading-snug`}
                            >
                              {sec.heading}
                            </p>
                          </div>
                        </button>
                      );
                    })}
                </div>
              </div>
            </article>
          ) : (
            /* Editorial Long-Form Chapter Reading Canvas */
            <article className="bg-[#FBF9F4] border border-[#E0D8C8] px-6 py-8 sm:px-10 sm:py-12 lg:px-14 lg:py-14">
              <div className="max-w-[660px] mx-auto">
                {/* Quiet Editorial Chapter Header */}
                <header
                  className={`mb-7 ${
                    currentSection.blocks[0]?.type === 'paragraph' &&
                    currentSection.blocks[0].variant === 'quote'
                      ? 'pb-2'
                      : 'pb-6 border-b border-[#E0D8C8]'
                  }`}
                >
                  <p className="text-xs text-[#7A5B22] tabular-nums mb-2.5">
                    <span>{r.sectionCounter(activeIndex + 1, sections.length)}</span>
                    <span aria-hidden="true" className="mx-2">
                      ·
                    </span>
                    <span>
                      {currentSection.wordCount.toLocaleString(localeNum)} {r.wordsUnit}
                    </span>
                    <span aria-hidden="true" className="mx-2">
                      ·
                    </span>
                    <span>{r.approxMinRead(currentSection.readingMinutes)}</span>
                  </p>
                  <h1
                    className={`${displayFont} text-2xl sm:text-3xl lg:text-[36px] font-bold text-[#123722] leading-[1.25]`}
                  >
                    {currentSection.heading}
                  </h1>
                </header>

                {/* Verbatim Chapter Text + Embedded Figure */}
                <div>{renderSectionBlocks(currentSection)}</div>

                {/* Chapter Footer Pagination */}
                <footer className="mt-12 pt-6 border-t border-[#E0D8C8] flex items-center justify-between gap-4">
                  {prevSection ? (
                    <button
                      type="button"
                      onClick={() => handleSelectAndScroll(prevSection.id)}
                      className="inline-flex items-center gap-2 text-sm text-[#353935] hover:text-[#123722] transition-colors cursor-pointer max-w-[46%]"
                    >
                      <ArrowLeft className="w-4 h-4 shrink-0" />
                      <span className="truncate">{prevSection.shortTitle}</span>
                    </button>
                  ) : (
                    <span />
                  )}

                  {nextSection ? (
                    <button
                      type="button"
                      onClick={() => handleSelectAndScroll(nextSection.id)}
                      className="inline-flex items-center gap-2 text-sm font-medium text-[#123722] hover:text-[#0A2214] transition-colors cursor-pointer max-w-[46%]"
                    >
                      <span className="truncate">{nextSection.shortTitle}</span>
                      <ArrowRight className="w-4 h-4 shrink-0" />
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={onOpenExport}
                      className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium bg-[#123722] text-[#F7F3EA] rounded-md cursor-pointer"
                    >
                      <span>{r.exportFinalCta}</span>
                    </button>
                  )}
                </footer>
              </div>
            </article>
          )}
        </main>

        {/* Right Curatorial Margin Rail (Desktop XL) */}
        <aside aria-label={r.marginRailAria} className="hidden xl:block sticky top-20 space-y-6">
          {/* Web eBook Font Size Control */}
          {currentSection.kind !== 'title' && (
            <div className="pb-5 border-b border-[#E2DAC9] flex items-center justify-between gap-2">
              <span className="text-xs text-[#5C5B54]">{r.readingSizeLabel}</span>
              <div className="inline-flex items-center gap-1 px-1.5 py-0.5 bg-[#FBF9F4] border border-[#DDD4C3] rounded">
                <button
                  type="button"
                  onClick={() => setReadingSizePx((s) => Math.max(14.5, s - 1))}
                  aria-label={r.decreaseFontAria}
                  className="p-1 text-[#123722] hover:bg-[#EFE9DC] rounded cursor-pointer"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="text-xs font-medium tabular-nums px-1 text-[#1C201D]">
                  {Math.round(readingSizePx)}
                </span>
                <button
                  type="button"
                  onClick={() => setReadingSizePx((s) => Math.min(22.5, s + 1))}
                  aria-label={r.increaseFontAria}
                  className="p-1 text-[#123722] hover:bg-[#EFE9DC] rounded cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          )}

          {currentVisual ? (
            <>
              <div className="pb-5 border-b border-[#E2DAC9]">
                <p className="text-xs font-medium text-[#7A5B22] mb-2">{r.editorialNoteTitle}</p>
                <p className={`${bookFont} text-sm leading-relaxed text-[#454944]`}>
                  {currentVisual.marginNote}
                </p>
              </div>

              <div className="space-y-4">
                <p className="text-xs font-medium text-[#123722]">
                  {r.figureControlTitle(currentVisual.figureNumber)}
                </p>

                <div className="flex items-center justify-between text-xs text-[#3C403A]">
                  <span>{r.showFigureLabel}</span>
                  <button
                    type="button"
                    onClick={() =>
                      onUpdateVisual(currentVisual.sectionId, { enabled: !currentVisual.enabled })
                    }
                    className="inline-flex items-center gap-1.5 px-2.5 py-1.5 border border-[#D8CEBC] bg-[#FBF9F4] hover:bg-[#EFE9DC] rounded text-xs font-medium text-[#123722] cursor-pointer"
                  >
                    {currentVisual.enabled ? (
                      <>
                        <Eye className="w-3.5 h-3.5" />
                        <span>{r.visibleLabel}</span>
                      </>
                    ) : (
                      <>
                        <EyeOff className="w-3.5 h-3.5" />
                        <span>{r.hiddenLabel}</span>
                      </>
                    )}
                  </button>
                </div>

                <div>
                  <label
                    htmlFor="margin-placement-select"
                    className="block text-xs text-[#5C5B54] mb-1.5"
                  >
                    {r.placementLabel}
                  </label>
                  <select
                    id="margin-placement-select"
                    value={currentVisual.placement}
                    onChange={(e) =>
                      onUpdateVisual(currentVisual.sectionId, {
                        placement: e.target.value as FigurePlacement,
                      })
                    }
                    className="w-full text-xs bg-[#FBF9F4] border border-[#D8CEBC] rounded px-2.5 py-2 text-[#1C201D] focus:outline-none focus:border-[#123722]"
                  >
                    <option value="after-quote">{r.placementAfterQuote}</option>
                    <option value="chapter-opener">{r.placementOpener}</option>
                    <option value="mid-chapter">{r.placementMid}</option>
                  </select>
                </div>

                <div>
                  <input
                    ref={sideFileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleSideUpload}
                    className="sr-only"
                  />
                  <button
                    type="button"
                    onClick={() => sideFileInputRef.current?.click()}
                    className="w-full inline-flex items-center justify-center gap-2 px-3 py-2 text-xs font-medium text-[#123722] bg-[#EFE9DC] hover:bg-[#E5DEC9] rounded transition-colors cursor-pointer"
                  >
                    <ImagePlus className="w-3.5 h-3.5" />
                    <span>{r.uploadOwnPhoto}</span>
                  </button>
                </div>
              </div>
            </>
          ) : (
            <div className="pb-5 border-b border-[#E2DAC9]">
              <p className="text-xs font-medium text-[#7A5B22] mb-2">{r.summaryTitle}</p>
              <p className={`${bookFont} text-sm leading-relaxed text-[#454944]`}>
                {r.summaryBody(sections.length, activeVisualCount)}
              </p>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
