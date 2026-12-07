import { useEffect, useState } from 'react';
import { CheckCircle2, Download, FileText, Globe, Printer, X } from 'lucide-react';
import type { BookLanguage, BookSection, ChapterVisual, KdpExportOptions } from '../types/book';
import { BOOK_META } from '../data/illustrations';
import { UI_STRINGS } from '../data/i18n';
import {
  buildKdpHtmlString,
  buildWebEbookHtmlString,
  prepareEmbeddedImages,
  triggerFileDownload,
} from '../utils/kdpExporter';
import { EditionToggle } from './EditionToggle';

interface KdpExportModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: BookLanguage;
  onChangeLang: (lang: BookLanguage) => void;
  sections: BookSection[];
  visuals: Record<string, ChapterVisual>;
  coverUrl: string;
}

export function KdpExportModal({
  isOpen,
  onClose,
  lang,
  onChangeLang,
  sections,
  visuals,
  coverUrl,
}: KdpExportModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const [options, setOptions] = useState<KdpExportOptions>({
    includeCoverInside: false,
    includeCaptions: true,
    grayscaleForPaperwhite: false,
    includeLinkedToc: true,
    fontSizePt: 11.5,
  });
  const [exportStatus, setExportStatus] = useState<string>('');
  const [busy, setBusy] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string>('');

  useEffect(() => {
    setExportStatus('');
    setErrorMsg('');
  }, [lang, isOpen]);

  if (!isOpen) return null;

  const m = UI_STRINGS[lang].exportModal;
  const meta = BOOK_META[lang];
  const displayFont = lang === 'en' ? 'font-display-en' : 'font-display-hi';
  const activeVisualsCount = Object.values(visuals).filter((v) => v.enabled).length;

  const handleExport = async (format: 'web-ebook' | 'kdp-html' | 'doc') => {
    setBusy(true);
    setErrorMsg('');
    setExportStatus(m.statusPreparing);
    try {
      const forceIncludeCover = format === 'web-ebook';
      const embedded = await prepareEmbeddedImages(
        sections,
        visuals,
        coverUrl,
        options,
        (done, total) => {
          setExportStatus(m.statusProgress(done, total));
        },
        lang,
        forceIncludeCover
      );

      if (format === 'web-ebook') {
        const webHtml = buildWebEbookHtmlString(sections, visuals, embedded, options, lang);
        triggerFileDownload(
          webHtml,
          `${meta.filenamePrefix}_Web_eBook.html`,
          'text/html;charset=utf-8'
        );
        setExportStatus(m.statusWebEbookDone(activeVisualsCount));
      } else {
        const htmlOutput = buildKdpHtmlString(sections, visuals, embedded, options, lang);
        if (format === 'kdp-html') {
          triggerFileDownload(
            htmlOutput,
            `${meta.filenamePrefix}_KDP_Illustrated.html`,
            'text/html;charset=utf-8'
          );
          setExportStatus(m.statusKdpHtmlDone(activeVisualsCount));
        } else {
          triggerFileDownload(
            htmlOutput,
            `${meta.filenamePrefix}_KindleCreate.doc`,
            'application/msword;charset=utf-8'
          );
          setExportStatus(m.statusDocDone(activeVisualsCount));
        }
      }
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? `${m.errorPrefix} ${err.message}` : m.errorGeneric
      );
      setExportStatus('');
    } finally {
      setBusy(false);
    }
  };

  const handlePrintPdf = () => {
    onClose();
    setTimeout(() => {
      window.print();
    }, 180);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="kdp-export-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
      className="no-print fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#141A16]/55 backdrop-blur-xs"
    >
      <div className="w-full max-w-[640px] bg-[#FBF9F4] border border-[#D4CBB7] shadow-2xl overflow-hidden max-h-[92vh] flex flex-col">
        {/* Modal Header */}
        <div className="px-6 py-5 border-b border-[#E0D8C8] flex items-center justify-between gap-4 bg-[#F7F3EA]">
          <div>
            <p className="text-xs text-[#7A5B22]">{m.eyebrow}</p>
            <h2 id="kdp-export-title" className={`${displayFont} text-xl sm:text-2xl font-bold text-[#123722] mt-0.5`}>
              {m.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={m.closeAria}
            className="p-2 text-[#54574F] hover:text-[#123722] hover:bg-[#EFE9DC] rounded cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 overflow-y-auto space-y-5">
          {/* Edition Selector Row */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#E2DAC9]">
            <div className="flex items-center gap-3">
              <img
                src={coverUrl}
                alt={meta.title}
                referrerPolicy="no-referrer"
                className="w-10 h-14 object-cover border border-[#D4CBB7] shrink-0"
              />
              <div>
                <p className="text-[11px] text-[#7A5B22]">{m.editionSelectorLabel}</p>
                <p className={`${displayFont} text-base font-bold text-[#123722]`}>{meta.title}</p>
              </div>
            </div>
            <EditionToggle lang={lang} onChange={onChangeLang} compact />
          </div>

          {/* Readiness Status */}
          <div className="bg-[#F7F3EA] border border-[#E2DAC9] p-4 space-y-2 text-xs text-[#2B2F2C]">
            <p className="font-semibold text-[#123722] text-sm mb-1">{m.summaryTitle}</p>
            <p className="flex items-center gap-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#123722] shrink-0" />
              <span>{m.summaryVerbatim(sections.length)}</span>
            </p>
            <p className="flex items-center gap-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#123722] shrink-0" />
              <span>{m.summaryVisuals(activeVisualsCount)}</span>
            </p>
            <p className="flex items-center gap-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#123722] shrink-0" />
              <span>{m.summaryCover}</span>
            </p>
          </div>

          {/* Export Checkboxes */}
          <fieldset className="space-y-3">
            <legend className="text-xs font-semibold text-[#123722] mb-2">{m.optionsLegend}</legend>

            <label className="flex items-start gap-3 text-sm text-[#242825] cursor-pointer">
              <input
                type="checkbox"
                checked={options.includeLinkedToc}
                onChange={(e) => setOptions((o) => ({ ...o, includeLinkedToc: e.target.checked }))}
                className="mt-1 accent-[#123722]"
              />
              <span>
                <span className="font-medium block">{m.optLinkedTocTitle}</span>
                <span className="text-xs text-[#616058]">{m.optLinkedTocDesc}</span>
              </span>
            </label>

            <label className="flex items-start gap-3 text-sm text-[#242825] cursor-pointer">
              <input
                type="checkbox"
                checked={options.includeCaptions}
                onChange={(e) => setOptions((o) => ({ ...o, includeCaptions: e.target.checked }))}
                className="mt-1 accent-[#123722]"
              />
              <span>
                <span className="font-medium block">{m.optCaptionsTitle}</span>
                <span className="text-xs text-[#616058]">{m.optCaptionsDesc}</span>
              </span>
            </label>

            <label className="flex items-start gap-3 text-sm text-[#242825] cursor-pointer">
              <input
                type="checkbox"
                checked={options.includeCoverInside}
                onChange={(e) =>
                  setOptions((o) => ({ ...o, includeCoverInside: e.target.checked }))
                }
                className="mt-1 accent-[#123722]"
              />
              <span>
                <span className="font-medium block">{m.optCoverInsideTitle}</span>
                <span className="text-xs text-[#616058]">{m.optCoverInsideDesc}</span>
              </span>
            </label>

            <label className="flex items-start gap-3 text-sm text-[#242825] cursor-pointer">
              <input
                type="checkbox"
                checked={options.grayscaleForPaperwhite}
                onChange={(e) =>
                  setOptions((o) => ({ ...o, grayscaleForPaperwhite: e.target.checked }))
                }
                className="mt-1 accent-[#123722]"
              />
              <span>
                <span className="font-medium block">{m.optGrayscaleTitle}</span>
                <span className="text-xs text-[#616058]">{m.optGrayscaleDesc}</span>
              </span>
            </label>
          </fieldset>

          {/* Status / Error Feedback */}
          {exportStatus && (
            <div className="p-3.5 bg-[#123722]/8 border border-[#123722]/25 text-xs sm:text-sm text-[#123722] font-medium">
              {exportStatus}
            </div>
          )}
          {errorMsg && (
            <div className="p-3.5 bg-[#9A3412]/10 border border-[#9A3412]/30 text-xs sm:text-sm text-[#9A3412] font-medium">
              {errorMsg}
            </div>
          )}

          {/* Export Action Buttons */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
            {/* Primary Standalone Web Page eBook Download */}
            <button
              type="button"
              disabled={busy}
              onClick={() => handleExport('web-ebook')}
              className="sm:col-span-2 flex flex-col items-center justify-center gap-0.5 px-5 py-3 text-sm font-medium bg-[#123722] hover:bg-[#0B2616] disabled:opacity-60 text-[#F7F3EA] rounded-md transition-colors cursor-pointer"
            >
              <span className="inline-flex items-center gap-2">
                <Globe className="w-4 h-4" />
                <span>{m.webEbookBtn}</span>
              </span>
              <span className="text-[11px] font-normal text-[#DFD7C4]">{m.webEbookDesc}</span>
            </button>

            <button
              type="button"
              disabled={busy}
              onClick={() => handleExport('kdp-html')}
              className="sm:col-span-2 inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-medium bg-[#EFE9DC] hover:bg-[#E4DCCB] text-[#123722] rounded-md transition-colors cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>{m.kdpHtmlBtn}</span>
            </button>

            <button
              type="button"
              disabled={busy}
              onClick={() => handleExport('doc')}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-medium bg-[#EFE9DC] hover:bg-[#E4DCCB] text-[#123722] rounded-md transition-colors cursor-pointer"
            >
              <FileText className="w-4 h-4" />
              <span>{m.wordDocBtn}</span>
            </button>

            <button
              type="button"
              disabled={busy}
              onClick={handlePrintPdf}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-medium bg-[#EFE9DC] hover:bg-[#E4DCCB] text-[#123722] rounded-md transition-colors cursor-pointer"
            >
              <Printer className="w-4 h-4" />
              <span>{m.paperbackPdfBtn}</span>
            </button>

            <a
              href={coverUrl}
              download={meta.coverFilename}
              className="sm:col-span-2 inline-flex items-center justify-center gap-2 px-4 py-2 text-xs font-medium text-[#524A38] hover:text-[#123722] border border-[#DDD4C3] hover:border-[#123722]/40 rounded-md transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              <span>{m.coverDownloadBtn}</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
