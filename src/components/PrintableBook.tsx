import type { BookBlock, BookLanguage, BookSection, ChapterVisual } from '../types/book';
import { BOOK_META } from '../data/illustrations';
import { ChapterFigure } from './ChapterFigure';
import { renderInlineRuns } from './EditorialReader';

interface PrintableBookProps {
  lang: BookLanguage;
  sections: BookSection[];
  visuals: Record<string, ChapterVisual>;
  coverUrl: string;
}

/**
 * Hidden on screen, rendered cleanly during window.print() so "Save as PDF"
 * exports the entire 17-section illustrated book formatted for 6x9 KDP Paperback.
 */
export function PrintableBook({ lang, sections, visuals, coverUrl }: PrintableBookProps) {
  const meta = BOOK_META[lang];
  const displayFont = lang === 'en' ? 'font-display-en' : 'font-display-hi';
  const bookFont = lang === 'en' ? 'font-book-en' : 'font-book-hi';

  return (
    <div className={`hidden print-only ${bookFont} text-[#111111]`}>
      {/* Cover Page */}
      <div className="text-center py-6">
        <img
          src={coverUrl}
          alt={meta.title}
          referrerPolicy="no-referrer"
          className="mx-auto max-h-[7.2in] w-auto"
        />
      </div>

      {/* All 17 Sections */}
      {sections.map((section) => {
        const visual = visuals[section.id];
        const showVisual = Boolean(visual && visual.enabled);
        let figInserted = false;

        return (
          <section key={section.id} className="print-page-break">
            {section.kind === 'title' ? (
              <h1 className={`${displayFont} text-3xl font-bold text-center mt-16 mb-4`}>
                {section.heading}
              </h1>
            ) : section.kind !== 'copyright' ? (
              <h2 className={`${displayFont} text-2xl font-bold mb-5 text-[#123722]`}>
                {section.heading}
              </h2>
            ) : null}

            {showVisual && visual.placement === 'chapter-opener' && (
              <ChapterFigure visual={visual} lang={lang} compact />
            )}

            {section.blocks.map((block: BookBlock, idx: number) => {
              if (block.type === 'paragraph') {
                const isQuote = block.variant === 'quote';
                const node = (
                  <p
                    key={idx}
                    className={
                      isQuote
                        ? 'italic my-4 py-3 border-y border-[#cccccc] text-left'
                        : block.variant === 'center'
                          ? 'text-center my-3'
                          : block.variant === 'no-indent'
                            ? 'mb-3'
                            : 'mb-3 text-justify indent-6 leading-[1.8]'
                    }
                  >
                    {renderInlineRuns(block.runs)}
                  </p>
                );

                if (showVisual && !figInserted && isQuote && visual.placement === 'after-quote') {
                  figInserted = true;
                  return (
                    <div key={idx}>
                      {node}
                      <ChapterFigure visual={visual} lang={lang} compact />
                    </div>
                  );
                }

                return node;
              }

              return (
                <ul key={idx} className="list-disc pl-6 my-4 space-y-1.5">
                  {block.items.map((item, i) => (
                    <li key={i}>{renderInlineRuns(item)}</li>
                  ))}
                </ul>
              );
            })}

            {showVisual && visual.placement !== 'chapter-opener' && !figInserted && (
              <ChapterFigure visual={visual} lang={lang} compact />
            )}
          </section>
        );
      })}
    </div>
  );
}
