import { useRef } from 'react';
import { Download, Eye, EyeOff, ImagePlus, RotateCcw } from 'lucide-react';
import type { BookLanguage, BookSection, ChapterVisual, FigurePlacement } from '../types/book';
import { BOOK_META } from '../data/illustrations';
import { UI_STRINGS } from '../data/i18n';
import { ArchivalPlate } from './ArchivalPlate';
import { EditionToggle } from './EditionToggle';

interface PhotoGalleryManagerProps {
  lang: BookLanguage;
  onChangeLang: (lang: BookLanguage) => void;
  sections: BookSection[];
  visuals: Record<string, ChapterVisual>;
  coverUrl: string;
  onChangeCover: (dataUrl: string) => void;
  onResetCover: () => void;
  onUploadCustomImage: (sectionId: string, dataUrl: string) => void;
  onResetCustomImage: (sectionId: string) => void;
  onUpdateVisual: (sectionId: string, patch: Partial<ChapterVisual>) => void;
  onJumpToChapter: (sectionId: string) => void;
  onOpenExport: () => void;
}

export function PhotoGalleryManager({
  lang,
  onChangeLang,
  sections,
  visuals,
  coverUrl,
  onChangeCover,
  onResetCover,
  onUploadCustomImage,
  onResetCustomImage,
  onUpdateVisual,
  onJumpToChapter,
  onOpenExport,
}: PhotoGalleryManagerProps) {
  const coverInputRef = useRef<HTMLInputElement>(null);

  const g = UI_STRINGS[lang].gallery;
  const r = UI_STRINGS[lang].reader;
  const meta = BOOK_META[lang];
  const displayFont = lang === 'en' ? 'font-display-en' : 'font-display-hi';
  const bookFont = lang === 'en' ? 'font-book-en' : 'font-book-hi';

  const chapterSections = sections.filter((s) => visuals[s.id]);
  const activeCount = chapterSections.filter((s) => visuals[s.id]?.enabled).length;

  const handleCoverFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onChangeCover(reader.result);
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const handleChapterFile = (sectionId: string, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onUploadCustomImage(sectionId, reader.result);
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  return (
    <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 mb-8 border-b border-[#DDD4C3]">
        <div>
          <p className="text-xs text-[#7A5B22] mb-1.5">{g.eyebrow}</p>
          <h1 className={`${displayFont} text-2xl sm:text-3xl font-bold text-[#123722]`}>
            {g.title}
          </h1>
          <p className="text-sm text-[#55574F] mt-1">
            {g.subtitlePrefix}{' '}
            <span className="font-semibold text-[#123722] tabular-nums">
              {activeCount} / {chapterSections.length}
            </span>{' '}
            · {g.subtitleSuffix}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 self-start md:self-auto">
          <EditionToggle lang={lang} onChange={onChangeLang} compact />
          <button
            type="button"
            onClick={onOpenExport}
            className="px-4 py-2 text-sm font-medium bg-[#123722] hover:bg-[#0B2616] text-[#F7F3EA] rounded-md transition-colors whitespace-nowrap cursor-pointer"
          >
            {g.exportBtn}
          </button>
        </div>
      </div>

      {/* Cover Showcase Strip */}
      <section className="mb-10 bg-[#FBF9F4] border border-[#DDD4C3] p-6 sm:p-8">
        <div className="grid grid-cols-1 md:grid-cols-[200px_minmax(0,1fr)] gap-6 lg:gap-8 items-center">
          <div className="mx-auto md:mx-0 w-[180px] sm:w-[200px] border border-[#D4CBB7] overflow-hidden bg-[#EFE9DC] shadow-sm">
            <img
              src={coverUrl}
              alt={`${meta.title} — ${meta.author}`}
              referrerPolicy="no-referrer"
              className="w-full h-auto block"
            />
          </div>

          <div>
            <p className="text-xs text-[#7A5B22] mb-1">{g.coverEyebrow}</p>
            <h2 className={`${displayFont} text-xl sm:text-2xl font-bold text-[#123722]`}>
              {meta.title} — {meta.author}
            </h2>
            <p className="text-sm text-[#55574F] leading-relaxed mt-2 max-w-2xl">
              {g.coverDescription}
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <a
                href={coverUrl}
                download={meta.coverFilename}
                className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-medium bg-[#123722] hover:bg-[#0B2616] text-[#F7F3EA] rounded transition-colors"
              >
                <Download className="w-4 h-4" />
                <span>{g.downloadCoverBtn}</span>
              </a>

              <input
                ref={coverInputRef}
                type="file"
                accept="image/*"
                onChange={handleCoverFile}
                className="sr-only"
              />
              <button
                type="button"
                onClick={() => coverInputRef.current?.click()}
                className="inline-flex items-center gap-2 px-3.5 py-2 text-xs sm:text-sm font-medium text-[#123722] bg-[#EFE9DC] hover:bg-[#E4DCCB] rounded transition-colors cursor-pointer"
              >
                <ImagePlus className="w-4 h-4" />
                <span>{g.chooseAnotherCoverBtn}</span>
              </button>

              {coverUrl !== meta.coverUrl && (
                <button
                  type="button"
                  onClick={onResetCover}
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#5C5B54] hover:text-[#123722] cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>{g.resetCoverBtn}</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 11 Chapter Visuals Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {chapterSections.map((sec) => {
          const vis = visuals[sec.id];
          const photoSrc = vis.customImageUrl || (vis.kind === 'photo' ? vis.imageUrl : undefined);
          const inputId = `upload-input-${lang}-${sec.id}`;

          return (
            <article
              key={sec.id}
              className={`bg-[#FBF9F4] border transition-colors flex flex-col ${
                vis.enabled ? 'border-[#DDD4C3]' : 'border-[#E6DFD2] opacity-70'
              }`}
            >
              {/* Visual Preview */}
              <div className="relative aspect-[16/9] bg-[#EFE9DC] border-b border-[#E3DBC9] overflow-hidden">
                {photoSrc ? (
                  <img
                    src={photoSrc}
                    alt={vis.alt}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover block"
                  />
                ) : vis.plateId ? (
                  <ArchivalPlate
                    plateId={vis.plateId}
                    lang={lang}
                    className="w-full h-full object-contain bg-[#F6F1E6]"
                  />
                ) : null}
              </div>

              {/* Controls */}
              <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-4">
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-[#7A5B22] mb-1">
                    <span className="tabular-nums">
                      {r.figLabel} {vis.figureNumber} ·{' '}
                      {vis.customImageUrl
                        ? g.customPhotoTag
                        : vis.kind === 'photo'
                          ? g.editorialPhotoTag
                          : g.scientificPlateTag}
                    </span>
                    <button
                      type="button"
                      onClick={() => onUpdateVisual(sec.id, { enabled: !vis.enabled })}
                      className="inline-flex items-center gap-1 text-[#123722] hover:underline cursor-pointer"
                    >
                      {vis.enabled ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                      <span>{vis.enabled ? g.visibleTag : g.hiddenTag}</span>
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => onJumpToChapter(sec.id)}
                    className={`${displayFont} text-base font-bold text-[#123722] hover:underline text-left leading-snug cursor-pointer`}
                  >
                    {sec.shortTitle}
                  </button>

                  {/* Caption Editor */}
                  <div className="mt-3">
                    <label htmlFor={`cap-${lang}-${sec.id}`} className="block text-[11px] text-[#6B6A62] mb-1">
                      {g.captionLabel}
                    </label>
                    <textarea
                      id={`cap-${lang}-${sec.id}`}
                      rows={2}
                      value={vis.caption}
                      onChange={(e) => onUpdateVisual(sec.id, { caption: e.target.value })}
                      className={`w-full text-xs ${bookFont} bg-[#F7F3EA] border border-[#DDD4C3] rounded px-2.5 py-1.5 text-[#1C201D] focus:outline-none focus:border-[#123722] resize-none`}
                    />
                  </div>
                </div>

                <div className="space-y-2.5 pt-3 border-t border-[#E6DFD2]">
                  <div className="flex items-center justify-between gap-2">
                    <label htmlFor={`pos-${lang}-${sec.id}`} className="text-[11px] text-[#5C5B54] whitespace-nowrap">
                      {g.placementLabel}
                    </label>
                    <select
                      id={`pos-${lang}-${sec.id}`}
                      value={vis.placement}
                      onChange={(e) =>
                        onUpdateVisual(sec.id, { placement: e.target.value as FigurePlacement })
                      }
                      className="text-xs bg-[#F7F3EA] border border-[#DDD4C3] rounded px-2 py-1 text-[#1C201D]"
                    >
                      <option value="after-quote">{r.placementAfterQuote}</option>
                      <option value="chapter-opener">{r.placementOpener}</option>
                      <option value="mid-chapter">{r.placementMid}</option>
                    </select>
                  </div>

                  <div className="flex items-center gap-2">
                    <input
                      id={inputId}
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleChapterFile(sec.id, e)}
                      className="sr-only"
                    />
                    <label
                      htmlFor={inputId}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-[#EFE9DC] hover:bg-[#E4DCCB] text-[#123722] rounded transition-colors cursor-pointer"
                    >
                      <ImagePlus className="w-3.5 h-3.5" />
                      <span>{g.choosePhotoBtn}</span>
                    </label>

                    {vis.customImageUrl && (
                      <button
                        type="button"
                        onClick={() => onResetCustomImage(sec.id)}
                        className="px-2.5 py-1.5 text-xs text-[#5C5B54] hover:text-[#123722] border border-[#DDD4C3] rounded cursor-pointer"
                      >
                        {g.resetShort}
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
