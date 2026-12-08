// PhotoGalleryManager.tsx
import type { BookLanguage, BookSection, ChapterVisual } from '../types/book';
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
  onChangeCover?: (dataUrl: string) => void;
  onResetCover?: () => void;
  onUploadCustomImage?: (sectionId: string, dataUrl: string) => void;
  onResetCustomImage?: (sectionId: string) => void;
  onUpdateVisual?: (sectionId: string, patch: Partial<ChapterVisual>) => void;
  onJumpToChapter: (sectionId: string) => void;
  onOpenExport?: () => void;
}

export function PhotoGalleryManager({
  lang,
  onChangeLang,
  sections,
  visuals,
  coverUrl,
  onJumpToChapter,
}: PhotoGalleryManagerProps) {
  const g = UI_STRINGS[lang].gallery;
  const r = UI_STRINGS[lang].reader;
  const meta = BOOK_META[lang];
  const displayFont = lang === 'en' ? 'font-display-en' : 'font-display-hi';
  const bookFont = lang === 'en' ? 'font-book-en' : 'font-book-hi';

  const chapterSections = sections.filter((s) => visuals[s.id]);

  return (
    <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 mb-8 border-b border-[#DDD4C3]">
        <div>
          <p className="text-xs text-[#7A5B22] mb-1.5">{g.eyebrow}</p>
          <h1 className={`${displayFont} text-2xl sm:text-3xl font-bold text-[#123722]`}>
            {g.title}
          </h1>
          <p className="text-sm text-[#55574F] mt-1">{meta.subtitle}</p>
        </div>

        <div className="flex flex-wrap items-center gap-3 self-start md:self-auto">
          <EditionToggle lang={lang} onChange={onChangeLang} compact />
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
              {meta.subtitle}
            </p>
          </div>
        </div>
      </section>

      {/* 11 Chapter Visuals Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {chapterSections.map((sec) => {
          const vis = visuals[sec.id];
          const photoSrc = vis.customImageUrl || (vis.kind === 'photo' ? vis.imageUrl : undefined);

          return (
            <article
              key={sec.id}
              onClick={() => onJumpToChapter(sec.id)}
              className="bg-[#FBF9F4] border border-[#DDD4C3] hover:border-[#123722]/45 transition-colors flex flex-col cursor-pointer group"
            >
              {/* Visual Preview */}
              <div className="relative aspect-[16/9] bg-[#EFE9DC] border-b border-[#E3DBC9] overflow-hidden">
                {photoSrc ? (
                  <img
                    src={photoSrc}
                    alt={vis.alt}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover block group-hover:scale-[1.02] transition-transform duration-300"
                  />
                ) : vis.plateId ? (
                  <ArchivalPlate
                    plateId={vis.plateId}
                    lang={lang}
                    className="w-full h-full object-contain bg-[#F6F1E6] group-hover:scale-[1.02] transition-transform duration-300"
                  />
                ) : null}
              </div>

              {/* Read-Only Details */}
              <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-3">
                <div>
                  <p className="text-xs text-[#7A5B22] tabular-nums mb-1">
                    {r.figLabel} {vis.figureNumber} ·{' '}
                    {vis.kind === 'photo' ? g.editorialPhotoTag : g.scientificPlateTag}
                  </p>

                  <h3
                    className={`${displayFont} text-base font-bold text-[#123722] group-hover:underline leading-snug`}
                  >
                    {sec.shortTitle}
                  </h3>

                  <p className={`mt-2 text-xs ${bookFont} text-[#454944] leading-relaxed`}>
                    {vis.caption}
                  </p>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
