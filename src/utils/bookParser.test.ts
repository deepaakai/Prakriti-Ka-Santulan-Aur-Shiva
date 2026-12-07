import test from 'node:test';
import assert from 'node:assert/strict';
import { RAW_MANUSCRIPT_HTML } from '../data/rawManuscript';
import { RAW_MANUSCRIPT_EN_HTML } from '../data/rawManuscriptEn';
import {
  decodeHtmlEntities,
  getBookStats,
  parseInlineRuns,
  parseManuscriptHtml,
  runsToPlainText,
} from './bookParser';

test('decodeHtmlEntities decodes quotes, apostrophes, minus, and degree symbols accurately', () => {
  assert.equal(decodeHtmlEntities('&quot;प्रकृति&#x27;सुपर&quot;'), '"प्रकृति\'सुपर"');
  assert.equal(decodeHtmlEntities('23.17&deg; N and &minus;10&deg;C'), '23.17° N and −10°C');
});

test('parseInlineRuns preserves em and sup tags safely without raw HTML', () => {
  const runs = parseInlineRuns('सूत्र <em>E</em> = <em>mc</em><sup>2</sup> है।');
  assert.deepEqual(runs, [
    { type: 'text', value: 'सूत्र ' },
    { type: 'em', value: 'E' },
    { type: 'text', value: ' = ' },
    { type: 'em', value: 'mc' },
    { type: 'sup', value: '2' },
    { type: 'text', value: ' है।' },
  ]);
  assert.equal(runsToPlainText(runs), 'सूत्र E = mc2 है।');
});

test('parseManuscriptHtml parses all 17 sections of Hindi and English manuscripts with identical canonical IDs', () => {
  const sectionsHi = parseManuscriptHtml(RAW_MANUSCRIPT_HTML, 'hi');
  const sectionsEn = parseManuscriptHtml(RAW_MANUSCRIPT_EN_HTML, 'en');

  assert.equal(sectionsHi.length, 17);
  assert.equal(sectionsEn.length, 17);

  // Every canonical section ID must match 1-to-1 so switching editions keeps the reader on the same chapter
  assert.deepEqual(
    sectionsHi.map((s) => s.id),
    sectionsEn.map((s) => s.id)
  );

  assert.equal(sectionsHi[0].heading, 'प्रकृति का संतुलन और शिव');
  assert.equal(sectionsEn[0].heading, "Nature's Balance and Shiva");

  for (let ch = 1; ch <= 10; ch += 1) {
    const hiSec = sectionsHi[4 + ch];
    const enSec = sectionsEn[4 + ch];
    assert.equal(hiSec.id, `chapter-${ch}`);
    assert.equal(enSec.id, `chapter-${ch}`);
    assert.equal(hiSec.chapterNumber, ch);
    assert.equal(enSec.chapterNumber, ch);
    assert.ok(hiSec.blocks.length >= 8, `Hindi Chapter ${ch} should contain all paragraphs`);
    assert.ok(enSec.blocks.length >= 8, `English Chapter ${ch} should contain all paragraphs`);
  }

  // Verify decoded degree entities inside English Ch. 8 and Ch. 10
  const ch8Text = sectionsEn
    .find((s) => s.id === 'chapter-8')!
    .blocks.map((b) => (b.type === 'paragraph' ? runsToPlainText(b.runs) : ''))
    .join(' ');
  assert.ok(ch8Text.includes('23.17°'), 'Chapter 8 should decode &deg; into °');

  const statsHi = getBookStats(sectionsHi);
  const statsEn = getBookStats(sectionsEn);
  assert.equal(statsHi.chapterCount, 11);
  assert.equal(statsEn.chapterCount, 11);
  assert.ok(statsHi.totalWords > 12000);
  assert.ok(statsEn.totalWords > 15000);
});
