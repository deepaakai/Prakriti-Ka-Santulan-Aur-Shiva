export type BookLanguage = 'hi' | 'en';

export type InlineRun =
  | { type: 'text'; value: string }
  | { type: 'em'; value: string }
  | { type: 'sup'; value: string };

export type BookBlock =
  | { type: 'paragraph'; runs: InlineRun[]; variant: 'body' | 'no-indent' | 'center' | 'quote' }
  | { type: 'list'; items: InlineRun[][] };

export type SectionKind =
  | 'title'
  | 'copyright'
  | 'dedication'
  | 'toc'
  | 'prologue'
  | 'chapter'
  | 'acknowledgements'
  | 'author';

export interface BookSection {
  id: string;
  index: number;
  kind: SectionKind;
  heading: string;
  shortTitle: string;
  chapterNumber?: number;
  blocks: BookBlock[];
  wordCount: number;
  readingMinutes: number;
}

export type ArchivalPlateId =
  | 'quantum-symmetry'
  | 'foodchain-bio'
  | 'waves-resonance'
  | 'jyotirlinga-map'
  | 'shiva-coexistence';

export type FigurePlacement = 'after-quote' | 'chapter-opener' | 'mid-chapter';

export interface ChapterVisual {
  sectionId: string;
  figureNumber: number;
  kind: 'photo' | 'plate';
  imageUrl?: string;
  plateId?: ArchivalPlateId;
  customImageUrl?: string;
  caption: string;
  alt: string;
  marginNote: string;
  placement: FigurePlacement;
  enabled: boolean;
}

export type AppView = 'reader' | 'kindle' | 'gallery' | 'guide';

export type KindleTheme = 'paperwhite' | 'sepia' | 'night' | 'colorsoft';

export interface KdpExportOptions {
  includeCoverInside: boolean;
  includeCaptions: boolean;
  grayscaleForPaperwhite: boolean;
  includeLinkedToc: boolean;
  fontSizePt: number;
}
