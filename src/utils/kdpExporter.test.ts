import test from 'node:test';
import assert from 'node:assert/strict';
import { RAW_MANUSCRIPT_HTML } from '../data/rawManuscript';
import { RAW_MANUSCRIPT_EN_HTML } from '../data/rawManuscriptEn';
import { DEFAULT_CHAPTER_VISUALS_EN, DEFAULT_CHAPTER_VISUALS_HI } from '../data/illustrations';
import { parseManuscriptHtml } from './bookParser';
import { buildKdpHtmlString, buildWebEbookHtmlString } from './kdpExporter';

test('buildKdpHtmlString embeds all 11 Hindi chapter figures, linked TOC anchors, and preserves verbatim text', () => {
  const sections = parseManuscriptHtml(RAW_MANUSCRIPT_HTML, 'hi');
  const mockEmbedded: Record<string, string> = {
    __cover__: 'data:image/jpeg;base64,COVERDATA',
  };
  Object.keys(DEFAULT_CHAPTER_VISUALS_HI).forEach((id) => {
    mockEmbedded[id] = `data:image/jpeg;base64,IMG_${id}`;
  });

  const html = buildKdpHtmlString(
    sections,
    DEFAULT_CHAPTER_VISUALS_HI,
    mockEmbedded,
    {
      includeCoverInside: true,
      includeCaptions: true,
      grayscaleForPaperwhite: false,
      includeLinkedToc: true,
      fontSizePt: 11.5,
    },
    'hi'
  );

  assert.ok(html.includes('<html lang="hi">'));
  assert.ok(html.includes('data:image/jpeg;base64,COVERDATA'));
  for (const id of Object.keys(DEFAULT_CHAPTER_VISUALS_HI)) {
    assert.ok(html.includes(`data:image/jpeg;base64,IMG_${id}`), `Missing embedded image for ${id}`);
  }
  assert.ok(html.includes('href="#prologue"'));
  assert.ok(html.includes('href="#chapter-1"'));
  assert.ok(html.includes('href="#chapter-10"'));
  assert.ok(html.includes('<em>E</em> = <em>mc</em><sup>2</sup>'));
  assert.ok(html.includes('deepaakai.github.io/portfolio'));
});

test('buildKdpHtmlString supports English edition with English TOC anchors and lang="en"', () => {
  const sections = parseManuscriptHtml(RAW_MANUSCRIPT_EN_HTML, 'en');
  const mockEmbedded: Record<string, string> = {};
  Object.keys(DEFAULT_CHAPTER_VISUALS_EN).forEach((id) => {
    mockEmbedded[id] = `data:image/jpeg;base64,EN_${id}`;
  });

  const html = buildKdpHtmlString(
    sections,
    DEFAULT_CHAPTER_VISUALS_EN,
    mockEmbedded,
    {
      includeCoverInside: false,
      includeCaptions: true,
      grayscaleForPaperwhite: false,
      includeLinkedToc: true,
      fontSizePt: 11.5,
    },
    'en'
  );

  assert.ok(html.includes('<html lang="en">'));
  assert.ok(html.includes("Nature&#39;s Balance and Shiva"));
  assert.ok(html.includes('href="#prologue"'));
  assert.ok(html.includes('href="#chapter-1"'));
  assert.ok(html.includes('href="#chapter-10"'));
  assert.ok(html.includes('data:image/jpeg;base64,EN_chapter-2'));
});

test('buildWebEbookHtmlString builds a complete standalone illustrated Web Page eBook', () => {
  const sections = parseManuscriptHtml(RAW_MANUSCRIPT_EN_HTML, 'en');
  const mockEmbedded: Record<string, string> = {
    __cover__: 'data:image/jpeg;base64,EN_COVER_BASE64',
  };
  Object.keys(DEFAULT_CHAPTER_VISUALS_EN).forEach((id) => {
    mockEmbedded[id] = `data:image/jpeg;base64,WEB_${id}`;
  });

  const webHtml = buildWebEbookHtmlString(
    sections,
    DEFAULT_CHAPTER_VISUALS_EN,
    mockEmbedded,
    {
      includeCoverInside: false,
      includeCaptions: true,
      grayscaleForPaperwhite: false,
      includeLinkedToc: true,
      fontSizePt: 11.5,
    },
    'en'
  );

  assert.ok(webHtml.includes('data:image/jpeg;base64,EN_COVER_BASE64'));
  assert.ok(webHtml.includes('id="progressBar"'));
  assert.ok(webHtml.includes('class="sidebar"'));
  assert.ok(webHtml.includes('Begin Reading'));
  for (const id of Object.keys(DEFAULT_CHAPTER_VISUALS_EN)) {
    assert.ok(webHtml.includes(`data:image/jpeg;base64,WEB_${id}`), `Missing web eBook image for ${id}`);
  }
  assert.ok(webHtml.includes('deepaakai.github.io/portfolio'));
});

test('buildKdpHtmlString respects cover exclusion and disabled visuals', () => {
  const sections = parseManuscriptHtml(RAW_MANUSCRIPT_HTML, 'hi');
  const customVisuals = {
    ...DEFAULT_CHAPTER_VISUALS_HI,
    prologue: { ...DEFAULT_CHAPTER_VISUALS_HI.prologue, enabled: false },
  };
  const mockEmbedded: Record<string, string> = {
    __cover__: 'data:image/jpeg;base64,COVERDATA',
    prologue: 'data:image/jpeg;base64,PROLOGUE_DISABLED',
    'chapter-1': 'data:image/jpeg;base64,CH1_ACTIVE',
  };

  const html = buildKdpHtmlString(
    sections,
    customVisuals,
    mockEmbedded,
    {
      includeCoverInside: false,
      includeCaptions: false,
      grayscaleForPaperwhite: false,
      includeLinkedToc: true,
      fontSizePt: 12,
    },
    'hi'
  );

  assert.equal(html.includes('COVERDATA'), false);
  assert.equal(html.includes('PROLOGUE_DISABLED'), false);
  assert.equal(html.includes('CH1_ACTIVE'), true);
  assert.equal(html.includes('<figcaption'), false);
});
