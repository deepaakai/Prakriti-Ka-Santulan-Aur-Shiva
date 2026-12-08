// App.tsx
import { useEffect, useMemo, useState } from 'react';
import { RAW_MANUSCRIPT_HTML } from './data/rawManuscript';
import { RAW_MANUSCRIPT_EN_HTML } from './data/rawManuscriptEn';
import { BOOK_META, DEFAULT_CHAPTER_VISUALS_BY_LANG } from './data/illustrations';
import { UI_STRINGS } from './data/i18n';
import { getBookStats, parseManuscriptHtml } from './utils/bookParser';
import type { AppView, BookLanguage, ChapterVisual } from './types/book';
import { TopBar } from './components/TopBar';
import { EditorialReader } from './components/EditorialReader';
import { KindlePreview } from './components/KindlePreview';
import { PhotoGalleryManager } from './components/PhotoGalleryManager';
import { KdpGuideView } from './components/KdpGuideView';

export default function App() {
  const sectionsByLang = useMemo(
    () => ({
      hi: parseManuscriptHtml(RAW_MANUSCRIPT_HTML, 'hi'),
      en: parseManuscriptHtml(RAW_MANUSCRIPT_EN_HTML, 'en'),
    }),
    []
  );

  const [lang, setLang] = useState<BookLanguage>('hi');
  const [activeView, setActiveView] = useState<AppView>('reader');
  const [activeSectionId, setActiveSectionId] = useState<string>('title-page');
  const [visualsByLang, setVisualsByLang] = useState<
    Record<BookLanguage, Record<string, ChapterVisual>>
  >(DEFAULT_CHAPTER_VISUALS_BY_LANG);
  const [coverByLang, setCoverByLang] = useState<Record<BookLanguage, string>>({
    hi: BOOK_META.hi.coverUrl,
    en: BOOK_META.en.coverUrl,
  });
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);

  const sections = sectionsByLang[lang];
  const visuals = visualsByLang[lang];
  const coverUrl = coverByLang[lang];
  const companionLang: BookLanguage = lang === 'hi' ? 'en' : 'hi';
  const companionCoverUrl = coverByLang[companionLang];
  const stats = useMemo(() => getBookStats(sections), [sections]);
  const meta = BOOK_META[lang];
  const footerUi = UI_STRINGS[lang].footer;

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title =
      lang === 'en'
        ? `${BOOK_META.en.title} — Illustrated Bilingual Web eBook`
        : `${BOOK_META.hi.title} — सचित्र वेब ई-बुक`;
  }, [lang]);

  const handleUpdateVisual = (sectionId: string, patch: Partial<ChapterVisual>) => {
    setVisualsByLang((prev) => {
      const currentLangVisuals = prev[lang];
      const existing = currentLangVisuals[sectionId];
      if (!existing) return prev;
      return {
        ...prev,
        [lang]: {
          ...currentLangVisuals,
          [sectionId]: { ...existing, ...patch },
        },
      };
    });
  };

  const handleUploadCustomImage = (sectionId: string, dataUrl: string) => {
    setVisualsByLang((prev) => ({
      hi: prev.hi[sectionId]
        ? { ...prev.hi, [sectionId]: { ...prev.hi[sectionId], customImageUrl: dataUrl, enabled: true } }
        : prev.hi,
      en: prev.en[sectionId]
        ? { ...prev.en, [sectionId]: { ...prev.en[sectionId], customImageUrl: dataUrl, enabled: true } }
        : prev.en,
    }));
  };

  const handleResetCustomImage = (sectionId: string) => {
    setVisualsByLang((prev) => ({
      hi: prev.hi[sectionId]
        ? { ...prev.hi, [sectionId]: { ...prev.hi[sectionId], customImageUrl: undefined } }
        : prev.hi,
      en: prev.en[sectionId]
        ? { ...prev.en, [sectionId]: { ...prev.en[sectionId], customImageUrl: undefined } }
        : prev.en,
    }));
  };

  const handleChangeCover = (dataUrl: string) => {
    setCoverByLang((prev) => ({ ...prev, [lang]: dataUrl }));
  };

  const handleResetCover = () => {
    setCoverByLang((prev) => ({ ...prev, [lang]: BOOK_META[lang].coverUrl }));
  };

  const handleJumpToChapter = (sectionId: string) => {
    setActiveSectionId(sectionId);
    setActiveView('reader');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const activeVisualCount = Object.values(visuals).filter((v) => v.enabled).length;
  const noop = () => {};

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F3EA] text-[#1C201D]">
      <TopBar
        lang={lang}
        activeView={activeView}
        onChangeView={(view) => {
          setActiveView(view);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onOpenExport={noop}
        mobileMenuOpen={mobileMenuOpen}
        onToggleMobileMenu={() => setMobileMenuOpen((v) => !v)}
      />

      <div className="flex-1">
        {activeView === 'reader' && (
          <EditorialReader
            lang={lang}
            onChangeLang={setLang}
            sections={sections}
            activeSectionId={activeSectionId}
            onSelectSection={setActiveSectionId}
            visuals={visuals}
            coverUrl={coverUrl}
            companionCoverUrl={companionCoverUrl}
            onUploadCustomImage={handleUploadCustomImage}
            onResetCustomImage={handleResetCustomImage}
            onUpdateVisual={handleUpdateVisual}
            onOpenKindlePreview={() => {
              setActiveView('kindle');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onOpenExport={noop}
            stats={stats}
          />
        )}

        {activeView === 'kindle' && (
          <KindlePreview
            lang={lang}
            onChangeLang={setLang}
            sections={sections}
            activeSectionId={activeSectionId}
            onSelectSection={setActiveSectionId}
            visuals={visuals}
            coverUrl={coverUrl}
            onOpenExport={noop}
          />
        )}

        {activeView === 'gallery' && (
          <PhotoGalleryManager
            lang={lang}
            onChangeLang={setLang}
            sections={sections}
            visuals={visuals}
            coverUrl={coverUrl}
            onChangeCover={handleChangeCover}
            onResetCover={handleResetCover}
            onUploadCustomImage={handleUploadCustomImage}
            onResetCustomImage={handleResetCustomImage}
            onUpdateVisual={handleUpdateVisual}
            onJumpToChapter={handleJumpToChapter}
            onOpenExport={noop}
          />
        )}

        {activeView === 'guide' && (
          <KdpGuideView
            lang={lang}
            onChangeLang={setLang}
            activeVisualCount={activeVisualCount}
            totalSections={stats.totalSections}
            totalWords={stats.totalWords}
            estimatedKdpPages={stats.estimatedKdpPages}
            onOpenExport={noop}
          />
        )}
      </div>

      {/* Quiet Editorial Footer */}
      <footer className="border-t border-[#DDD4C3] bg-[#F3EDE0] mt-12">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#5C5B54]">
          <p>
            © 2026 {meta.author} · {meta.title} — {footerUi.editionSuffix}
          </p>
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => setActiveView('gallery')}
              className="hover:text-[#123722] transition-colors cursor-pointer"
            >
              {footerUi.galleryLink}
            </button>
            <button
              type="button"
              onClick={() => setActiveView('guide')}
              className="hover:text-[#123722] transition-colors cursor-pointer"
            >
              {footerUi.guideLink}
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
