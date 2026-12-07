import type { BookLanguage } from '../types/book';

interface EditionToggleProps {
  lang: BookLanguage;
  onChange: (lang: BookLanguage) => void;
  compact?: boolean;
}

export function EditionToggle({ lang, onChange, compact = false }: EditionToggleProps) {
  return (
    <div
      role="group"
      aria-label={lang === 'en' ? 'Select book edition language' : 'पुस्तक भाषा संस्करण चुनें'}
      className={`inline-flex items-center p-0.5 bg-[#EFE9DC] border border-[#DDD4C3] rounded-md ${
        compact ? '' : 'w-full'
      }`}
    >
      <button
        type="button"
        onClick={() => onChange('hi')}
        aria-pressed={lang === 'hi'}
        className={`${compact ? 'px-2.5 py-1 text-xs' : 'flex-1 px-3 py-1.5 text-xs'} font-medium rounded transition-colors whitespace-nowrap cursor-pointer ${
          lang === 'hi'
            ? 'bg-[#123722] text-[#F7F3EA]'
            : 'text-[#3F433D] hover:text-[#123722]'
        }`}
      >
        हिन्दी
      </button>
      <button
        type="button"
        onClick={() => onChange('en')}
        aria-pressed={lang === 'en'}
        className={`${compact ? 'px-2.5 py-1 text-xs' : 'flex-1 px-3 py-1.5 text-xs'} font-medium rounded transition-colors whitespace-nowrap cursor-pointer ${
          lang === 'en'
            ? 'bg-[#123722] text-[#F7F3EA]'
            : 'text-[#3F433D] hover:text-[#123722]'
        }`}
      >
        English
      </button>
    </div>
  );
}
