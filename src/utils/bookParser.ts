import type { BookBlock, BookLanguage, BookSection, InlineRun, SectionKind } from '../types/book';

const HTML_ENTITY_MAP: Record<string, string> = {
  '&quot;': '"',
  '&#x27;': "'",
  '&#39;': "'",
  '&apos;': "'",
  '&amp;': '&',
  '&lt;': '<',
  '&gt;': '>',
  '&nbsp;': ' ',
  '&minus;': '−',
  '&deg;': '°',
  '&mdash;': '—',
  '&ndash;': '–',
  '&lsquo;': '‘',
  '&rsquo;': '’',
  '&ldquo;': '“',
  '&rdquo;': '”',
  '&copy;': '©',
};

export function decodeHtmlEntities(input: string): string {
  return input
    .replace(
      /&(?:quot|#x27|#39|apos|amp|lt|gt|nbsp|minus|deg|mdash|ndash|lsquo|rsquo|ldquo|rdquo|copy);/g,
      (entity) => HTML_ENTITY_MAP[entity] ?? entity
    )
    .replace(/&#x([0-9a-fA-F]+);/g, (_, hex) => String.fromCodePoint(parseInt(hex, 16)))
    .replace(/&#(\d+);/g, (_, dec) => String.fromCodePoint(parseInt(dec, 10)));
}

export function parseInlineRuns(rawInnerHtml: string): InlineRun[] {
  const runs: InlineRun[] = [];
  const tokenRegex = /<(em|sup)>([\s\S]*?)<\/\1>/gi;
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = tokenRegex.exec(rawInnerHtml)) !== null) {
    if (match.index > lastIndex) {
      const plain = decodeHtmlEntities(rawInnerHtml.slice(lastIndex, match.index).replace(/<[^>]+>/g, ''));
      if (plain.length > 0) {
        runs.push({ type: 'text', value: plain });
      }
    }
    const tag = match[1].toLowerCase() as 'em' | 'sup';
    const content = decodeHtmlEntities(match[2].replace(/<[^>]+>/g, ''));
    if (content.length > 0) {
      runs.push({ type: tag, value: content });
    }
    lastIndex = tokenRegex.lastIndex;
  }

  if (lastIndex < rawInnerHtml.length) {
    const trailing = decodeHtmlEntities(rawInnerHtml.slice(lastIndex).replace(/<[^>]+>/g, ''));
    if (trailing.length > 0) {
      runs.push({ type: 'text', value: trailing });
    }
  }

  return runs;
}

export function runsToPlainText(runs: InlineRun[]): string {
  return runs.map((r) => r.value).join('');
}

export function countWords(text: string): number {
  const cleaned = text.trim();
  if (!cleaned) return 0;
  return cleaned.split(/\s+/).filter(Boolean).length;
}

// Keep alias for compatibility with existing callers/tests
export const countHindiWords = countWords;

function detectLanguage(html: string): BookLanguage {
  if (/lang=["']en["']/i.test(html) || /<h2>\s*Table of Contents\s*<\/h2>/i.test(html)) {
    return 'en';
  }
  return 'hi';
}

function classifySection(
  heading: string,
  index: number,
  lang: BookLanguage
): { id: string; kind: SectionKind; shortTitle: string; chapterNumber?: number } {
  if (index === 0) {
    return {
      id: 'title-page',
      kind: 'title',
      shortTitle: lang === 'en' ? 'Book Cover' : 'मुखपृष्ठ',
    };
  }
  if (index === 1 && !heading) {
    return {
      id: 'copyright',
      kind: 'copyright',
      shortTitle: lang === 'en' ? 'Copyright' : 'कॉपीराइट',
    };
  }
  if (heading.includes('समर्पण') || /^dedication$/i.test(heading)) {
    return {
      id: 'dedication',
      kind: 'dedication',
      shortTitle: lang === 'en' ? 'Dedication' : 'समर्पण',
    };
  }
  if (heading.includes('विषय-सूची') || /^table of contents$/i.test(heading)) {
    return {
      id: 'toc',
      kind: 'toc',
      shortTitle: lang === 'en' ? 'Table of Contents' : 'विषय-सूची',
    };
  }
  if (heading.includes('प्रस्तावना') || /^preface\b/i.test(heading)) {
    return {
      id: 'prologue',
      kind: 'prologue',
      shortTitle: lang === 'en' ? 'Preface' : 'प्रस्तावना',
    };
  }
  const hiChapterMatch = heading.match(/अध्याय\s*(\d+)/);
  if (hiChapterMatch) {
    const num = parseInt(hiChapterMatch[1], 10);
    const colonParts = heading.split(':');
    const concise = colonParts.length > 1 ? colonParts[1].trim().split('—')[0].trim() : heading;
    return {
      id: `chapter-${num}`,
      kind: 'chapter',
      shortTitle: `अध्याय ${num}: ${concise}`,
      chapterNumber: num,
    };
  }
  const enChapterMatch = heading.match(/^Chapter\s+(\d+)/i);
  if (enChapterMatch) {
    const num = parseInt(enChapterMatch[1], 10);
    const colonParts = heading.split(':');
    const concise = colonParts.length > 1 ? colonParts[1].trim().split('—')[0].trim() : heading;
    return {
      id: `chapter-${num}`,
      kind: 'chapter',
      shortTitle: `Ch. ${num}: ${concise}`,
      chapterNumber: num,
    };
  }
  if (heading.includes('आभार') || /^acknowledg(e)?ments$/i.test(heading)) {
    return {
      id: 'acknowledgements',
      kind: 'acknowledgements',
      shortTitle: lang === 'en' ? 'Acknowledgments' : 'आभार',
    };
  }
  if (heading.includes('लेखक परिचय') || /^about the author$/i.test(heading)) {
    return {
      id: 'author',
      kind: 'author',
      shortTitle: lang === 'en' ? 'About the Author' : 'लेखक परिचय',
    };
  }
  return {
    id: `section-${index}`,
    kind: 'chapter',
    shortTitle: heading || (lang === 'en' ? `Section ${index}` : `भाग ${index}`),
  };
}

export function parseManuscriptHtml(html: string, explicitLang?: BookLanguage): BookSection[] {
  const lang = explicitLang ?? detectLanguage(html);
  const bodyMatch = html.match(/<body[^>]*>([\s\S]*?)<\/body>/i);
  const bodyContent = bodyMatch ? bodyMatch[1] : html;
  const rawChunks = bodyContent
    .split(/<div\s+class=["']page-break["']\s*><\/div>/i)
    .map((chunk) => chunk.trim())
    .filter(Boolean);

  return rawChunks.map((chunk, index) => {
    const h1Match = chunk.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i);
    const h2Match = chunk.match(/<h2[^>]*>([\s\S]*?)<\/h2>/i);
    const rawHeading = h1Match ? h1Match[1] : h2Match ? h2Match[1] : '';
    const heading = decodeHtmlEntities(rawHeading.replace(/<[^>]+>/g, '').trim());

    const blocks: BookBlock[] = [];
    const blockRegex = /<(p|ul)(?:\s+class=["']([^"']+)["'])?[^>]*>([\s\S]*?)<\/\1>/gi;
    let match: RegExpExecArray | null;

    while ((match = blockRegex.exec(chunk)) !== null) {
      const tag = match[1].toLowerCase();
      const className = (match[2] || '').trim();
      const inner = match[3];

      if (tag === 'p') {
        const variant =
          className === 'quote'
            ? 'quote'
            : className === 'center'
              ? 'center'
              : className === 'no-indent'
                ? 'no-indent'
                : 'body';
        const runs = parseInlineRuns(inner);
        if (runs.length > 0) {
          blocks.push({ type: 'paragraph', runs, variant });
        }
      } else if (tag === 'ul') {
        const items: InlineRun[][] = [];
        const liRegex = /<li[^>]*>([\s\S]*?)<\/li>/gi;
        let liMatch: RegExpExecArray | null;
        while ((liMatch = liRegex.exec(inner)) !== null) {
          const runs = parseInlineRuns(liMatch[1].trim());
          if (runs.length > 0) {
            items.push(runs);
          }
        }
        if (items.length > 0) {
          blocks.push({ type: 'list', items });
        }
      }
    }

    const meta = classifySection(heading, index, lang);
    const totalWords =
      countWords(heading) +
      blocks.reduce((sum, block) => {
        if (block.type === 'paragraph') {
          return sum + countWords(runsToPlainText(block.runs));
        }
        return sum + block.items.reduce((s, item) => s + countWords(runsToPlainText(item)), 0);
      }, 0);

    const wpm = lang === 'en' ? 210 : 170;
    const readingMinutes = Math.max(1, Math.round(totalWords / wpm));
    const copyrightFallback = lang === 'en' ? 'Copyright & Publication Details' : 'कॉपीराइट एवं प्रकाशन विवरण';

    return {
      id: meta.id,
      index,
      kind: meta.kind,
      heading: heading || (meta.kind === 'copyright' ? copyrightFallback : meta.shortTitle),
      shortTitle: meta.shortTitle,
      chapterNumber: meta.chapterNumber,
      blocks,
      wordCount: totalWords,
      readingMinutes,
    };
  });
}

export function getBookStats(sections: BookSection[]) {
  const totalWords = sections.reduce((sum, s) => sum + s.wordCount, 0);
  const totalReadingMinutes = Math.max(1, Math.round(totalWords / 185));
  const chapterCount = sections.filter((s) => s.kind === 'chapter' || s.kind === 'prologue').length;
  return {
    totalSections: sections.length,
    chapterCount,
    totalWords,
    totalReadingMinutes,
    estimatedKdpPages: Math.max(1, Math.round(totalWords / 245) + 14),
  };
}
