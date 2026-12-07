import { useRef, useState } from 'react';
import { ImagePlus, RotateCcw } from 'lucide-react';
import type { BookLanguage, ChapterVisual } from '../types/book';
import { UI_STRINGS } from '../data/i18n';
import { ArchivalPlate } from './ArchivalPlate';

interface ChapterFigureProps {
  visual: ChapterVisual;
  lang?: BookLanguage;
  grayscale?: boolean;
  compact?: boolean;
  editable?: boolean;
  onUploadCustomImage?: (sectionId: string, dataUrl: string) => void;
  onResetCustomImage?: (sectionId: string) => void;
}

export function ChapterFigure({
  visual,
  lang = 'hi',
  grayscale = false,
  compact = false,
  editable = false,
  onUploadCustomImage,
  onResetCustomImage,
}: ChapterFigureProps) {
  const [imgError, setImgError] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const ui = UI_STRINGS[lang].reader;
  const bookFont = lang === 'en' ? 'font-book-en' : 'font-book-hi';
  const displayFont = lang === 'en' ? 'font-display-en' : 'font-display-hi';

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !onUploadCustomImage) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setImgError(false);
        onUploadCustomImage(visual.sectionId, reader.result);
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const activePhotoSrc =
    visual.customImageUrl || (visual.kind === 'photo' ? visual.imageUrl : undefined);
  const filterClass = grayscale ? 'grayscale contrast-105' : '';

  return (
    <figure className={`print-avoid-break ${compact ? 'my-5' : 'my-8 sm:my-10'}`}>
      <div className="relative group overflow-hidden border border-[#DDD4C3] bg-[#EFE9DC]">
        {activePhotoSrc && !imgError ? (
          <img
            src={activePhotoSrc}
            alt={visual.alt}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className={`w-full aspect-[16/9] object-cover block ${filterClass}`}
          />
        ) : visual.plateId && !visual.customImageUrl ? (
          <div className={`w-full bg-[#F6F1E6] ${filterClass}`}>
            <ArchivalPlate plateId={visual.plateId} lang={lang} />
          </div>
        ) : (
          <div className="w-full aspect-[16/9] bg-gradient-to-br from-[#EFE9DC] to-[#E2D9C7] flex flex-col items-center justify-center p-6 text-center">
            <span className={`${displayFont} text-lg text-[#123722]`}>{visual.alt}</span>
            <span className="mt-1 text-xs text-[#5C5B54]">
              {ui.figLabel} {visual.figureNumber}
            </span>
          </div>
        )}

        {editable && onUploadCustomImage && (
          <div className="no-print absolute top-3 right-3 flex items-center gap-2 opacity-95 sm:opacity-0 sm:group-hover:opacity-100 focus-within:opacity-100 transition-opacity duration-150">
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="sr-only"
              aria-label={ui.selectPhotoAria(visual.figureNumber)}
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-[#123722]/90 hover:bg-[#123722] text-[#F7F3EA] rounded shadow-sm backdrop-blur-xs cursor-pointer"
            >
              <ImagePlus className="w-3.5 h-3.5" />
              <span>{ui.changePhotoBtn}</span>
            </button>
            {visual.customImageUrl && onResetCustomImage && (
              <button
                type="button"
                onClick={() => onResetCustomImage(visual.sectionId)}
                aria-label={ui.resetPhotoAria}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium bg-[#FBF9F4]/95 hover:bg-white text-[#1C201D] border border-[#DDD4C3] rounded shadow-sm cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>{ui.resetPhotoBtn}</span>
              </button>
            )}
          </div>
        )}
      </div>

      <figcaption
        className={`${bookFont} italic text-[#55574F] text-center leading-relaxed ${
          compact ? 'mt-2 text-xs' : 'mt-3 text-xs sm:text-sm px-2'
        }`}
      >
        {visual.caption}
      </figcaption>
    </figure>
  );
}
