import type {
  ArchivalPlateId,
  BookBlock,
  BookLanguage,
  BookSection,
  ChapterVisual,
  InlineRun,
  KdpExportOptions,
} from '../types/book';
import { BOOK_META } from '../data/illustrations';
import { getArchivalPlateSvg } from '../components/ArchivalPlate';

export function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function renderRunsToHtml(runs: InlineRun[]): string {
  return runs
    .map((run) => {
      const escaped = escapeHtml(run.value);
      if (run.type === 'em') return `<em>${escaped}</em>`;
      if (run.type === 'sup') return `<sup>${escaped}</sup>`;
      return escaped;
    })
    .join('');
}

function renderFigureHtml(
  visual: ChapterVisual,
  dataUrl: string,
  includeCaptions: boolean
): string {
  const captionHtml = includeCaptions
    ? `<figcaption class="fig-caption">${escapeHtml(visual.caption)}</figcaption>`
    : '';
  return `<figure class="book-figure">
  <img src="${dataUrl}" alt="${escapeHtml(visual.alt)}" class="book-img" />
  ${captionHtml}
</figure>`;
}

function renderBlocksWithVisual(
  section: BookSection,
  visual: ChapterVisual | undefined,
  embeddedImageUrl: string | undefined,
  options: KdpExportOptions,
  sectionLookup: Map<string, string>
): string {
  const showFigure = Boolean(visual && visual.enabled && embeddedImageUrl);
  const figHtml =
    showFigure && visual && embeddedImageUrl
      ? renderFigureHtml(visual, embeddedImageUrl, options.includeCaptions)
      : '';

  const renderedBlocks: string[] = [];

  if (showFigure && visual?.placement === 'chapter-opener') {
    renderedBlocks.push(figHtml);
  }

  let figureInserted = visual?.placement === 'chapter-opener';
  const bodyBlocksCount = section.blocks.filter(
    (b) => b.type === 'paragraph' && b.variant === 'body'
  ).length;
  const midTargetIndex = Math.max(1, Math.floor(bodyBlocksCount / 2));
  let bodySeen = 0;

  section.blocks.forEach((block: BookBlock) => {
    if (block.type === 'paragraph') {
      const cls =
        block.variant === 'quote'
          ? ' class="quote"'
          : block.variant === 'center'
            ? ' class="center"'
            : block.variant === 'no-indent'
              ? ' class="no-indent"'
              : '';
      renderedBlocks.push(`<p${cls}>${renderRunsToHtml(block.runs)}</p>`);

      if (showFigure && !figureInserted && visual?.placement === 'after-quote' && block.variant === 'quote') {
        renderedBlocks.push(figHtml);
        figureInserted = true;
      }

      if (block.variant === 'body') {
        bodySeen += 1;
        if (showFigure && !figureInserted && visual?.placement === 'mid-chapter' && bodySeen === midTargetIndex) {
          renderedBlocks.push(figHtml);
          figureInserted = true;
        }
      }
    } else if (block.type === 'list') {
      const itemsHtml = block.items
        .map((itemRuns) => {
          const textHtml = renderRunsToHtml(itemRuns);
          if (section.kind === 'toc' && options.includeLinkedToc) {
            const plain = itemRuns.map((r) => r.value).join('').trim();
            const targetId = sectionLookup.get(plain);
            if (targetId) {
              return `  <li><a href="#${escapeHtml(targetId)}">${textHtml}</a></li>`;
            }
          }
          return `  <li>${textHtml}</li>`;
        })
        .join('\n');
      renderedBlocks.push(`<ul>\n${itemsHtml}\n</ul>`);
    }
  });

  if (showFigure && !figureInserted) {
    renderedBlocks.splice(Math.min(1, renderedBlocks.length), 0, figHtml);
  }

  return renderedBlocks.join('\n');
}

export function buildKdpHtmlString(
  sections: BookSection[],
  visuals: Record<string, ChapterVisual>,
  embeddedImages: Record<string, string>,
  options: KdpExportOptions,
  lang: BookLanguage = 'hi'
): string {
  const meta = BOOK_META[lang];
  const sectionLookup = new Map<string, string>();
  sections.forEach((sec) => {
    if (sec.heading) {
      sectionLookup.set(sec.heading.trim(), sec.id);
    }
  });

  const parts: string[] = [];

  if (options.includeCoverInside && embeddedImages['__cover__']) {
    parts.push(`<div class="cover-page">
  <img src="${embeddedImages['__cover__']}" alt="${escapeHtml(meta.title)} — ${escapeHtml(meta.author)}" class="cover-img" />
</div>`);
  }

  sections.forEach((section, idx) => {
    const needsPageBreak = idx > 0 || (options.includeCoverInside && Boolean(embeddedImages['__cover__']));
    const breakMarkup = needsPageBreak ? '<div class="page-break"></div>\n' : '';
    const visual = visuals[section.id];
    const embeddedUrl = embeddedImages[section.id];

    let headingMarkup = '';
    if (section.kind === 'title') {
      headingMarkup = `<h1 id="${escapeHtml(section.id)}" class="title">${escapeHtml(section.heading)}</h1>`;
    } else if (section.kind !== 'copyright' && section.heading) {
      headingMarkup = `<h2 id="${escapeHtml(section.id)}">${escapeHtml(section.heading)}</h2>`;
    }

    const bodyMarkup = renderBlocksWithVisual(section, visual, embeddedUrl, options, sectionLookup);
    parts.push(`${breakMarkup}${headingMarkup}\n${bodyMarkup}`);
  });

  const bodyFont =
    lang === 'en'
      ? '"Lora", Georgia, "Times New Roman", serif'
      : '"Noto Serif Devanagari", "Mangal", Georgia, serif';

  return `<!DOCTYPE html>
<html lang="${lang}">
<head>
<meta charset="UTF-8">
<meta name="author" content="${escapeHtml(meta.author)}">
<title>${escapeHtml(meta.title)}</title>
<style>
  body {
    font-family: ${bodyFont};
    font-size: ${options.fontSizePt}pt;
    line-height: 1.8;
    margin: 0;
    padding: 0;
    color: #111111;
    background-color: #ffffff;
  }
  .cover-page {
    text-align: center;
    margin: 0;
    padding: 0;
    page-break-after: always;
  }
  .cover-img {
    max-width: 100%;
    max-height: 92vh;
    height: auto;
    display: block;
    margin: 0 auto;
  }
  h1.title {
    page-break-before: avoid;
    font-size: 26pt;
    text-align: center;
    margin-top: 2.5em;
    margin-bottom: 0.45em;
    color: #123722;
  }
  h2 {
    font-size: 17.5pt;
    margin-top: 1.5em;
    margin-bottom: 0.75em;
    color: #123722;
    page-break-after: avoid;
  }
  p {
    margin-top: 0;
    margin-bottom: 0.95em;
    text-align: justify;
    text-indent: 1.5em;
  }
  p.no-indent {
    text-indent: 0;
  }
  p.center {
    text-align: center;
    text-indent: 0;
  }
  p.quote {
    font-style: italic;
    margin: 1.1em 1.2em 1.3em 1.2em;
    padding: 0.75em 0;
    border-top: 1px solid #d6cebe;
    border-bottom: 1px solid #d6cebe;
    text-indent: 0;
    text-align: left;
    color: #2b2f2c;
  }
  ul {
    margin: 1em 0 1.5em 1.5em;
    padding: 0;
  }
  li {
    margin-bottom: 0.55em;
  }
  a {
    color: #123722;
    text-decoration: none;
  }
  figure.book-figure {
    margin: 1.4em 0 1.6em 0;
    padding: 0;
    text-align: center;
    page-break-inside: avoid;
    break-inside: avoid;
  }
  img.book-img {
    max-width: 100%;
    width: 100%;
    height: auto;
    display: block;
    margin: 0 auto;
    border: 1px solid #e2ddd2;
  }
  figcaption.fig-caption {
    font-size: 9.5pt;
    font-style: italic;
    color: #4a4b46;
    margin-top: 0.55em;
    text-align: center;
    line-height: 1.5;
  }
  .page-break {
    page-break-before: always;
    break-before: page;
  }
</style>
</head>
<body>
${parts.join('\n\n')}
</body>
</html>
`;
}

/**
 * Generates a complete, self-contained, archival museum-grade Web Page eBook (.html)
 * with embedded cover, embedded Base64 photographs & scientific plates, sticky sidebar TOC,
 * font size stepper, and reading progress bar — works 100% offline or on GitHub Pages.
 */
export function buildWebEbookHtmlString(
  sections: BookSection[],
  visuals: Record<string, ChapterVisual>,
  embeddedImages: Record<string, string>,
  options: KdpExportOptions,
  lang: BookLanguage = 'hi'
): string {
  const meta = BOOK_META[lang];
  const sectionLookup = new Map<string, string>();
  sections.forEach((sec) => {
    if (sec.heading) {
      sectionLookup.set(sec.heading.trim(), sec.id);
    }
  });

  const totalWords = sections.reduce((sum, s) => sum + s.wordCount, 0);
  const activeVisualsCount = sections.filter((s) => visuals[s.id]?.enabled && embeddedImages[s.id]).length;

  const sidebarItems = sections
    .map((sec, idx) => {
      const num = String(idx + 1).padStart(2, '0');
      const vis = visuals[sec.id];
      const figBadge =
        vis?.enabled && embeddedImages[sec.id]
          ? `<span class="toc-fig">${lang === 'en' ? 'Fig.' : 'चि.'}${vis.figureNumber}</span>`
          : '';
      return `<li><a href="#${escapeHtml(sec.id)}" class="toc-link"><span class="toc-num">${num}</span><span class="toc-text">${escapeHtml(sec.shortTitle)}</span>${figBadge}</a></li>`;
    })
    .join('\n');

  const mobileSelectOptions = sections
    .map(
      (sec, idx) =>
        `<option value="#${escapeHtml(sec.id)}">${String(idx + 1).padStart(2, '0')}. ${escapeHtml(sec.shortTitle)}</option>`
    )
    .join('\n');

  const sectionArticles = sections
    .filter((s) => s.kind !== 'title')
    .map((section) => {
      const visual = visuals[section.id];
      const embeddedUrl = embeddedImages[section.id];
      const headingMarkup =
        section.kind !== 'copyright' && section.heading
          ? `<h2>${escapeHtml(section.heading)}</h2>`
          : `<h2 class="copyright-heading">${escapeHtml(section.heading)}</h2>`;
      const bodyMarkup = renderBlocksWithVisual(section, visual, embeddedUrl, options, sectionLookup);
      return `<section id="${escapeHtml(section.id)}" class="ebook-section">
  <div class="section-meta">${escapeHtml(
    lang === 'en'
      ? `${section.wordCount.toLocaleString('en-US')} words · ~${section.readingMinutes} min read`
      : `${section.wordCount.toLocaleString('en-IN')} शब्द · लगभग ${section.readingMinutes} मिनट पठन`
  )}</div>
  ${headingMarkup}
  ${bodyMarkup}
</section>`;
    })
    .join('\n\n');

  const displayFont =
    lang === 'en'
      ? '"Cormorant Garamond", Georgia, serif'
      : '"Tiro Devanagari Hindi", "Noto Serif Devanagari", Georgia, serif';
  const bodyFont =
    lang === 'en'
      ? '"Lora", Georgia, serif'
      : '"Noto Serif Devanagari", "Tiro Devanagari Hindi", Georgia, serif';
  const fontsLink =
    lang === 'en'
      ? 'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,600;0,700;1,400&family=Lora:ital,wght@0,400;0,500;0,600;1,400&family=Plus+Jakarta+Sans:wght@400;500;600&display=swap'
      : 'https://fonts.googleapis.com/css2?family=Noto+Serif+Devanagari:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600&family=Tiro+Devanagari+Hindi:ital@0;1&display=swap';

  const coverHtml = embeddedImages['__cover__']
    ? `<div class="hero-cover"><img src="${embeddedImages['__cover__']}" alt="${escapeHtml(meta.title)} — ${escapeHtml(meta.author)}" /></div>`
    : '';

  const startBtnText = lang === 'en' ? 'Begin Reading' : 'प्रस्तावना से पढ़ें';
  const editionBadge =
    lang === 'en'
      ? `Illustrated Web eBook · ${activeVisualsCount} Figures · ${totalWords.toLocaleString('en-US')} Words`
      : `सचित्र वेब ई-बुक · ${activeVisualsCount} चित्र · ${totalWords.toLocaleString('en-IN')} शब्द`;

  return `<!DOCTYPE html>
<html lang="${lang}">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta name="author" content="${escapeHtml(meta.author)}">
<meta name="description" content="${escapeHtml(meta.subtitle)}">
<title>${escapeHtml(meta.title)} — ${escapeHtml(meta.author)}</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="${fontsLink}" rel="stylesheet">
<style>
  :root {
    --bg: #F7F3EA;
    --surface: #FBF9F4;
    --border: #DDD4C3;
    --pine: #123722;
    --gold: #9A6F26;
    --ink: #1C201D;
    --muted: #5C5B54;
    --prose-size: 17.5px;
  }
  * { box-sizing: border-box; }
  html { scroll-behavior: smooth; }
  body {
    margin: 0;
    background: var(--bg);
    color: var(--ink);
    font-family: "Plus Jakarta Sans", system-ui, sans-serif;
    -webkit-font-smoothing: antialiased;
  }
  .progress-bar {
    position: fixed;
    top: 0;
    left: 0;
    height: 3px;
    width: 0%;
    background: var(--pine);
    z-index: 60;
    transition: width 0.12s ease-out;
  }
  .topbar {
    position: sticky;
    top: 0;
    z-index: 50;
    background: rgba(247, 243, 234, 0.96);
    backdrop-filter: blur(6px);
    border-bottom: 1px solid var(--border);
  }
  .topbar-inner {
    max-width: 1280px;
    margin: 0 auto;
    padding: 0.75rem 1.25rem;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
  }
  .brand {
    font-family: ${displayFont};
    font-size: 1.25rem;
    font-weight: 700;
    color: var(--pine);
    text-decoration: none;
  }
  .controls {
    display: flex;
    align-items: center;
    gap: 0.5rem;
  }
  .ctrl-btn {
    border: 1px solid var(--border);
    background: var(--surface);
    color: var(--pine);
    padding: 0.35rem 0.65rem;
    border-radius: 4px;
    font-size: 0.8rem;
    font-weight: 600;
    cursor: pointer;
  }
  .ctrl-btn:hover { background: #EFE9DC; }
  .mobile-nav {
    display: block;
    max-width: 1280px;
    margin: 0 auto;
    padding: 0.65rem 1.25rem;
    border-bottom: 1px solid var(--border);
    background: var(--surface);
  }
  .mobile-nav select {
    width: 100%;
    padding: 0.5rem 0.75rem;
    font-size: 0.9rem;
    border: 1px solid var(--border);
    border-radius: 4px;
    background: var(--bg);
    color: var(--ink);
  }
  .layout {
    max-width: 1280px;
    margin: 0 auto;
    padding: 2rem 1.25rem 4rem;
    display: grid;
    grid-template-columns: 1fr;
    gap: 2.5rem;
    align-items: start;
  }
  .sidebar {
    display: none;
    position: sticky;
    top: 4.75rem;
    max-height: calc(100vh - 6rem);
    overflow-y: auto;
    padding-right: 1rem;
    border-right: 1px solid var(--border);
  }
  .sidebar-title {
    font-family: ${displayFont};
    font-size: 1.05rem;
    font-weight: 700;
    color: var(--pine);
    margin: 0 0 0.25rem;
  }
  .sidebar-author {
    font-size: 0.78rem;
    color: var(--muted);
    margin: 0 0 1rem;
    padding-bottom: 0.85rem;
    border-bottom: 1px solid var(--border);
  }
  .sidebar ul {
    list-style: none;
    margin: 0;
    padding: 0;
  }
  .toc-link {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 0.5rem;
    padding: 0.45rem 0.6rem;
    border-radius: 4px;
    text-decoration: none;
    color: #353935;
    font-size: 0.84rem;
    line-height: 1.35;
  }
  .toc-link:hover { background: #EFE9DC; color: var(--pine); }
  .toc-num { font-size: 0.72rem; opacity: 0.6; margin-right: 0.35rem; font-variant-numeric: tabular-nums; }
  .toc-text { flex: 1; }
  .toc-fig { font-size: 0.7rem; color: var(--gold); white-space: nowrap; }
  .content { min-width: 0; }
  .hero {
    background: var(--surface);
    border: 1px solid var(--border);
    padding: 2rem;
    margin-bottom: 2.5rem;
    display: grid;
    grid-template-columns: 1fr;
    gap: 2rem;
    align-items: center;
  }
  .hero-cover { max-width: 260px; margin: 0 auto; border: 1px solid #D4CBB7; box-shadow: 0 10px 26px rgba(18, 55, 34, 0.12); }
  .hero-cover img { width: 100%; height: auto; display: block; }
  .hero-eyebrow { font-size: 0.78rem; color: var(--gold); letter-spacing: 0.02em; margin: 0 0 0.75rem; }
  .hero h1 {
    font-family: ${displayFont};
    font-size: clamp(2rem, 4vw, 2.85rem);
    line-height: 1.15;
    color: var(--pine);
    margin: 0 0 0.75rem;
  }
  .hero-subtitle {
    font-family: ${bodyFont};
    font-size: 1.05rem;
    color: #454944;
    line-height: 1.7;
    margin: 0 0 1.25rem;
  }
  .hero-author { font-size: 0.9rem; color: var(--muted); margin: 0 0 1.5rem; }
  .hero-cta {
    display: inline-block;
    background: var(--pine);
    color: var(--bg);
    text-decoration: none;
    padding: 0.65rem 1.25rem;
    border-radius: 5px;
    font-size: 0.9rem;
    font-weight: 600;
  }
  .hero-cta:hover { background: #0B2616; }
  .ebook-section {
    background: var(--surface);
    border: 1px solid var(--border);
    padding: 2.25rem 1.5rem;
    margin-bottom: 2rem;
    scroll-margin-top: 5rem;
  }
  .ebook-section > * { max-width: 680px; margin-left: auto; margin-right: auto; }
  .section-meta { font-size: 0.76rem; color: var(--gold); margin-bottom: 0.6rem; }
  .ebook-section h2 {
    font-family: ${displayFont};
    font-size: clamp(1.55rem, 3vw, 2.15rem);
    color: var(--pine);
    line-height: 1.28;
    margin: 0 0 1.4rem;
    padding-bottom: 1rem;
    border-bottom: 1px solid var(--border);
  }
  .ebook-section p {
    font-family: ${bodyFont};
    font-size: var(--prose-size);
    line-height: 1.92;
    color: #1E221F;
    margin: 0 0 1.1rem;
    text-align: justify;
    text-indent: 1.5em;
  }
  .ebook-section p.no-indent { text-indent: 0; text-align: left; }
  .ebook-section p.center { text-indent: 0; text-align: center; }
  .ebook-section p.quote {
    font-family: ${displayFont};
    font-style: italic;
    font-size: 1.18rem;
    line-height: 1.7;
    text-align: center;
    text-indent: 0;
    color: #1F2D24;
    padding: 1.1rem 0.75rem;
    margin: 1.5rem auto 1.8rem;
    border-top: 1px solid #D8CEBC;
    border-bottom: 1px solid #D8CEBC;
  }
  .ebook-section ul {
    font-family: ${bodyFont};
    font-size: 1rem;
    line-height: 1.8;
    padding-left: 1.25rem;
    margin: 1.2rem auto;
  }
  .ebook-section li { margin-bottom: 0.6rem; }
  .ebook-section a { color: var(--pine); text-decoration: none; }
  .ebook-section a:hover { text-decoration: underline; }
  figure.book-figure { margin: 1.8rem auto 2.1rem; text-align: center; }
  img.book-img { width: 100%; height: auto; display: block; border: 1px solid var(--border); background: #EFE9DC; }
  figcaption.fig-caption {
    font-family: ${bodyFont};
    font-style: italic;
    font-size: 0.86rem;
    color: var(--muted);
    margin-top: 0.65rem;
    line-height: 1.55;
  }
  .footer {
    text-align: center;
    padding: 2rem 1rem;
    font-size: 0.82rem;
    color: var(--muted);
    border-top: 1px solid var(--border);
  }
  @media (min-width: 768px) {
    .hero { grid-template-columns: 240px 1fr; padding: 2.75rem; }
    .ebook-section { padding: 3rem 3.25rem; }
  }
  @media (min-width: 1024px) {
    .mobile-nav { display: none; }
    .layout { grid-template-columns: 265px minmax(0, 1fr); }
    .sidebar { display: block; }
  }
</style>
</head>
<body>
<div class="progress-bar" id="progressBar"></div>
<header class="topbar">
  <div class="topbar-inner">
    <a href="#title-page" class="brand">${escapeHtml(meta.title)}</a>
    <div class="controls">
      <button type="button" class="ctrl-btn" onclick="changeFont(-1)" aria-label="Decrease font size">A−</button>
      <button type="button" class="ctrl-btn" onclick="changeFont(1)" aria-label="Increase font size">A+</button>
    </div>
  </div>
</header>
<div class="mobile-nav">
  <select aria-label="Jump to chapter" onchange="if(this.value) location.hash = this.value">
    ${mobileSelectOptions}
  </select>
</div>
<div class="layout">
  <aside class="sidebar">
    <p class="sidebar-title">${escapeHtml(meta.title)}</p>
    <p class="sidebar-author">${escapeHtml(meta.author)}</p>
    <ul>
      ${sidebarItems}
    </ul>
  </aside>
  <main class="content">
    <article id="title-page" class="hero">
      ${coverHtml}
      <div>
        <p class="hero-eyebrow">${escapeHtml(editionBadge)}</p>
        <h1>${escapeHtml(meta.title)}</h1>
        <p class="hero-subtitle">${escapeHtml(meta.subtitle)}</p>
        <p class="hero-author">${lang === 'en' ? 'Author' : 'लेखक'}: <strong>${escapeHtml(meta.author)}</strong></p>
        <a href="#prologue" class="hero-cta">${escapeHtml(startBtnText)}</a>
      </div>
    </article>
    ${sectionArticles}
  </main>
</div>
<footer class="footer">
  © 2026 ${escapeHtml(meta.author)} · ${escapeHtml(meta.title)}
</footer>
<script>
  let currentSize = 17.5;
  function changeFont(delta) {
    currentSize = Math.min(23, Math.max(14, currentSize + delta));
    document.documentElement.style.setProperty('--prose-size', currentSize + 'px');
  }
  window.addEventListener('scroll', function() {
    var docHeight = document.documentElement.scrollHeight - window.innerHeight;
    var pct = docHeight > 0 ? Math.min(100, Math.round((window.scrollY / docHeight) * 100)) : 0;
    var bar = document.getElementById('progressBar');
    if (bar) bar.style.width = pct + '%';
  }, { passive: true });
</script>
</body>
</html>
`;
}

/**
 * Browser-only rasterizer: converts image URLs or archival SVG plates into
 * crisp embedded JPEG/PNG data URIs so standalone Web eBooks & Amazon KDP render
 * every photo & scientific plate offline without broken external links.
 */
async function rasterizeImageUrlToDataUri(
  url: string,
  grayscale: boolean,
  maxWidth = 1400
): Promise<string> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      const scale = img.naturalWidth > maxWidth ? maxWidth / img.naturalWidth : 1;
      const w = Math.max(1, Math.round(img.naturalWidth * scale));
      const h = Math.max(1, Math.round(img.naturalHeight * scale));
      const canvas = document.createElement('canvas');
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        reject(new Error('Canvas context unavailable'));
        return;
      }
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, w, h);
      if (grayscale) {
        ctx.filter = 'grayscale(100%) contrast(1.06)';
      }
      ctx.drawImage(img, 0, 0, w, h);
      resolve(canvas.toDataURL('image/jpeg', 0.88));
    };
    img.onerror = () => reject(new Error(`Failed to load image: ${url}`));
    img.src = url;
  });
}

async function rasterizeSvgPlateToPngDataUri(
  plateId: ArchivalPlateId,
  grayscale: boolean,
  lang: BookLanguage = 'hi'
): Promise<string> {
  const svgMarkup = getArchivalPlateSvg(plateId, lang);
  const svgDataUri = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svgMarkup)}`;
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      const w = 1440;
      const h = 810;
      const canvas = document.createElement('canvas');
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        reject(new Error('Canvas context unavailable'));
        return;
      }
      ctx.fillStyle = '#F6F1E6';
      ctx.fillRect(0, 0, w, h);
      if (grayscale) {
        ctx.filter = 'grayscale(100%) contrast(1.08)';
      }
      ctx.drawImage(img, 0, 0, w, h);
      resolve(canvas.toDataURL('image/png'));
    };
    img.onerror = () => reject(new Error(`Failed to render plate: ${plateId}`));
    img.src = svgDataUri;
  });
}

export async function prepareEmbeddedImages(
  sections: BookSection[],
  visuals: Record<string, ChapterVisual>,
  coverUrl: string,
  options: KdpExportOptions,
  onProgress?: (completed: number, total: number) => void,
  lang: BookLanguage = 'hi',
  forceIncludeCover = false
): Promise<Record<string, string>> {
  const result: Record<string, string> = {};
  const activeVisuals = sections
    .map((s) => visuals[s.id])
    .filter((v): v is ChapterVisual => Boolean(v && v.enabled));

  const shouldEmbedCover = forceIncludeCover || options.includeCoverInside;
  const totalSteps = activeVisuals.length + (shouldEmbedCover ? 1 : 0);
  let completed = 0;

  if (shouldEmbedCover) {
    result['__cover__'] = await rasterizeImageUrlToDataUri(
      coverUrl,
      options.grayscaleForPaperwhite,
      1600
    );
    completed += 1;
    onProgress?.(completed, totalSteps);
  }

  for (const visual of activeVisuals) {
    if (visual.customImageUrl) {
      result[visual.sectionId] = await rasterizeImageUrlToDataUri(
        visual.customImageUrl,
        options.grayscaleForPaperwhite
      );
    } else if (visual.kind === 'photo' && visual.imageUrl) {
      result[visual.sectionId] = await rasterizeImageUrlToDataUri(
        visual.imageUrl,
        options.grayscaleForPaperwhite
      );
    } else if (visual.kind === 'plate' && visual.plateId) {
      result[visual.sectionId] = await rasterizeSvgPlateToPngDataUri(
        visual.plateId,
        options.grayscaleForPaperwhite,
        lang
      );
    }
    completed += 1;
    onProgress?.(completed, totalSteps);
  }

  return result;
}

export function triggerFileDownload(content: string, filename: string, mimeType: string) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 4000);
}
