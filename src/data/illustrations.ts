// illustrations.ts
import type { BookLanguage, ChapterVisual } from '../types/book';

export interface BookEditionMeta {
  lang: BookLanguage;
  title: string;
  subtitle: string;
  author: string;
  coverUrl: string;
  filenamePrefix: string;
  coverFilename: string;
}

export const BOOK_META: Record<BookLanguage, BookEditionMeta> = {
  hi: {
    lang: 'hi',
    title: 'प्रकृति का संतुलन और शिव',
    subtitle: 'विज्ञान, भूगोल और जीवन के अनदेखे नियमों की खुली किताब',
    author: 'Deepaak Kumar',
    coverUrl: '/Prakriti-Ka-Santulan-Aur-Shiva/assets/aistudio/edited-photo_bf6ffbcd.jpg',
    filenamePrefix: 'Prakriti_Ka_Santulan_Aur_Shiv',
    coverFilename: 'Prakriti_Ka_Santulan_Aur_Shiv_Cover.jpg',
  },
  en: {
    lang: 'en',
    title: "Nature's Balance and Shiva",
    subtitle: 'An Open Book of Science, Geography, and the Unseen Laws of Life',
    author: 'Deepaak Kumar',
    coverUrl: '/Prakriti-Ka-Santulan-Aur-Shiva/assets/aistudio/1000398839-converted_ac910e14.jpg',
    filenamePrefix: 'Natures_Balance_and_Shiva',
    coverFilename: 'Natures_Balance_and_Shiva_Cover.jpg',
  },
};

// Backwards-compatible default Hindi exports
export const BOOK_COVER_URL = BOOK_META.hi.coverUrl;
export const BOOK_TITLE = BOOK_META.hi.title;
export const BOOK_AUTHOR = BOOK_META.hi.author;
export const BOOK_SUBTITLE = BOOK_META.hi.subtitle;

export const DEFAULT_CHAPTER_VISUALS_HI: Record<string, ChapterVisual> = {
  prologue: {
    sectionId: 'prologue',
    figureNumber: 1,
    kind: 'photo',
    imageUrl: '/Prakriti-Ka-Santulan-Aur-Shiva/src/assets/images/farmer_monsoon_sky_1796662403562.jpg',
    caption: 'चित्र 1 · गाँव का किसान और घिरते मानसूनी बादल — बिना किसी ग्रंथ के प्रकृति की खुली किताब।',
    alt: 'खेत की मेड़ पर खड़ा भारतीय किसान आसमान के बदलते बादलों को निहारते हुए',
    marginNote:
      'प्रस्तावना का केंद्रीय भाव: प्रकृति को समझने के लिए किसी भारी ग्रंथ से पहले खुली आँखों और विनम्र अवलोकन की आवश्यकता है।',
    placement: 'after-quote',
    enabled: true,
  },
  'chapter-1': {
    sectionId: 'chapter-1',
    figureNumber: 2,
    kind: 'photo',
    imageUrl: '/Prakriti-Ka-Santulan-Aur-Shiva/src/assets/images/mango_tree_cosmos_1796662403969.jpg',
    caption: 'चित्र 2 · प्राचीन आम का वृक्ष और तारों भरा आकाश — एक नन्ही गुठली के डीएनए से ब्रह्मांड के नियमों तक।',
    alt: 'गोधूलि बेला और तारों भरे आकाश के नीचे खड़ा प्राचीन आम का वृक्ष',
    marginNote:
      'A, T, G, C के चार रासायनिक अक्षरों में छिपी कमांड स्क्रिप्ट और ब्रह्मांड की फाइन-ट्यूनिंग का दार्शनिक संगम।',
    placement: 'after-quote',
    enabled: true,
  },
  'chapter-2': {
    sectionId: 'chapter-2',
    figureNumber: 3,
    kind: 'plate',
    plateId: 'quantum-symmetry',
    caption: 'चित्र 3 · कण–प्रतिकण विलय (e⁻ + e⁺ → γ) और बेरियॉन असममिति — एक अरबवें हिस्से की दरार से सृष्टि का जन्म।',
    alt: 'इलेक्ट्रॉन और पॉज़िट्रॉन के विलय तथा बेरियॉन असममिति को दर्शाता वैज्ञानिक रेखाचित्र',
    marginNote:
      '1928 में पॉल डिराक का समीकरण और 1932 में कार्ल एंडरसन द्वारा पॉज़िट्रॉन की खोज: सृष्टि का हर कण जोड़े में रचा गया है।',
    placement: 'after-quote',
    enabled: true,
  },
  'chapter-3': {
    sectionId: 'chapter-3',
    figureNumber: 4,
    kind: 'photo',
    imageUrl: '/Prakriti-Ka-Santulan-Aur-Shiva/src/assets/images/himalayan_river_canyon_1796662404774.jpg',
    caption: 'चित्र 4 · हिमालय की कठोर चट्टानों को काटती नदी की धार — टेक्टोनिक उठान और जल-अपरदन का निरंतर संतुलन।',
    alt: 'हिमालय की गहरी चट्टानी घाटी से होकर बहती फिरोज़ी हिमनदी',
    marginNote:
      'टेक्टोनिक प्लेटें हिमालय को हर वर्ष कुछ मिलीमीटर ऊपर उठाती हैं और जल-बर्फ़ की धारा उसे रेत बनाकर मैदानों में बिछाती है।',
    placement: 'after-quote',
    enabled: true,
  },
  'chapter-4': {
    sectionId: 'chapter-4',
    figureNumber: 5,
    kind: 'plate',
    plateId: 'foodchain-bio',
    caption: 'चित्र 5 · खाद्य-शृंखला का ट्रॉफ़िक चक्र और इलेक्ट्रिक ईल के इलेक्ट्रोसाइट्स — प्रकृति की अद्वितीय बायो-इंजीनियरिंग।',
    alt: 'पारिस्थितिक खाद्य शृंखला और इलेक्ट्रिक ईल की जैविक बैटरी संरचना का रेखाचित्र',
    marginNote:
      'नेवले के रिसेप्टर से लेकर येलोस्टोन के भेड़ियों और 860 वोल्ट की इलेक्ट्रिक ईल तक — हर कड़ी किसी दूसरी कड़ी से जुड़ी है।',
    placement: 'after-quote',
    enabled: true,
  },
  'chapter-5': {
    sectionId: 'chapter-5',
    figureNumber: 6,
    kind: 'photo',
    imageUrl: '/Prakriti-Ka-Santulan-Aur-Shiva/src/assets/images/kingfisher_forest_water_1796662406711.jpg',
    caption: 'चित्र 6 · शांत जल के ऊपर बैठा किंगफ़िशर — प्रकृति के इसी डिकोड किए गए रूप से जापान की बुलेट ट्रेन बनी।',
    alt: 'शांत वन-नदी के ऊपर काई लगी डाल पर बैठा रंगीन किंगफ़िशर पक्षी',
    marginNote:
      'जैव-अनुकरण (Biomimicry): पक्षियों के पंख से विमान, किंगफ़िशर की चोंच से बुलेट ट्रेन और रेत के सिलिकॉन से कंप्यूटर चिप।',
    placement: 'after-quote',
    enabled: true,
  },
  'chapter-6': {
    sectionId: 'chapter-6',
    figureNumber: 7,
    kind: 'plate',
    plateId: 'waves-resonance',
    caption: 'चित्र 7 · विद्युत-चुंबकीय स्पेक्ट्रम का अदृश्य विस्तार और ध्यान में मस्तिष्क की तरंगें (बीटा से थीटा की ओर)।',
    alt: 'विद्युत-चुंबकीय स्पेक्ट्रम और ईईजी मस्तिष्क तरंग आवृत्तियों का तुलनात्मक वैज्ञानिक चित्र',
    marginNote:
      'पूरे विद्युत-चुंबकीय स्पेक्ट्रम का केवल अत्यंत सूक्ष्म हिस्सा हमारी आँखों को दिखता है; भीतर का अनुनाद भी उसी लय का विस्तार है।',
    placement: 'after-quote',
    enabled: true,
  },
  'chapter-7': {
    sectionId: 'chapter-7',
    figureNumber: 8,
    kind: 'photo',
    imageUrl: '/Prakriti-Ka-Santulan-Aur-Shiva/src/assets/images/kailash_mist_dawn_1796662407679.jpg',
    caption: 'चित्र 8 · भोर के कोहरे से उठता कैलाश शिखर — जहाँ मानवीय तकनीक ठिठकती है और सीमा का सम्मान आरंभ होता है।',
    alt: 'सुनहरे भोर के कोहरे और बादलों के ऊपर चमकता पिरामिडनुमा बर्फीला कैलाश पर्वत शिखर',
    marginNote:
      'कैलाश की 52 किमी परिक्रमा और केदारनाथ की पतली हवा: कुछ लक्ष्मण रेखाएँ मनुष्य चुनता है और कुछ प्रकृति स्वयं खींचती है।',
    placement: 'after-quote',
    enabled: true,
  },
  'chapter-8': {
    sectionId: 'chapter-8',
    figureNumber: 9,
    kind: 'plate',
    plateId: 'jyotirlinga-map',
    caption: 'चित्र 9 · बारह ज्योतिर्लिंग, कर्क रेखा (उज्जैन मध्य-रेखा) और पाँच महाभूतों का भौगोलिक विस्तार।',
    alt: 'भारत के बारह ज्योतिर्लिंगों, उज्जैन कर्क रेखा और पंचतत्व को दर्शाता भौगोलिक मानचित्र',
    marginNote:
      'हिमालय की बर्फ़ (केदारनाथ) से अरब सागर (सोमनाथ) और हिंद महासागर (रामेश्वरम) तक — प्राचीन भूगोल, खगोल और ध्वनि-विज्ञान का संगम।',
    placement: 'after-quote',
    enabled: true,
  },
  'chapter-9': {
    sectionId: 'chapter-9',
    figureNumber: 10,
    kind: 'plate',
    plateId: 'shiva-coexistence',
    caption: 'चित्र 10 · शिव परिवार का सह-अस्तित्व चक्र — विपरीत प्रवृत्तियों के बीच सीमा और संयम का पारिस्थितिक संतुलन।',
    alt: 'शिव परिवार में सिंह-नंदी, मोर-सर्प-मूषक और अग्नि-गंगा के सह-अस्तित्व का संतुलन चक्र',
    marginNote:
      'सह-अस्तित्व का अर्थ एक जैसा बन जाना नहीं, बल्कि अपनी-अपनी सीमा में रहते हुए दूसरे के स्थान का सम्मान करना है।',
    placement: 'after-quote',
    enabled: true,
  },
  'chapter-10': {
    sectionId: 'chapter-10',
    figureNumber: 11,
    kind: 'photo',
    imageUrl: '/Prakriti-Ka-Santulan-Aur-Shiva/src/assets/images/hands_planting_soil_1796662409048.jpg',
    caption: 'चित्र 11 · तकनीक से मिट्टी तक (Code to Soil) — शिखर से सेवा और प्रकृति को लौटाने का पूर्ण वृत्त।',
    alt: 'सूर्योदय के समय नम काली मिट्टी में आम का हरा पौधा रोपते हुए हाथ',
    marginNote:
      'हम इस ऊर्जा के स्वामी नहीं, अस्थायी किराएदार हैं — और किराया है धरती को स्वच्छ जल, हरे वृक्ष और विनम्रता लौटाना।',
    placement: 'after-quote',
    enabled: true,
  },
};

export const DEFAULT_CHAPTER_VISUALS_EN: Record<string, ChapterVisual> = {
  prologue: {
    sectionId: 'prologue',
    figureNumber: 1,
    kind: 'photo',
    imageUrl: '/Prakriti-Ka-Santulan-Aur-Shiva/src/assets/images/farmer_monsoon_sky_1796662403562.jpg',
    caption: 'Figure 1 · An Indian village farmer reading gathering monsoon clouds — the open book of nature before any scripture.',
    alt: 'An elderly Indian farmer standing beside his field watching dark monsoon clouds gather on the horizon',
    marginNote:
      'Core theme of the Preface: understanding nature requires open eyes and quiet observation long before heavy volumes.',
    placement: 'after-quote',
    enabled: true,
  },
  'chapter-1': {
    sectionId: 'chapter-1',
    figureNumber: 2,
    kind: 'photo',
    imageUrl: '/Prakriti-Ka-Santulan-Aur-Shiva/src/assets/images/mango_tree_cosmos_1796662403969.jpg',
    caption: 'Figure 2 · An ancient mango tree beneath a starry twilight sky — from a seed’s four-letter DNA script to cosmic fine-tuning.',
    alt: 'Ancient wide-canopy mango tree silhouetted against a twilight sky filled with stars',
    marginNote:
      'From the four chemical letters A, T, G, C coiled inside a mango seed to Fred Hoyle’s discovery of carbon fine-tuning in stars.',
    placement: 'after-quote',
    enabled: true,
  },
  'chapter-2': {
    sectionId: 'chapter-2',
    figureNumber: 3,
    kind: 'plate',
    plateId: 'quantum-symmetry',
    caption: 'Figure 3 · Particle–antiparticle annihilation (e⁻ + e⁺ → γ) and Baryon Asymmetry — creation born from a one-in-a-billion fracture.',
    alt: 'Archival scientific diagram illustrating electron-positron annihilation and baryon asymmetry',
    marginNote:
      'Paul Dirac’s 1928 equation and Carl Anderson’s 1932 discovery of the positron: even at the subatomic weave, nature builds in pairs.',
    placement: 'after-quote',
    enabled: true,
  },
  'chapter-3': {
    sectionId: 'chapter-3',
    figureNumber: 4,
    kind: 'photo',
    imageUrl: '/Prakriti-Ka-Santulan-Aur-Shiva/src/assets/images/himalayan_river_canyon_1796662404774.jpg',
    caption: 'Figure 4 · A glacial Himalayan river carving through sheer stone — tectonic uplift held in check by patient erosion.',
    alt: 'Turquoise Himalayan river cutting steadily through steep granite canyon walls',
    marginNote:
      'Tectonic plates raise the Himalayas millimeter by millimeter each year while water and ice grind them back into fertile plains.',
    placement: 'after-quote',
    enabled: true,
  },
  'chapter-4': {
    sectionId: 'chapter-4',
    figureNumber: 5,
    kind: 'plate',
    plateId: 'foodchain-bio',
    caption: 'Figure 5 · Ecological trophic cascade and the electric eel’s stacked electrocytes — nature’s living bio-engineering.',
    alt: 'Scientific plate showing an ecological trophic pyramid alongside the electric eel bio-battery anatomy',
    marginNote:
      'From the mongoose’s venom-blocking receptors to Yellowstone wolves and the 860-volt electric eel — no creature stands invincible.',
    placement: 'after-quote',
    enabled: true,
  },
  'chapter-5': {
    sectionId: 'chapter-5',
    figureNumber: 6,
    kind: 'photo',
    imageUrl: '/Prakriti-Ka-Santulan-Aur-Shiva/src/assets/images/kingfisher_forest_water_1796662406711.jpg',
    caption: 'Figure 6 · A kingfisher poised above still forest water — the exact natural geometry decoded for Japan’s Shinkansen bullet train.',
    alt: 'Vibrant blue-and-amber kingfisher perched on a mossy branch above calm river water',
    marginNote:
      'Biomimicry in action: wings inspired flight, the kingfisher’s beak silenced bullet trains, and sand’s silicon powers modern chips.',
    placement: 'after-quote',
    enabled: true,
  },
  'chapter-6': {
    sectionId: 'chapter-6',
    figureNumber: 7,
    kind: 'plate',
    plateId: 'waves-resonance',
    caption: 'Figure 7 · The vast unseen electromagnetic spectrum and meditative brainwave frequencies (shifting from Beta noise toward Theta stillness).',
    alt: 'Comparative diagram of the electromagnetic spectrum and EEG brainwave states from Beta to Theta',
    marginNote:
      'Human eyes perceive only a razor-thin sliver of the electromagnetic spectrum; inner calm tunes the mind like clearing radio static.',
    placement: 'after-quote',
    enabled: true,
  },
  'chapter-7': {
    sectionId: 'chapter-7',
    figureNumber: 8,
    kind: 'photo',
    imageUrl: '/Prakriti-Ka-Santulan-Aur-Shiva/src/assets/images/kailash_mist_dawn_1796662407679.jpg',
    caption: 'Figure 8 · Mount Kailash rising through dawn mist — where modern machinery pauses and respect for nature’s boundary begins.',
    alt: 'Snow-clad pyramidal peak of Mount Kailash emerging above golden morning mist',
    marginNote:
      'The 52-kilometer Kailash parikrama and Kedarnath’s thin mountain air: some boundaries humans choose, and others nature draws itself.',
    placement: 'after-quote',
    enabled: true,
  },
  'chapter-8': {
    sectionId: 'chapter-8',
    figureNumber: 9,
    kind: 'plate',
    plateId: 'jyotirlinga-map',
    caption: 'Figure 9 · The Twelve Jyotirlingas across India, Ujjain’s ancient prime meridian near the Tropic of Cancer, and the Five Great Elements.',
    alt: 'Cartographic map of India marking all 12 Jyotirlingas, Tropic of Cancer, Ujjain meridian, and the five elements',
    marginNote:
      'From Himalayan snow (Kedarnath) to the Arabian Sea (Somnath) and Indian Ocean (Rameshwaram) — geography, astronomy, and stone acoustics.',
    placement: 'after-quote',
    enabled: true,
  },
  'chapter-9': {
    sectionId: 'chapter-9',
    figureNumber: 10,
    kind: 'plate',
    plateId: 'shiva-coexistence',
    caption: 'Figure 10 · The Coexistence Mandala of Shiva’s Family — natural opposites dwelling in one courtyard through discipline and restraint.',
    alt: 'Ecological balance diagram depicting coexistence of lion and bull, peacock, serpent and mouse, fire and Ganga',
    marginNote:
      'Coexistence does not mean erasing differences; it means honoring one’s boundary while respecting another’s space.',
    placement: 'after-quote',
    enabled: true,
  },
  'chapter-10': {
    sectionId: 'chapter-10',
    figureNumber: 11,
    kind: 'photo',
    imageUrl: '/Prakriti-Ka-Santulan-Aur-Shiva/src/assets/images/hands_planting_soil_1796662409048.jpg',
    caption: 'Figure 11 · From Code to Soil — completing the circle from technological mastery back to humility and stewardship.',
    alt: 'Hands gently planting a young green mango sapling into dark moist earth at sunrise',
    marginNote:
      'We are not owners of this energy, only temporary tenants — and the rent is returning clean water, green trees, and humility.',
    placement: 'after-quote',
    enabled: true,
  },
};

export const DEFAULT_CHAPTER_VISUALS = DEFAULT_CHAPTER_VISUALS_HI;

export const DEFAULT_CHAPTER_VISUALS_BY_LANG: Record<BookLanguage, Record<string, ChapterVisual>> = {
  hi: DEFAULT_CHAPTER_VISUALS_HI,
  en: DEFAULT_CHAPTER_VISUALS_EN,
};
