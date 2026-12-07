import type { BookLanguage, KindleTheme } from '../types/book';

export interface UiStrings {
  editionLabel: string;
  editionShort: string;
  companionSwitchPrompt: string;
  companionSwitchAction: string;
  nav: {
    reader: string;
    kindle: string;
    gallery: string;
    guide: string;
    exportCta: string;
    mainNavAria: string;
    mobileNavAria: string;
    openMenuAria: string;
    closeMenuAria: string;
  };
  reader: {
    editionTag: string;
    authorPrefix: string;
    chapterListTitle: string;
    tocAria: string;
    figShort: string;
    figLabel: string;
    readAction: string;
    coverFooterNote: string;
    editionMetaLine: (chapters: number, visuals: number) => string;
    authorLabel: string;
    verbatimLabel: string;
    wordsUnit: string;
    kdpEstimateLabel: string;
    pagesUnit: string;
    startReadingCta: string;
    openKindleCta: string;
    downloadWebEbookCta: string;
    illustratedChaptersHeading: string;
    illustratedChaptersHint: string;
    minRead: (m: number) => string;
    sectionCounter: (current: number, total: number) => string;
    approxMinRead: (m: number) => string;
    exportFinalCta: string;
    marginRailAria: string;
    editorialNoteTitle: string;
    figureControlTitle: (num: number) => string;
    showFigureLabel: string;
    visibleLabel: string;
    hiddenLabel: string;
    placementLabel: string;
    placementAfterQuote: string;
    placementOpener: string;
    placementMid: string;
    uploadOwnPhoto: string;
    summaryTitle: string;
    summaryBody: (sections: number, activeVisuals: number) => string;
    readingSizeLabel: string;
    decreaseFontAria: string;
    increaseFontAria: string;
    changePhotoBtn: string;
    resetPhotoBtn: string;
    resetPhotoAria: string;
    selectPhotoAria: (num: number) => string;
    bothEditionsHeading: string;
  };
  kindle: {
    title: string;
    subtitle: string;
    selectChapterLabel: string;
    renderingNoteTitle: string;
    renderingNoteBody: string;
    exportBtn: string;
    sectionStatus: (curr: number, total: number) => string;
    prevBtn: string;
    nextBtn: string;
    percentRead: (pct: number) => string;
    themes: Record<KindleTheme, string>;
  };
  gallery: {
    eyebrow: string;
    title: string;
    subtitlePrefix: string;
    subtitleSuffix: string;
    exportBtn: string;
    coverEyebrow: string;
    coverDescription: string;
    downloadCoverBtn: string;
    chooseAnotherCoverBtn: string;
    resetCoverBtn: string;
    customPhotoTag: string;
    editorialPhotoTag: string;
    scientificPlateTag: string;
    visibleTag: string;
    hiddenTag: string;
    captionLabel: string;
    placementLabel: string;
    choosePhotoBtn: string;
    resetShort: string;
  };
  guide: {
    eyebrow: string;
    title: string;
    subtitle: (title: string, author: string) => string;
    readinessHeading: string;
    checkSections: (totalSections: number, formattedWords: string) => string;
    checkVisuals: (activeVisualCount: number) => string;
    checkToc: string;
    checkCoverAndPages: (pages: number) => string;
    steps: { num: string; title: string; body: string }[];
    tip: string;
    openStudioBtn: string;
  };
  exportModal: {
    eyebrow: string;
    title: string;
    closeAria: string;
    editionSelectorLabel: string;
    summaryTitle: string;
    summaryVerbatim: (sections: number) => string;
    summaryVisuals: (count: number) => string;
    summaryCover: string;
    optionsLegend: string;
    optLinkedTocTitle: string;
    optLinkedTocDesc: string;
    optCaptionsTitle: string;
    optCaptionsDesc: string;
    optCoverInsideTitle: string;
    optCoverInsideDesc: string;
    optGrayscaleTitle: string;
    optGrayscaleDesc: string;
    webEbookBtn: string;
    webEbookDesc: string;
    kdpHtmlBtn: string;
    wordDocBtn: string;
    paperbackPdfBtn: string;
    coverDownloadBtn: string;
    statusPreparing: string;
    statusProgress: (done: number, total: number) => string;
    statusWebEbookDone: (count: number) => string;
    statusKdpHtmlDone: (count: number) => string;
    statusDocDone: (count: number) => string;
    errorPrefix: string;
    errorGeneric: string;
  };
  footer: {
    editionSuffix: string;
    galleryLink: string;
    guideLink: string;
    exportLink: string;
  };
}

export const UI_STRINGS: Record<BookLanguage, UiStrings> = {
  hi: {
    editionLabel: 'हिन्दी संस्करण',
    editionShort: 'हिन्दी',
    companionSwitchPrompt: 'English Edition भी उपलब्ध है',
    companionSwitchAction: 'English में पढ़ें',
    nav: {
      reader: 'वेब ई-बुक',
      kindle: 'Kindle प्रीव्यू',
      gallery: 'फ़ोटो व कवर',
      guide: 'KDP गाइड',
      exportCta: 'ई-बुक एक्सपोर्ट',
      mainNavAria: 'मुख्य नेविगेशन',
      mobileNavAria: 'मोबाइल नेविगेशन',
      openMenuAria: 'नेविगेशन मेनू खोलें',
      closeMenuAria: 'मेनू बंद करें',
    },
    reader: {
      editionTag: 'द्विभाषी वेब ई-बुक एवं KDP · 2026',
      authorPrefix: 'लेखक:',
      chapterListTitle: 'अध्याय सूची',
      tocAria: 'पुस्तक विषय-सूची',
      figShort: 'चि.',
      figLabel: 'चित्र',
      readAction: 'पढ़ें',
      coverFooterNote: 'हिन्दी मूल आवरण · Web eBook व KDP तैयार',
      editionMetaLine: (c, v) => `हिन्दी सचित्र संस्करण · ${c} अध्याय · ${v} चित्र एवं रेखाचित्र`,
      authorLabel: 'लेखक',
      verbatimLabel: 'मूल पाठ (100%)',
      wordsUnit: 'शब्द',
      kdpEstimateLabel: 'अनुमानित KDP',
      pagesUnit: 'पृष्ठ',
      startReadingCta: 'प्रस्तावना से पढ़ें',
      openKindleCta: 'Kindle प्रीव्यू',
      downloadWebEbookCta: 'वेब ई-बुक डाउनलोड',
      illustratedChaptersHeading: 'सचित्र अध्यायों की झलक',
      illustratedChaptersHint: 'किसी भी अध्याय पर क्लिक कर पढ़ें',
      minRead: (m) => `${m} मिनट पठन`,
      sectionCounter: (c, t) => `अनुभाग ${c} / ${t}`,
      approxMinRead: (m) => `लगभग ${m} मिनट पठन`,
      exportFinalCta: 'वेब ई-बुक / KDP एक्सपोर्ट',
      marginRailAria: 'संपादकीय टिप्पणी और चित्र नियंत्रण',
      editorialNoteTitle: 'संपादकीय टिप्पणी',
      figureControlTitle: (n) => `अध्याय चित्र नियंत्रण (चित्र ${n})`,
      showFigureLabel: 'पुस्तक में चित्र दिखाएँ',
      visibleLabel: 'सक्रिय',
      hiddenLabel: 'छिपा',
      placementLabel: 'अध्याय में चित्र का स्थान',
      placementAfterQuote: 'उद्धरण के ठीक नीचे',
      placementOpener: 'अध्याय के आरंभ में',
      placementMid: 'अध्याय के मध्य में',
      uploadOwnPhoto: 'अपनी फ़ोटो अपलोड करें',
      summaryTitle: 'सचित्र वेब ई-बुक सारांश',
      summaryBody: (s, v) =>
        `आपकी मूल हिन्दी पांडुलिपि के सभी ${s} अनुभाग बिना किसी पाठ परिवर्तन के सुरक्षित हैं। सभी ${v} अध्याय-चित्र और आवरण ऑफ़लाइन वेब ई-बुक व KDP फ़ाइल में सीधे एम्बेड होते हैं।`,
      readingSizeLabel: 'पठन फ़ॉन्ट आकार',
      decreaseFontAria: 'अक्षर छोटे करें',
      increaseFontAria: 'अक्षर बड़े करें',
      changePhotoBtn: 'फ़ोटो बदलें',
      resetPhotoBtn: 'मूल',
      resetPhotoAria: 'मूल चित्र वापस लाएँ',
      selectPhotoAria: (n) => `अध्याय चित्र ${n} के लिए नई फ़ोटो चुनें`,
      bothEditionsHeading: 'साथी संस्करण (English Edition)',
    },
    kindle: {
      title: 'Amazon Kindle ई-बुक प्रीव्यू',
      subtitle: 'KDP पर अपलोड करने से पहले जाँचें कि देवनागरी पाठ और चित्र Kindle स्क्रीन पर कैसे दिखेंगे।',
      selectChapterLabel: 'प्रीव्यू के लिए अध्याय चुनें',
      renderingNoteTitle: 'Kindle रेंडरिंग नोट',
      renderingNoteBody:
        'Paperwhite मोड में सभी फ़ोटो और वैज्ञानिक रेखाचित्र वास्तविक ई-इंक ग्रेस्केल कंट्रास्ट में दिखते हैं।',
      exportBtn: 'वेब ई-बुक / KDP एक्सपोर्ट',
      sectionStatus: (c, t) => `अनुभाग ${c} / ${t}`,
      prevBtn: 'पिछला',
      nextBtn: 'अगला',
      percentRead: (p) => `${p}% पढ़ा गया`,
      themes: {
        paperwhite: 'Paperwhite (E-Ink)',
        sepia: 'वॉर्म सेपिया',
        colorsoft: 'Kindle Colorsoft',
        night: 'नाइट मोड',
      },
    },
    gallery: {
      eyebrow: 'बिना किसी API की के · 100% ऑफ़लाइन चित्र संपादन',
      title: 'पुस्तक आवरण एवं अध्याय चित्र प्रबंधन',
      subtitlePrefix: 'सक्रिय चित्र:',
      subtitleSuffix: 'आप किसी भी अध्याय में अपनी फ़ोटो अपलोड या कैप्शन बदल सकते हैं।',
      exportBtn: 'सभी चित्रों सहित एक्सपोर्ट',
      coverEyebrow: 'पुस्तक आवरण · Web eBook एवं Amazon KDP Cover Uploader हेतु',
      coverDescription:
        'आपका संलग्न कवर इमेज पुस्तक के साथ जुड़ चुका है। स्टैंडअलोन वेब ई-बुक में यह कवर सबसे ऊपर दिखेगा, और Amazon KDP पर इसे अलग से "Kindle eBook Cover" में अपलोड किया जाता है।',
      downloadCoverBtn: 'कवर डाउनलोड करें (.jpg)',
      chooseAnotherCoverBtn: 'दूसरा कवर चुनें',
      resetCoverBtn: 'मूल कवर वापस लाएँ',
      customPhotoTag: 'कस्टम फ़ोटो',
      editorialPhotoTag: 'संपादकीय फ़ोटोग्राफ़',
      scientificPlateTag: 'वैज्ञानिक रेखाचित्र',
      visibleTag: 'दिख रहा है',
      hiddenTag: 'छिपा है',
      captionLabel: 'चित्र कैप्शन (हिन्दी)',
      placementLabel: 'स्थान:',
      choosePhotoBtn: 'अपनी फ़ोटो चुनें',
      resetShort: 'मूल',
    },
    guide: {
      eyebrow: 'वेब ई-बुक एवं Amazon Kindle Direct Publishing मार्गदर्शिका',
      title: 'अपनी सचित्र हिन्दी और अंग्रेज़ी पुस्तक को वेब ई-बुक व Amazon Kindle पर कैसे पब्लिश करें',
      subtitle: (title, author) =>
        `${title} (${author}) के लिए बिना किसी बाहरी टूल या API की के सीधे वेब ई-बुक और Amazon KDP प्रकाशन की पूरी तैयारी।`,
      readinessHeading: 'पांडुलिपि तैयारी स्थिति',
      checkSections: (s, w) => `सभी ${s} अनुभाग (${w} शब्द) मूल रूप में सुरक्षित`,
      checkVisuals: (v) => `${v} सचित्र अध्याय (सभी चित्र उच्च-गुणवत्ता PNG/JPEG में एम्बेड)`,
      checkToc: 'क्लिकेबल विषय-सूची (Interactive Web & Kindle TOC Anchors) तैयार',
      checkCoverAndPages: (p) => `हिन्दी व अंग्रेज़ी दोनों कवर संलग्न · अनुमानित 6″×9″ पेपरबैक: ~${p} पृष्ठ`,
      steps: [
        {
          num: '01',
          title: 'वेब पेज ई-बुक (.html) या KDP पांडुलिपि डाउनलोड करें',
          body: '"ई-बुक एक्सपोर्ट" से एक ही क्लिक में स्टैंडअलोन वेब पेज ई-बुक (.html) डाउनलोड करें जिसे आप सीधे ब्राउज़र में खोल सकते हैं या GitHub Pages पर होस्ट कर सकते हैं। Amazon Kindle के लिए "KDP सचित्र HTML (.html)" चुनें।',
        },
        {
          num: '02',
          title: 'Amazon KDP डैशबोर्ड पर हिन्दी और अंग्रेज़ी दोनों संस्करण बनाएँ',
          body: 'kdp.amazon.com पर "+ Create" → "Kindle eBook" चुनें। हिन्दी संस्करण के लिए Language "Hindi" व Title "प्रकृति का संतुलन और शिव", तथा अंग्रेज़ी संस्करण के लिए Language "English" व Title "Nature\'s Balance and Shiva" भरें।',
        },
        {
          num: '03',
          title: 'Manuscript और Cover अलग-अलग अपलोड करें',
          body: 'Kindle eBook Content टैब में "Upload eBook manuscript" पर KDP .html (या .doc) फ़ाइल अपलोड करें। उसके नीचे "Kindle eBook Cover" में संबंधित भाषा का .jpg कवर अपलोड करें।',
        },
        {
          num: '04',
          title: 'Kindle Previewer में जाँचकर पब्लिश करें',
          body: 'KDP का "Launch Previewer" खोलकर Tablet, Phone और E-Reader पर सभी 11 चित्रों की स्पष्टता जाँचें। पेपरबैक प्रिंट के लिए हमारे "पेपरबैक PDF प्रिंट (6″×9″)" विकल्प का उपयोग करें।',
        },
      ],
      tip: 'सुझाव: आप एक ही स्टूडियो से हिन्दी और English दोनों संस्करणों की अलग-अलग वेब ई-बुक व KDP फ़ाइलें डाउनलोड कर सकते हैं।',
      openStudioBtn: 'ई-बुक एवं KDP एक्सपोर्ट स्टूडियो खोलें',
    },
    exportModal: {
      eyebrow: 'वेब पेज ई-बुक एवं Amazon KDP · 100% ऑफ़लाइन',
      title: 'सचित्र ई-बुक एवं KDP एक्सपोर्ट स्टूडियो',
      closeAria: 'बंद करें',
      editionSelectorLabel: 'एक्सपोर्ट भाषा संस्करण',
      summaryTitle: 'पुस्तक जाँच सारांश',
      summaryVerbatim: (s) => `मूल हिन्दी पाठ 100% सुरक्षित (${s} अनुभाग, बिना किसी बदलाव के)`,
      summaryVisuals: (v) => `${v} अध्याय-चित्र सीधे फ़ाइल के अंदर Base64 JPEG/PNG रूप में एम्बेड होंगे`,
      summaryCover: 'हिन्दी पुस्तक आवरण वेब ई-बुक में एम्बेड और KDP के लिए अलग .jpg रूप में उपलब्ध',
      optionsLegend: 'एक्सपोर्ट विकल्प',
      optLinkedTocTitle: 'क्लिकेबल विषय-सूची (Interactive TOC)',
      optLinkedTocDesc: 'पाठक विषय-सूची से सीधे किसी भी अध्याय पर जा सकेंगे।',
      optCaptionsTitle: 'चित्रों के नीचे हिन्दी कैप्शन शामिल करें',
      optCaptionsDesc: 'प्रत्येक चित्र के नीचे उसका क्रमांक और विवरण दिखाई देगा।',
      optCoverInsideTitle: 'KDP पांडुलिपि के भीतर भी कवर पेज जोड़ें',
      optCoverInsideDesc: 'Amazon KDP eBook के लिए इसे बंद रखना बेहतर है (वेब ई-बुक में कवर हमेशा शामिल रहता है)।',
      optGrayscaleTitle: 'ब्लैक-एंड-व्हाइट पेपरबैक हेतु ग्रेस्केल चित्र',
      optGrayscaleDesc: 'यदि आप B&W पेपरबैक प्रिंट करा रहे हैं तो उच्च-कंट्रास्ट ग्रेस्केल में एम्बेड करें।',
      webEbookBtn: 'स्टैंडअलोन वेब पेज ई-बुक डाउनलोड करें (.html)',
      webEbookDesc: 'कवर, साइडबार और सभी 11 चित्रों सहित तैयार वेब पेज — सीधे ब्राउज़र या GitHub Pages पर चलाएँ',
      kdpHtmlBtn: 'Amazon KDP सचित्र HTML (.html)',
      wordDocBtn: 'Word / Kindle Create (.doc)',
      paperbackPdfBtn: 'पेपरबैक PDF प्रिंट (6″×9″)',
      coverDownloadBtn: 'हिन्दी पुस्तक आवरण डाउनलोड करें (.jpg)',
      statusPreparing: 'चित्रों और कवर को उच्च-गुणवत्ता में एम्बेड किया जा रहा है...',
      statusProgress: (d, t) => `चित्र एम्बेड हो रहे हैं (${d} / ${t})...`,
      statusWebEbookDone: (v) =>
        `स्टैंडअलोन वेब पेज ई-बुक (.html) सफलतापूर्वक डाउनलोड हुई! (कवर + ${v} चित्र ऑफ़लाइन एम्बेडेड)`,
      statusKdpHtmlDone: (v) =>
        `KDP सचित्र HTML सफलतापूर्वक डाउनलोड हुई! (${v} एम्बेडेड चित्र सहित Amazon KDP के लिए तैयार)`,
      statusDocDone: (v) => `Word / Kindle Create फ़ाइल (.doc) डाउनलोड हुई (${v} चित्र सहित)।`,
      errorPrefix: 'एक्सपोर्ट में समस्या आई:',
      errorGeneric: 'एक्सपोर्ट के दौरान अनपेक्षित त्रुटि हुई।',
    },
    footer: {
      editionSuffix: 'द्विभाषी सचित्र वेब ई-बुक एवं KDP संस्करण',
      galleryLink: 'फ़ोटो व कवर',
      guideLink: 'KDP गाइड',
      exportLink: 'ई-बुक एक्सपोर्ट',
    },
  },
  en: {
    editionLabel: 'English Edition',
    editionShort: 'English',
    companionSwitchPrompt: 'हिन्दी संस्करण भी उपलब्ध है',
    companionSwitchAction: 'Read in हिन्दी',
    nav: {
      reader: 'Web eBook',
      kindle: 'Kindle Preview',
      gallery: 'Photos & Covers',
      guide: 'KDP Guide',
      exportCta: 'Export eBook',
      mainNavAria: 'Primary navigation',
      mobileNavAria: 'Mobile navigation',
      openMenuAria: 'Open navigation menu',
      closeMenuAria: 'Close menu',
    },
    reader: {
      editionTag: 'Bilingual Web eBook & KDP · 2026',
      authorPrefix: 'Author:',
      chapterListTitle: 'Chapters',
      tocAria: 'Book table of contents',
      figShort: 'Fig.',
      figLabel: 'Figure',
      readAction: 'Read',
      coverFooterNote: 'Official English Cover · Web eBook & KDP Ready',
      editionMetaLine: (c, v) => `Illustrated English Edition · ${c} Chapters · ${v} Photographs & Plates`,
      authorLabel: 'Author',
      verbatimLabel: 'Verbatim Text (100%)',
      wordsUnit: 'words',
      kdpEstimateLabel: 'Est. KDP Print',
      pagesUnit: 'pages',
      startReadingCta: 'Begin at Preface',
      openKindleCta: 'Kindle Preview',
      downloadWebEbookCta: 'Download Web eBook',
      illustratedChaptersHeading: 'Illustrated Chapters at a Glance',
      illustratedChaptersHint: 'Select any chapter to read',
      minRead: (m) => `${m} min read`,
      sectionCounter: (c, t) => `Section ${c} of ${t}`,
      approxMinRead: (m) => `~${m} min read`,
      exportFinalCta: 'Export Web eBook / KDP',
      marginRailAria: 'Editorial note and figure controls',
      editorialNoteTitle: 'Editorial Margin Note',
      figureControlTitle: (n) => `Chapter Visual Controls (Fig. ${n})`,
      showFigureLabel: 'Show figure in book',
      visibleLabel: 'Active',
      hiddenLabel: 'Hidden',
      placementLabel: 'Figure placement',
      placementAfterQuote: 'Directly below opening quote',
      placementOpener: 'At chapter opening',
      placementMid: 'Mid-chapter',
      uploadOwnPhoto: 'Upload custom photo',
      summaryTitle: 'Illustrated Web eBook Summary',
      summaryBody: (s, v) =>
        `All ${s} sections of your English manuscript are preserved 100% verbatim. All ${v} chapter photographs, scientific plates, and your official cover embed directly offline for Web eBook and Amazon KDP export.`,
      readingSizeLabel: 'Reading text size',
      decreaseFontAria: 'Decrease reading font size',
      increaseFontAria: 'Increase reading font size',
      changePhotoBtn: 'Replace Photo',
      resetPhotoBtn: 'Reset',
      resetPhotoAria: 'Restore original artwork',
      selectPhotoAria: (n) => `Choose a custom image for Figure ${n}`,
      bothEditionsHeading: 'Companion Edition (हिन्दी संस्करण)',
    },
    kindle: {
      title: 'Amazon Kindle eBook Preview',
      subtitle: 'Inspect how your English typography, photographs, and scientific plates appear on Kindle devices before uploading to KDP.',
      selectChapterLabel: 'Select chapter to preview',
      renderingNoteTitle: 'Kindle Rendering Note',
      renderingNoteBody:
        'Paperwhite mode simulates real E-Ink grayscale contrast so you can verify legibility of every photo and archival plate.',
      exportBtn: 'Export Web eBook / KDP',
      sectionStatus: (c, t) => `Section ${c} / ${t}`,
      prevBtn: 'Previous',
      nextBtn: 'Next',
      percentRead: (p) => `${p}% read`,
      themes: {
        paperwhite: 'Paperwhite (E-Ink)',
        sepia: 'Warm Sepia',
        colorsoft: 'Kindle Colorsoft',
        night: 'Night Mode',
      },
    },
    gallery: {
      eyebrow: 'No API Key Required · 100% Offline Visual Studio',
      title: 'Book Covers & Chapter Illustrations',
      subtitlePrefix: 'Active figures:',
      subtitleSuffix: 'Upload custom photographs, adjust placement, or refine captions for any chapter.',
      exportBtn: 'Export Illustrated eBook',
      coverEyebrow: 'Book Cover · Web eBook Hero & Amazon KDP Cover Uploader',
      coverDescription:
        'Your official English cover is linked to this edition. It appears automatically on the standalone Web Page eBook hero and can be downloaded as a high-resolution .jpg for Amazon KDP.',
      downloadCoverBtn: 'Download Cover (.jpg)',
      chooseAnotherCoverBtn: 'Replace Cover',
      resetCoverBtn: 'Restore Original Cover',
      customPhotoTag: 'Custom Photo',
      editorialPhotoTag: 'Editorial Photograph',
      scientificPlateTag: 'Archival Scientific Plate',
      visibleTag: 'Visible',
      hiddenTag: 'Hidden',
      captionLabel: 'Figure Caption (English)',
      placementLabel: 'Placement:',
      choosePhotoBtn: 'Upload Photo',
      resetShort: 'Reset',
    },
    guide: {
      eyebrow: 'Web Page eBook & Amazon Kindle Direct Publishing Guide',
      title: 'How to Publish Your Illustrated Bilingual Book as a Web eBook & on Amazon Kindle',
      subtitle: (title, author) =>
        `Everything you need to host "${title}" by ${author} as a standalone Web Page eBook or publish directly to Amazon KDP — completely offline with zero API keys.`,
      readinessHeading: 'Manuscript Readiness Check',
      checkSections: (s, w) => `All ${s} sections (${w} words) preserved 100% verbatim`,
      checkVisuals: (v) => `${v} illustrated chapters (all artwork embedded as crisp PNG/JPEG)`,
      checkToc: 'Interactive clickable Table of Contents anchors verified',
      checkCoverAndPages: (p) => `Both Hindi & English covers attached · Est. 6″×9″ paperback: ~${p} pages`,
      steps: [
        {
          num: '01',
          title: 'Download Standalone Web Page eBook (.html) or KDP Manuscript',
          body: 'Open "Export eBook" to download a self-contained Web Page eBook (.html) with sidebar navigation, cover art, and all 11 embedded visuals — ready to open offline or host on GitHub Pages. For Amazon Kindle, choose "Amazon KDP Illustrated HTML (.html)".',
        },
        {
          num: '02',
          title: 'Create Both English & Hindi Titles on Amazon KDP',
          body: 'Sign in at kdp.amazon.com and choose "+ Create" → "Kindle eBook". Set Language to "English" with Title "Nature\'s Balance and Shiva" (or switch editions here to export your Hindi edition "प्रकृति का संतुलन और शिव").',
        },
        {
          num: '03',
          title: 'Upload Manuscript & Cover Separately in KDP',
          body: 'Under Kindle eBook Content, upload the exported KDP .html (or .doc) file into "Upload eBook manuscript", and upload the matching .jpg book cover separately into "Kindle eBook Cover" to avoid a duplicate cover.',
        },
        {
          num: '04',
          title: 'Verify in Kindle Previewer & Publish',
          body: 'Open KDP\'s "Launch Previewer" to inspect typography and all 11 embedded figures across Tablet, Phone, and Kindle E-Reader. For print copies, use our "Paperback PDF Print (6″×9″)" option.',
        },
      ],
      tip: 'Tip: Switch between हिन्दी and English anytime inside the Export Studio to download either edition with its matching cover and localized scientific plates.',
      openStudioBtn: 'Open Web eBook & KDP Export Studio',
    },
    exportModal: {
      eyebrow: 'Web Page eBook & Amazon KDP · 100% Offline',
      title: 'Illustrated Web eBook & KDP Export Studio',
      closeAria: 'Close',
      editionSelectorLabel: 'Edition to Export',
      summaryTitle: 'Edition Verification Summary',
      summaryVerbatim: (s) => `English manuscript preserved 100% verbatim (${s} sections, zero edits)`,
      summaryVisuals: (v) => `${v} chapter photographs & English scientific plates embedded inline as Base64`,
      summaryCover: 'Official English cover embedded in Web eBook & downloadable separately as .jpg for KDP',
      optionsLegend: 'Export Options',
      optLinkedTocTitle: 'Interactive Clickable Table of Contents',
      optLinkedTocDesc: 'Readers can jump directly from the TOC to every chapter.',
      optCaptionsTitle: 'Include English captions beneath figures',
      optCaptionsDesc: 'Displays the figure number and editorial caption under each image.',
      optCoverInsideTitle: 'Embed cover page inside KDP manuscript',
      optCoverInsideDesc: 'Keep unchecked for Amazon KDP eBook (standalone Web eBook always includes the cover).',
      optGrayscaleTitle: 'High-contrast grayscale for B&W Paperback',
      optGrayscaleDesc: 'Converts embedded photographs and plates to crisp grayscale for black-and-white print.',
      webEbookBtn: 'Download Standalone Web Page eBook (.html)',
      webEbookDesc: 'Complete archival web eBook with cover, sidebar TOC & all 11 visuals — host on GitHub Pages or share offline',
      kdpHtmlBtn: 'Amazon KDP Illustrated HTML (.html)',
      wordDocBtn: 'Word / Kindle Create (.doc)',
      paperbackPdfBtn: 'Paperback PDF Print (6″×9″)',
      coverDownloadBtn: 'Download English Book Cover (.jpg)',
      statusPreparing: 'Embedding high-resolution artwork and cover...',
      statusProgress: (d, t) => `Embedding illustrations (${d} / ${t})...`,
      statusWebEbookDone: (v) =>
        `Standalone Web Page eBook (.html) downloaded! (Cover + ${v} visuals embedded offline)`,
      statusKdpHtmlDone: (v) =>
        `KDP Illustrated HTML downloaded! (${v} embedded figures, ready for Amazon KDP)`,
      statusDocDone: (v) => `Word / Kindle Create file (.doc) downloaded (${v} figures embedded).`,
      errorPrefix: 'Export failed:',
      errorGeneric: 'An unexpected error occurred during export.',
    },
    footer: {
      editionSuffix: 'Bilingual Illustrated Web eBook & KDP Edition',
      galleryLink: 'Photos & Covers',
      guideLink: 'KDP Guide',
      exportLink: 'Export eBook',
    },
  },
};
