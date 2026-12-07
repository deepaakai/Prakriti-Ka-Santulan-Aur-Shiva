import type { ArchivalPlateId, BookLanguage } from '../types/book';

function getEnglishArchivalPlateSvg(plateId: ArchivalPlateId): string {
  const fontDisplay = "'Cormorant Garamond', Georgia, serif";
  const fontBody = "'Lora', Georgia, serif";

  switch (plateId) {
    case 'quantum-symmetry':
      return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 540" width="960" height="540" role="img" aria-label="Quantum Symmetry: Matter, Antimatter and Pure Energy">
  <rect width="960" height="540" fill="#F6F1E6"/>
  <rect x="20" y="20" width="920" height="500" fill="none" stroke="#123722" stroke-width="1.2" opacity="0.35"/>
  <rect x="28" y="28" width="904" height="484" fill="none" stroke="#9A6F26" stroke-width="0.8" opacity="0.45"/>

  <text x="480" y="68" text-anchor="middle" font-family="${fontDisplay}" font-size="27" font-weight="700" fill="#123722">Quantum Balance — Matter, Antimatter &amp; Pure Energy</text>
  <text x="480" y="94" text-anchor="middle" font-family="${fontBody}" font-size="13" fill="#5C5B54">Paul Dirac’s Equation (1928) · Carl Anderson’s Discovery of the Positron (1932)</text>
  <line x1="210" y1="108" x2="750" y2="108" stroke="#9A6F26" stroke-width="1" opacity="0.5"/>

  <!-- Left: Electron -->
  <circle cx="215" cy="260" r="78" fill="#123722" fill-opacity="0.06" stroke="#123722" stroke-width="1.5" stroke-dasharray="4 4"/>
  <circle cx="215" cy="260" r="44" fill="#123722"/>
  <text x="215" y="268" text-anchor="middle" font-family="Georgia, serif" font-size="26" font-weight="700" fill="#F7F3EA">e⁻</text>
  <text x="215" y="366" text-anchor="middle" font-family="${fontBody}" font-size="15.5" font-weight="600" fill="#123722">Matter (Electron)</text>
  <text x="215" y="388" text-anchor="middle" font-family="${fontBody}" font-size="12" fill="#5C5B54">Negative Charge · Mass m</text>

  <!-- Right: Positron -->
  <circle cx="745" cy="260" r="78" fill="#9A6F26" fill-opacity="0.08" stroke="#9A6F26" stroke-width="1.5" stroke-dasharray="4 4"/>
  <circle cx="745" cy="260" r="44" fill="#8C5F1C"/>
  <text x="745" y="268" text-anchor="middle" font-family="Georgia, serif" font-size="26" font-weight="700" fill="#F7F3EA">e⁺</text>
  <text x="745" y="366" text-anchor="middle" font-family="${fontBody}" font-size="15.5" font-weight="600" fill="#7A5216">Antimatter (Positron)</text>
  <text x="745" y="388" text-anchor="middle" font-family="${fontBody}" font-size="12" fill="#5C5B54">Positive Charge · Identical Mass m</text>

  <!-- Convergence arrows -->
  <line x1="298" y1="260" x2="404" y2="260" stroke="#123722" stroke-width="2"/>
  <polygon points="406,260 394,253 394,267" fill="#123722"/>
  <line x1="662" y1="260" x2="556" y2="260" stroke="#8C5F1C" stroke-width="2"/>
  <polygon points="554,260 566,253 566,267" fill="#8C5F1C"/>

  <!-- Center Annihilation & Energy Waves -->
  <circle cx="480" cy="260" r="64" fill="#FBF9F4" stroke="#9A6F26" stroke-width="1.8"/>
  <circle cx="480" cy="260" r="52" fill="none" stroke="#123722" stroke-width="1" opacity="0.4"/>
  <text x="480" y="254" text-anchor="middle" font-family="Georgia, serif" font-size="22" font-style="italic" font-weight="700" fill="#123722">E = mc²</text>
  <text x="480" y="278" text-anchor="middle" font-family="${fontBody}" font-size="12.5" fill="#7A5216">Annihilation · Pure Energy</text>

  <!-- Vertical Gamma Waves -->
  <path d="M480 192 Q472 178 480 166 Q488 154 480 142 Q472 132 480 122" fill="none" stroke="#9A6F26" stroke-width="2"/>
  <path d="M480 328 Q488 342 480 354 Q472 366 480 378 Q488 388 480 398" fill="none" stroke="#9A6F26" stroke-width="2"/>
  <text x="502" y="156" font-family="${fontBody}" font-size="12" fill="#7A5216">Gamma Ray (γ)</text>

  <!-- Bottom Baryon Asymmetry Panel -->
  <line x1="76" y1="422" x2="884" y2="422" stroke="#123722" stroke-width="0.9" opacity="0.25"/>
  <text x="480" y="452" text-anchor="middle" font-family="${fontBody}" font-size="14.5" font-weight="600" fill="#123722">Baryon Asymmetry: 1,000,000,001 Matter Particles  vs.  1,000,000,000 Antimatter Particles</text>
  <text x="480" y="478" text-anchor="middle" font-family="${fontBody}" font-size="12.5" fill="#5C5B54">From that surviving one-in-a-billion fracture inside cosmic balance came stars, Earth, oceans, and our very bones.</text>
</svg>`;

    case 'foodchain-bio':
      return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 540" width="960" height="540" role="img" aria-label="Ecological Food Chain and Bio-Engineering">
  <rect width="960" height="540" fill="#F6F1E6"/>
  <rect x="20" y="20" width="920" height="500" fill="none" stroke="#123722" stroke-width="1.2" opacity="0.35"/>
  <rect x="28" y="28" width="904" height="484" fill="none" stroke="#9A6F26" stroke-width="0.8" opacity="0.45"/>

  <text x="480" y="66" text-anchor="middle" font-family="${fontDisplay}" font-size="27" font-weight="700" fill="#123722">The Food Chain &amp; Living Bio-Engineering</text>
  <text x="480" y="92" text-anchor="middle" font-family="${fontBody}" font-size="13" fill="#5C5B54">From apex predators to microscopic cells — nothing in nature stands alone or invincible</text>
  <line x1="200" y1="106" x2="760" y2="106" stroke="#9A6F26" stroke-width="1" opacity="0.5"/>

  <!-- Left Half: Trophic Pyramid -->
  <text x="260" y="138" text-anchor="middle" font-family="${fontBody}" font-size="14.5" font-weight="700" fill="#123722">1. Trophic Cascade (Ecological Web)</text>

  <polygon points="260,162 215,220 305,220" fill="#123722"/>
  <text x="260" y="206" text-anchor="middle" font-family="${fontBody}" font-size="11.5" font-weight="600" fill="#F7F3EA">Eagle / King Cobra</text>

  <polygon points="210,228 310,228 345,288 175,288" fill="#1E4D31"/>
  <text x="260" y="264" text-anchor="middle" font-family="${fontBody}" font-size="12.5" font-weight="600" fill="#F7F3EA">Mongoose &amp; Venomous Snakes</text>

  <polygon points="170,296 350,296 385,356 135,356" fill="#3B6E4C"/>
  <text x="260" y="332" text-anchor="middle" font-family="${fontBody}" font-size="12.5" font-weight="600" fill="#F7F3EA">Rodents, Deer &amp; Herbivores</text>

  <polygon points="130,364 390,364 425,424 95,424" fill="#9A6F26" fill-opacity="0.22" stroke="#9A6F26" stroke-width="1.3"/>
  <text x="260" y="399" text-anchor="middle" font-family="${fontBody}" font-size="13" font-weight="700" fill="#123722">Soil · Water · Sunlight · Green Grass</text>

  <text x="260" y="454" text-anchor="middle" font-family="${fontBody}" font-size="12" fill="#5C5B54">Even the lion at the summit depends upon grass and rain.</text>

  <!-- Vertical Divider -->
  <line x1="486" y1="132" x2="486" y2="472" stroke="#123722" stroke-width="0.9" opacity="0.22"/>

  <!-- Right Half: Electric Eel Bio-Battery -->
  <text x="706" y="138" text-anchor="middle" font-family="${fontBody}" font-size="14.5" font-weight="700" fill="#123722">2. The Electric Eel’s Bio-Battery</text>
  <text x="706" y="160" text-anchor="middle" font-family="${fontBody}" font-size="12" font-style="italic" fill="#5C5B54">Electrophorus voltai · Up to 860 Volts</text>

  <path d="M530 258 C565 215, 650 212, 735 224 C815 235, 868 248, 892 260 C868 274, 815 288, 735 298 C650 308, 565 304, 530 258 Z" fill="#EFE9DC" stroke="#123722" stroke-width="1.8"/>
  <circle cx="556" cy="252" r="4" fill="#123722"/>
  <text x="548" y="212" text-anchor="middle" font-family="Georgia, serif" font-size="18" font-weight="700" fill="#123722">+</text>
  <text x="886" y="236" text-anchor="middle" font-family="Georgia, serif" font-size="22" font-weight="700" fill="#8C5F1C">−</text>

  <g stroke="#123722" stroke-width="1.2">
    <rect x="595" y="238" width="24" height="44" rx="3" fill="#123722" fill-opacity="0.16"/>
    <rect x="627" y="236" width="24" height="48" rx="3" fill="#123722" fill-opacity="0.24"/>
    <rect x="659" y="236" width="24" height="48" rx="3" fill="#123722" fill-opacity="0.32"/>
    <rect x="691" y="238" width="24" height="44" rx="3" fill="#123722" fill-opacity="0.40"/>
    <rect x="723" y="240" width="24" height="40" rx="3" fill="#9A6F26" fill-opacity="0.32"/>
    <rect x="755" y="243" width="24" height="34" rx="3" fill="#9A6F26" fill-opacity="0.45"/>
    <rect x="787" y="246" width="24" height="28" rx="3" fill="#9A6F26" fill-opacity="0.58"/>
  </g>
  <text x="706" y="332" text-anchor="middle" font-family="${fontBody}" font-size="12.5" font-weight="600" fill="#123722">Thousands of Electrocytes Stacked in Series</text>

  <rect x="530" y="356" width="352" height="78" fill="#FBF9F4" stroke="#9A6F26" stroke-width="1"/>
  <text x="706" y="384" text-anchor="middle" font-family="${fontBody}" font-size="13" font-weight="700" fill="#7A5216">Alessandro Volta’s Inspiration (1800)</text>
  <text x="706" y="406" text-anchor="middle" font-family="${fontBody}" font-size="12" fill="#444640">Studying the layered electric organs of fish</text>
  <text x="706" y="424" text-anchor="middle" font-family="${fontBody}" font-size="12" fill="#444640">inspired humanity’s first battery (Voltaic Pile).</text>
</svg>`;

    case 'waves-resonance':
      return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 540" width="960" height="540" role="img" aria-label="Electromagnetic Spectrum and Brainwave Resonance">
  <rect width="960" height="540" fill="#F6F1E6"/>
  <rect x="20" y="20" width="920" height="500" fill="none" stroke="#123722" stroke-width="1.2" opacity="0.35"/>
  <rect x="28" y="28" width="904" height="484" fill="none" stroke="#9A6F26" stroke-width="0.8" opacity="0.45"/>

  <text x="480" y="66" text-anchor="middle" font-family="${fontDisplay}" font-size="27" font-weight="700" fill="#123722">Unseen Waves &amp; Inner Resonance</text>
  <text x="480" y="92" text-anchor="middle" font-family="${fontBody}" font-size="13" fill="#5C5B54">The Electromagnetic Spectrum (Outer World) · Brainwaves &amp; Mantra Stillness (Inner World)</text>
  <line x1="200" y1="106" x2="760" y2="106" stroke="#9A6F26" stroke-width="1" opacity="0.5"/>

  <text x="72" y="138" font-family="${fontBody}" font-size="14" font-weight="700" fill="#123722">Outer World: The Electromagnetic Spectrum</text>
  <rect x="72" y="152" width="816" height="68" fill="#FBF9F4" stroke="#123722" stroke-width="1" opacity="0.85"/>

  <path d="M84 186 Q130 156 176 186 T268 186 Q298 160 328 186 T388 186 Q408 162 428 186 T468 186 Q482 162 496 186 T524 186 Q534 162 544 186 T564 186 T584 186 T604 186 T620 186 T636 186 T652 186 T668 186 T680 186 T692 186 T704 186 T716 186 T728 186 T740 186 T750 186 T760 186 T770 186 T780 186 T790 186 T800 186 T810 186 T820 186 T830 186 T840 186 T850 186 T860 186 T870 186" fill="none" stroke="#123722" stroke-width="2"/>

  <rect x="520" y="152" width="38" height="68" fill="#9A6F26" fill-opacity="0.24"/>
  <line x1="520" y1="152" x2="520" y2="220" stroke="#9A6F26" stroke-width="1.5"/>
  <line x1="558" y1="152" x2="558" y2="220" stroke="#9A6F26" stroke-width="1.5"/>

  <text x="148" y="242" text-anchor="middle" font-family="${fontBody}" font-size="11.5" fill="#444640">Radio Waves</text>
  <text x="292" y="242" text-anchor="middle" font-family="${fontBody}" font-size="11.5" fill="#444640">Microwaves (Wi-Fi)</text>
  <text x="432" y="242" text-anchor="middle" font-family="${fontBody}" font-size="11.5" fill="#444640">Infrared (Heat)</text>
  <text x="539" y="242" text-anchor="middle" font-family="${fontBody}" font-size="11.5" font-weight="700" fill="#8C5F1C">Visible Light</text>
  <text x="646" y="242" text-anchor="middle" font-family="${fontBody}" font-size="11.5" fill="#444640">Ultraviolet</text>
  <text x="742" y="242" text-anchor="middle" font-family="${fontBody}" font-size="11.5" fill="#444640">X-Rays</text>
  <text x="836" y="242" text-anchor="middle" font-family="${fontBody}" font-size="11.5" fill="#444640">Gamma Rays</text>

  <line x1="72" y1="266" x2="888" y2="266" stroke="#123722" stroke-width="0.9" opacity="0.2"/>

  <text x="72" y="298" font-family="${fontBody}" font-size="14" font-weight="700" fill="#123722">Inner World: Brainwave Frequencies — From Mental Static to Focus</text>

  <text x="72" y="340" font-family="${fontBody}" font-size="13" font-weight="600" fill="#5C5B54">Beta Waves (13–30 Hz)</text>
  <text x="72" y="358" font-family="${fontBody}" font-size="11" fill="#76756D">Scattered thoughts · Stress · Noise</text>
  <path d="M270 344 Q280 326 290 344 T310 344 T330 344 T350 344 T370 344 T390 344 T410 344 T430 344 T450 344 T470 344 T490 344 T510 344 T530 344 T550 344 T570 344 T590 344 T610 344 T630 344 T650 344" fill="none" stroke="#76756D" stroke-width="1.6"/>
  <text x="680" y="348" font-family="${fontBody}" font-size="11.5" fill="#76756D">Like static between radio stations</text>

  <text x="72" y="402" font-family="${fontBody}" font-size="13" font-weight="600" fill="#123722">Alpha Waves (8–12 Hz)</text>
  <text x="72" y="420" font-family="${fontBody}" font-size="11" fill="#5C5B54">Calm alertness · Steady breath</text>
  <path d="M270 406 Q290 384 310 406 T350 406 T390 406 T430 406 T470 406 T510 406 T550 406 T590 406 T630 406" fill="none" stroke="#123722" stroke-width="2.1"/>
  <text x="680" y="410" font-family="${fontBody}" font-size="11.5" fill="#123722">Vagus nerve calms · Mind steadies</text>

  <text x="72" y="464" font-family="${fontBody}" font-size="13" font-weight="700" fill="#8C5F1C">Theta Waves (4–8 Hz)</text>
  <text x="72" y="482" font-family="${fontBody}" font-size="11" fill="#5C5B54">Deep meditation · Chanting “Om”</text>
  <path d="M270 468 Q305 442 340 468 T410 468 T480 468 T550 468 T620 468" fill="none" stroke="#9A6F26" stroke-width="2.5"/>
  <text x="680" y="472" font-family="${fontBody}" font-size="11.5" font-weight="600" fill="#8C5F1C">A mind tuned to one clear note</text>
</svg>`;

    case 'jyotirlinga-map':
      return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 540" width="960" height="540" role="img" aria-label="12 Jyotirlingas and the Five Great Elements Map">
  <rect width="960" height="540" fill="#F6F1E6"/>
  <rect x="20" y="20" width="920" height="500" fill="none" stroke="#123722" stroke-width="1.2" opacity="0.35"/>
  <rect x="28" y="28" width="904" height="484" fill="none" stroke="#9A6F26" stroke-width="0.8" opacity="0.45"/>

  <text x="480" y="64" text-anchor="middle" font-family="${fontDisplay}" font-size="27" font-weight="700" fill="#123722">The 12 Jyotirlingas — India’s Geography &amp; Five Elements</text>
  <text x="480" y="89" text-anchor="middle" font-family="${fontBody}" font-size="12.5" fill="#5C5B54">From Himalayan peaks to ocean shores · Ancient Ujjain Prime Meridian (23.17° N)</text>
  <line x1="190" y1="102" x2="770" y2="102" stroke="#9A6F26" stroke-width="1" opacity="0.5"/>

  <!-- Stylized Cartographic India Silhouette -->
  <path d="M268 128 L318 134 L346 164 L362 198 L428 214 L478 210 L495 234 L452 256 L422 250 L402 288 L372 344 L344 402 L318 468 L298 482 L284 446 L266 382 L246 322 L212 290 L176 286 L166 254 L208 242 L202 212 L238 176 L246 146 Z" fill="#EFE9DC" stroke="#123722" stroke-width="1.6"/>

  <line x1="100" y1="264" x2="520" y2="264" stroke="#9A6F26" stroke-width="1.3" stroke-dasharray="6 4"/>
  <text x="102" y="255" font-family="${fontBody}" font-size="11" font-weight="600" fill="#8C5F1C">Tropic of Cancer (≈23.4° N)</text>

  <line x1="274" y1="122" x2="274" y2="492" stroke="#123722" stroke-width="1" stroke-dasharray="3 4" opacity="0.5"/>
  <text x="280" y="490" font-family="${fontBody}" font-size="10.5" fill="#123722">Ancient Ujjain Meridian</text>

  <circle cx="298" cy="176" r="5" fill="#123722"/>
  <text x="309" y="179" font-family="${fontBody}" font-size="11" font-weight="600" fill="#123722">1. Kedarnath (Himalayas)</text>

  <circle cx="362" cy="236" r="5" fill="#123722"/>
  <text x="372" y="238" font-family="${fontBody}" font-size="11" font-weight="600" fill="#123722">2. Kashi Vishwanath (Ganga)</text>

  <circle cx="408" cy="252" r="4.5" fill="#123722"/>
  <text x="418" y="257" font-family="${fontBody}" font-size="10.5" fill="#123722">3. Vaidyanath</text>

  <circle cx="274" cy="264" r="6" fill="#9A6F26" stroke="#123722" stroke-width="1.5"/>
  <text x="284" y="279" font-family="${fontBody}" font-size="11" font-weight="700" fill="#7A5216">4. Mahakaleshwar (Ujjain)</text>

  <circle cx="272" cy="288" r="4.5" fill="#123722"/>
  <text x="282" y="294" font-family="${fontBody}" font-size="10.5" fill="#123722">5. Omkareshwar (Narmada)</text>

  <circle cx="174" cy="272" r="4.5" fill="#123722"/>
  <text x="92" y="276" font-family="${fontBody}" font-size="10.5" fill="#123722">6. Nageshwar</text>

  <circle cx="192" cy="292" r="5" fill="#123722"/>
  <text x="70" y="302" font-family="${fontBody}" font-size="11" font-weight="600" fill="#123722">7. Somnath (Arabian Sea)</text>

  <circle cx="238" cy="316" r="4.5" fill="#123722"/>
  <text x="116" y="324" font-family="${fontBody}" font-size="10.5" fill="#123722">8. Trimbakeshwar</text>

  <circle cx="268" cy="324" r="4.5" fill="#123722"/>
  <text x="278" y="328" font-family="${fontBody}" font-size="10.5" fill="#123722">9. Grishneshwar (Deccan)</text>

  <circle cx="242" cy="340" r="4.5" fill="#123722"/>
  <text x="116" y="348" font-family="${fontBody}" font-size="10.5" fill="#123722">10. Bhimashankar</text>

  <circle cx="314" cy="378" r="4.5" fill="#123722"/>
  <text x="325" y="382" font-family="${fontBody}" font-size="10.5" fill="#123722">11. Mallikarjuna (Krishna)</text>

  <circle cx="318" cy="462" r="5.5" fill="#123722"/>
  <text x="329" y="466" font-family="${fontBody}" font-size="11" font-weight="600" fill="#123722">12. Rameshwaram (Indian Ocean)</text>

  <!-- Right Column: Five Great Elements & Acoustics -->
  <rect x="552" y="130" width="346" height="352" fill="#FBF9F4" stroke="#123722" stroke-width="1" opacity="0.9"/>
  <text x="725" y="162" text-anchor="middle" font-family="${fontBody}" font-size="14.5" font-weight="700" fill="#123722">The Five Elements &amp; Sacred Science</text>
  <line x1="582" y1="176" x2="868" y2="176" stroke="#9A6F26" stroke-width="0.9" opacity="0.5"/>

  <text x="576" y="208" font-family="${fontBody}" font-size="12.5" font-weight="700" fill="#123722">Earth ·</text>
  <text x="636" y="208" font-family="${fontBody}" font-size="12" fill="#444640">Himalayas, Sahyadri &amp; Deccan rock</text>

  <text x="576" y="242" font-family="${fontBody}" font-size="12.5" font-weight="700" fill="#123722">Water ·</text>
  <text x="636" y="242" font-family="${fontBody}" font-size="12" fill="#444640">Ganga, Narmada, Godavari &amp; seas</text>

  <text x="576" y="276" font-family="${fontBody}" font-size="12.5" font-weight="700" fill="#123722">Fire ·</text>
  <text x="636" y="276" font-family="${fontBody}" font-size="12" fill="#444640">Ancient Deccan volcanic basalt</text>

  <text x="576" y="310" font-family="${fontBody}" font-size="12.5" font-weight="700" fill="#123722">Air ·</text>
  <text x="636" y="310" font-family="${fontBody}" font-size="12" fill="#444640">High alpine &amp; coastal wind currents</text>

  <text x="576" y="344" font-family="${fontBody}" font-size="12.5" font-weight="700" fill="#123722">Space ·</text>
  <text x="636" y="344" font-family="${fontBody}" font-size="12" fill="#444640">Ujjain’s astronomical timekeeping</text>

  <line x1="582" y1="370" x2="868" y2="370" stroke="#123722" stroke-width="0.8" opacity="0.25"/>
  <text x="725" y="400" text-anchor="middle" font-family="${fontBody}" font-size="13" font-weight="700" fill="#8C5F1C">Sanctum Acoustics (Garbhagriha)</text>
  <text x="725" y="424" text-anchor="middle" font-family="${fontBody}" font-size="11.5" fill="#444640">Thick stone walls block outside noise and</text>
  <text x="725" y="444" text-anchor="middle" font-family="${fontBody}" font-size="11.5" fill="#444640">deepen natural acoustic resonance within.</text>
</svg>`;

    case 'shiva-coexistence':
      return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 540" width="960" height="540" role="img" aria-label="Coexistence Mandala of Shiva's Family">
  <rect width="960" height="540" fill="#F6F1E6"/>
  <rect x="20" y="20" width="920" height="500" fill="none" stroke="#123722" stroke-width="1.2" opacity="0.35"/>
  <rect x="28" y="28" width="904" height="484" fill="none" stroke="#9A6F26" stroke-width="0.8" opacity="0.45"/>

  <text x="480" y="64" text-anchor="middle" font-family="${fontDisplay}" font-size="27" font-weight="700" fill="#123722">Shiva’s Family — An Ecological Map of Coexistence</text>
  <text x="480" y="89" text-anchor="middle" font-family="${fontBody}" font-size="12.5" fill="#5C5B54">Natural adversaries sharing one courtyard — sustained by discipline and clear boundaries</text>
  <line x1="200" y1="102" x2="760" y2="102" stroke="#9A6F26" stroke-width="1" opacity="0.5"/>

  <circle cx="480" cy="306" r="168" fill="none" stroke="#9A6F26" stroke-width="1.4" stroke-dasharray="5 5"/>
  <circle cx="480" cy="306" r="118" fill="#EFE9DC" fill-opacity="0.55" stroke="#123722" stroke-width="1.2"/>

  <circle cx="480" cy="306" r="64" fill="#123722"/>
  <text x="480" y="299" text-anchor="middle" font-family="${fontDisplay}" font-size="22" font-weight="700" fill="#F7F3EA">Balance</text>
  <text x="480" y="323" text-anchor="middle" font-family="${fontBody}" font-size="11.5" fill="#E3CE9E">Restraint &amp; Limits</text>

  <rect x="315" y="122" width="330" height="44" fill="#FBF9F4" stroke="#9A6F26" stroke-width="1.2"/>
  <text x="480" y="149" text-anchor="middle" font-family="${fontBody}" font-size="13" font-weight="700" fill="#123722">Third Eye’s Fire  ⇄  Ganga’s Cool Waters</text>

  <rect x="64" y="274" width="224" height="64" fill="#FBF9F4" stroke="#123722" stroke-width="1.2"/>
  <text x="176" y="301" text-anchor="middle" font-family="${fontBody}" font-size="13.5" font-weight="700" fill="#123722">Lion  ⇄  Nandi (Bull)</text>
  <text x="176" y="324" text-anchor="middle" font-family="${fontBody}" font-size="11.5" fill="#5C5B54">Mounts of Parvati &amp; Shiva</text>
  <line x1="288" y1="306" x2="362" y2="306" stroke="#123722" stroke-width="1.2"/>

  <rect x="672" y="274" width="224" height="64" fill="#FBF9F4" stroke="#123722" stroke-width="1.2"/>
  <text x="784" y="301" text-anchor="middle" font-family="${fontBody}" font-size="13" font-weight="700" fill="#123722">Peacock ⇄ Serpent ⇄ Mouse</text>
  <text x="784" y="324" text-anchor="middle" font-family="${fontBody}" font-size="11.5" fill="#5C5B54">Kartikeya, Shiva &amp; Ganesha</text>
  <line x1="598" y1="306" x2="672" y2="306" stroke="#123722" stroke-width="1.2"/>

  <rect x="190" y="452" width="580" height="44" fill="#FBF9F4" stroke="#9A6F26" stroke-width="1.2"/>
  <text x="480" y="479" text-anchor="middle" font-family="${fontBody}" font-size="13" font-weight="600" fill="#7A5216">Law of the Ecosystem: Predator and prey alike endure by honoring each other’s boundary.</text>
</svg>`;
  }
}

/**
 * Pure SVG markup generator for all 5 archival museum scientific & geographic plates.
 * Supports both Hindi ('hi') and English ('en') so the exact same artwork renders live in the UI
 * AND rasterizes cleanly at 2x DPI PNG for standalone Web eBook & Amazon KDP exports.
 */
export function getArchivalPlateSvg(plateId: ArchivalPlateId, lang: BookLanguage = 'hi'): string {
  if (lang === 'en') {
    return getEnglishArchivalPlateSvg(plateId);
  }

  const fontStack = "'Noto Serif Devanagari', 'Tiro Devanagari Hindi', Georgia, serif";

  switch (plateId) {
    case 'quantum-symmetry':
      return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 540" width="960" height="540" role="img" aria-label="कण और प्रतिकण का संतुलन">
  <rect width="960" height="540" fill="#F6F1E6"/>
  <rect x="20" y="20" width="920" height="500" fill="none" stroke="#123722" stroke-width="1.2" opacity="0.35"/>
  <rect x="28" y="28" width="904" height="484" fill="none" stroke="#9A6F26" stroke-width="0.8" opacity="0.45"/>

  <text x="480" y="68" text-anchor="middle" font-family="${fontStack}" font-size="22" font-weight="700" fill="#123722">क्वांटम संतुलन — पदार्थ, प्रतिपदार्थ और शुद्ध ऊर्जा</text>
  <text x="480" y="94" text-anchor="middle" font-family="${fontStack}" font-size="13.5" fill="#5C5B54">पॉल डिराक का समीकरण (1928) · कार्ल एंडरसन द्वारा पॉज़िट्रॉन की खोज (1932)</text>
  <line x1="220" y1="108" x2="740" y2="108" stroke="#9A6F26" stroke-width="1" opacity="0.5"/>

  <!-- Left: Electron -->
  <circle cx="215" cy="260" r="78" fill="#123722" fill-opacity="0.06" stroke="#123722" stroke-width="1.5" stroke-dasharray="4 4"/>
  <circle cx="215" cy="260" r="44" fill="#123722"/>
  <text x="215" y="268" text-anchor="middle" font-family="Georgia, serif" font-size="26" font-weight="700" fill="#F7F3EA">e⁻</text>
  <text x="215" y="366" text-anchor="middle" font-family="${fontStack}" font-size="16" font-weight="600" fill="#123722">पदार्थ (इलेक्ट्रॉन)</text>
  <text x="215" y="388" text-anchor="middle" font-family="${fontStack}" font-size="12.5" fill="#5C5B54">ऋणात्मक आवेश · द्रव्यमान m</text>

  <!-- Right: Positron -->
  <circle cx="745" cy="260" r="78" fill="#9A6F26" fill-opacity="0.08" stroke="#9A6F26" stroke-width="1.5" stroke-dasharray="4 4"/>
  <circle cx="745" cy="260" r="44" fill="#8C5F1C"/>
  <text x="745" y="268" text-anchor="middle" font-family="Georgia, serif" font-size="26" font-weight="700" fill="#F7F3EA">e⁺</text>
  <text x="745" y="366" text-anchor="middle" font-family="${fontStack}" font-size="16" font-weight="600" fill="#7A5216">प्रतिपदार्थ (पॉज़िट्रॉन)</text>
  <text x="745" y="388" text-anchor="middle" font-family="${fontStack}" font-size="12.5" fill="#5C5B54">धनात्मक आवेश · समान द्रव्यमान m</text>

  <!-- Convergence arrows -->
  <line x1="298" y1="260" x2="404" y2="260" stroke="#123722" stroke-width="2"/>
  <polygon points="406,260 394,253 394,267" fill="#123722"/>
  <line x1="662" y1="260" x2="556" y2="260" stroke="#8C5F1C" stroke-width="2"/>
  <polygon points="554,260 566,253 566,267" fill="#8C5F1C"/>

  <!-- Center Annihilation & Energy Waves -->
  <circle cx="480" cy="260" r="64" fill="#FBF9F4" stroke="#9A6F26" stroke-width="1.8"/>
  <circle cx="480" cy="260" r="52" fill="none" stroke="#123722" stroke-width="1" opacity="0.4"/>
  <text x="480" y="254" text-anchor="middle" font-family="Georgia, serif" font-size="22" font-style="italic" font-weight="700" fill="#123722">E = mc²</text>
  <text x="480" y="278" text-anchor="middle" font-family="${fontStack}" font-size="13" fill="#7A5216">विलय · शुद्ध ऊर्जा (γ)</text>

  <!-- Vertical Gamma Waves -->
  <path d="M480 192 Q472 178 480 166 Q488 154 480 142 Q472 132 480 122" fill="none" stroke="#9A6F26" stroke-width="2"/>
  <path d="M480 328 Q488 342 480 354 Q472 366 480 378 Q488 388 480 398" fill="none" stroke="#9A6F26" stroke-width="2"/>
  <text x="502" y="156" font-family="${fontStack}" font-size="12" fill="#7A5216">गामा किरण (γ)</text>

  <!-- Bottom Baryon Asymmetry Panel -->
  <line x1="76" y1="422" x2="884" y2="422" stroke="#123722" stroke-width="0.9" opacity="0.25"/>
  <text x="480" y="452" text-anchor="middle" font-family="${fontStack}" font-size="15" font-weight="600" fill="#123722">बेरियॉन असममिति: 1,000,000,001 पदार्थ कण  बनाम  1,000,000,000 प्रतिपदार्थ कण</text>
  <text x="480" y="478" text-anchor="middle" font-family="${fontStack}" font-size="13" fill="#5C5B54">संतुलन के भीतर एक अरबवें हिस्से की उसी सूक्ष्म दरार से तारे, पृथ्वी, समुद्र और हमारी देह बनी है।</text>
</svg>`;

    case 'foodchain-bio':
      return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 540" width="960" height="540" role="img" aria-label="पारिस्थितिक शृंखला और बायो-इंजीनियरिंग">
  <rect width="960" height="540" fill="#F6F1E6"/>
  <rect x="20" y="20" width="920" height="500" fill="none" stroke="#123722" stroke-width="1.2" opacity="0.35"/>
  <rect x="28" y="28" width="904" height="484" fill="none" stroke="#9A6F26" stroke-width="0.8" opacity="0.45"/>

  <text x="480" y="66" text-anchor="middle" font-family="${fontStack}" font-size="22" font-weight="700" fill="#123722">खाद्य-शृंखला का संतुलन और जैव-इंजीनियरिंग</text>
  <text x="480" y="92" text-anchor="middle" font-family="${fontStack}" font-size="13.5" fill="#5C5B54">जंगल के राजा से सूक्ष्म कोशिका तक — कोई भी अकेला अजेय नहीं</text>
  <line x1="210" y1="106" x2="750" y2="106" stroke="#9A6F26" stroke-width="1" opacity="0.5"/>

  <text x="260" y="138" text-anchor="middle" font-family="${fontStack}" font-size="15.5" font-weight="700" fill="#123722">1. ट्रॉफ़िक कैस्केड (पारिस्थितिक जंजीर)</text>

  <polygon points="260,162 215,220 305,220" fill="#123722"/>
  <text x="260" y="206" text-anchor="middle" font-family="${fontStack}" font-size="12.5" font-weight="600" fill="#F7F3EA">बाज़ / किंग कोबरा</text>

  <polygon points="210,228 310,228 345,288 175,288" fill="#1E4D31"/>
  <text x="260" y="264" text-anchor="middle" font-family="${fontStack}" font-size="13" font-weight="600" fill="#F7F3EA">नेवला एवं विषैले सर्प</text>

  <polygon points="170,296 350,296 385,356 135,356" fill="#3B6E4C"/>
  <text x="260" y="332" text-anchor="middle" font-family="${fontStack}" font-size="13" font-weight="600" fill="#F7F3EA">चूहे, हिरन एवं शाकाहारी जीव</text>

  <polygon points="130,364 390,364 425,424 95,424" fill="#9A6F26" fill-opacity="0.22" stroke="#9A6F26" stroke-width="1.3"/>
  <text x="260" y="399" text-anchor="middle" font-family="${fontStack}" font-size="13.5" font-weight="700" fill="#123722">मिट्टी · जल · सूर्यप्रकाश · हरी घास</text>

  <text x="260" y="454" text-anchor="middle" font-family="${fontStack}" font-size="12.5" fill="#5C5B54">शिखर पर बैठा शेर भी मूलतः घास और वर्षा का कर्ज़दार है।</text>

  <line x1="486" y1="132" x2="486" y2="472" stroke="#123722" stroke-width="0.9" opacity="0.22"/>

  <text x="706" y="138" text-anchor="middle" font-family="${fontStack}" font-size="15.5" font-weight="700" fill="#123722">2. इलेक्ट्रिक ईल की जैविक बैटरी</text>
  <text x="706" y="160" text-anchor="middle" font-family="${fontStack}" font-size="12.5" fill="#5C5B54">Electrophorus voltai · अधिकतम 860 वोल्ट</text>

  <path d="M530 258 C565 215, 650 212, 735 224 C815 235, 868 248, 892 260 C868 274, 815 288, 735 298 C650 308, 565 304, 530 258 Z" fill="#EFE9DC" stroke="#123722" stroke-width="1.8"/>
  <circle cx="556" cy="252" r="4" fill="#123722"/>
  <text x="548" y="212" text-anchor="middle" font-family="Georgia, serif" font-size="18" font-weight="700" fill="#123722">+</text>
  <text x="886" y="236" text-anchor="middle" font-family="Georgia, serif" font-size="22" font-weight="700" fill="#8C5F1C">−</text>

  <g stroke="#123722" stroke-width="1.2">
    <rect x="595" y="238" width="24" height="44" rx="3" fill="#123722" fill-opacity="0.16"/>
    <rect x="627" y="236" width="24" height="48" rx="3" fill="#123722" fill-opacity="0.24"/>
    <rect x="659" y="236" width="24" height="48" rx="3" fill="#123722" fill-opacity="0.32"/>
    <rect x="691" y="238" width="24" height="44" rx="3" fill="#123722" fill-opacity="0.40"/>
    <rect x="723" y="240" width="24" height="40" rx="3" fill="#9A6F26" fill-opacity="0.32"/>
    <rect x="755" y="243" width="24" height="34" rx="3" fill="#9A6F26" fill-opacity="0.45"/>
    <rect x="787" y="246" width="24" height="28" rx="3" fill="#9A6F26" fill-opacity="0.58"/>
  </g>
  <text x="706" y="332" text-anchor="middle" font-family="${fontStack}" font-size="13" font-weight="600" fill="#123722">श्रेणीक्रम (Series) में सजे हज़ारों इलेक्ट्रोसाइट्स</text>

  <rect x="530" y="356" width="352" height="78" fill="#FBF9F4" stroke="#9A6F26" stroke-width="1"/>
  <text x="706" y="384" text-anchor="middle" font-family="${fontStack}" font-size="13.5" font-weight="700" fill="#7A5216">अलेसांद्रो वोल्टा (1800) की प्रेरणा</text>
  <text x="706" y="408" text-anchor="middle" font-family="${fontStack}" font-size="12.5" fill="#444640">बिजली वाली मछलियों की इसी परत-दर-परत संरचना से</text>
  <text x="706" y="425" text-anchor="middle" font-family="${fontStack}" font-size="12.5" fill="#444640">दुनिया की पहली बैटरी (Voltaic Pile) का जन्म हुआ।</text>
</svg>`;

    case 'waves-resonance':
      return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 540" width="960" height="540" role="img" aria-label="विद्युत-चुंबकीय स्पेक्ट्रम और मस्तिष्क तरंगें">
  <rect width="960" height="540" fill="#F6F1E6"/>
  <rect x="20" y="20" width="920" height="500" fill="none" stroke="#123722" stroke-width="1.2" opacity="0.35"/>
  <rect x="28" y="28" width="904" height="484" fill="none" stroke="#9A6F26" stroke-width="0.8" opacity="0.45"/>

  <text x="480" y="66" text-anchor="middle" font-family="${fontStack}" font-size="22" font-weight="700" fill="#123722">अदृश्य तरंगें और भीतर का अनुनाद</text>
  <text x="480" y="92" text-anchor="middle" font-family="${fontStack}" font-size="13.5" fill="#5C5B54">विद्युत-चुंबकीय स्पेक्ट्रम (बाहरी जगत) · मस्तिष्क तरंगें एवं नाद-साधना (आंतरिक जगत)</text>
  <line x1="200" y1="106" x2="760" y2="106" stroke="#9A6F26" stroke-width="1" opacity="0.5"/>

  <text x="72" y="138" font-family="${fontStack}" font-size="14.5" font-weight="700" fill="#123722">बाहरी जगत: विद्युत-चुंबकीय स्पेक्ट्रम</text>
  <rect x="72" y="152" width="816" height="68" fill="#FBF9F4" stroke="#123722" stroke-width="1" opacity="0.85"/>

  <path d="M84 186 Q130 156 176 186 T268 186 Q298 160 328 186 T388 186 Q408 162 428 186 T468 186 Q482 162 496 186 T524 186 Q534 162 544 186 T564 186 T584 186 T604 186 T620 186 T636 186 T652 186 T668 186 T680 186 T692 186 T704 186 T716 186 T728 186 T740 186 T750 186 T760 186 T770 186 T780 186 T790 186 T800 186 T810 186 T820 186 T830 186 T840 186 T850 186 T860 186 T870 186" fill="none" stroke="#123722" stroke-width="2"/>

  <rect x="520" y="152" width="38" height="68" fill="#9A6F26" fill-opacity="0.24"/>
  <line x1="520" y1="152" x2="520" y2="220" stroke="#9A6F26" stroke-width="1.5"/>
  <line x1="558" y1="152" x2="558" y2="220" stroke="#9A6F26" stroke-width="1.5"/>

  <text x="148" y="242" text-anchor="middle" font-family="${fontStack}" font-size="12" fill="#444640">रेडियो तरंगें</text>
  <text x="292" y="242" text-anchor="middle" font-family="${fontStack}" font-size="12" fill="#444640">माइक्रोवेव (Wi-Fi)</text>
  <text x="432" y="242" text-anchor="middle" font-family="${fontStack}" font-size="12" fill="#444640">अवरक्त (ऊष्मा)</text>
  <text x="539" y="242" text-anchor="middle" font-family="${fontStack}" font-size="12" font-weight="700" fill="#8C5F1C">दृश्य प्रकाश</text>
  <text x="646" y="242" text-anchor="middle" font-family="${fontStack}" font-size="12" fill="#444640">पराबैंगनी</text>
  <text x="742" y="242" text-anchor="middle" font-family="${fontStack}" font-size="12" fill="#444640">एक्स-रे</text>
  <text x="836" y="242" text-anchor="middle" font-family="${fontStack}" font-size="12" fill="#444640">गामा किरणें</text>

  <line x1="72" y1="266" x2="888" y2="266" stroke="#123722" stroke-width="0.9" opacity="0.2"/>

  <text x="72" y="298" font-family="${fontStack}" font-size="14.5" font-weight="700" fill="#123722">आंतरिक जगत: मन की फ़्रीक्वेंसी — शोर से एकाग्रता की यात्रा</text>

  <text x="72" y="340" font-family="${fontStack}" font-size="13.5" font-weight="600" fill="#5C5B54">बीटा तरंग (13–30 Hz)</text>
  <text x="72" y="358" font-family="${fontStack}" font-size="11.5" fill="#76756D">बिखरा विचार · तनाव · हलचल</text>
  <path d="M270 344 Q280 326 290 344 T310 344 T330 344 T350 344 T370 344 T390 344 T410 344 T430 344 T450 344 T470 344 T490 344 T510 344 T530 344 T550 344 T570 344 T590 344 T610 344 T630 344 T650 344" fill="none" stroke="#76756D" stroke-width="1.6"/>
  <text x="684" y="348" font-family="${fontStack}" font-size="12" fill="#76756D">रेडियो की खरखराहट जैसा शोर</text>

  <text x="72" y="402" font-family="${fontStack}" font-size="13.5" font-weight="600" fill="#123722">अल्फ़ा तरंग (8–12 Hz)</text>
  <text x="72" y="420" font-family="${fontStack}" font-size="11.5" fill="#5C5B54">शांत विश्राम · लयबद्ध श्वास</text>
  <path d="M270 406 Q290 384 310 406 T350 406 T390 406 T430 406 T470 406 T510 406 T550 406 T590 406 T630 406" fill="none" stroke="#123722" stroke-width="2.1"/>
  <text x="684" y="410" font-family="${fontStack}" font-size="12" fill="#123722">वेगस नर्व सक्रिय · मन स्थिर</text>

  <text x="72" y="464" font-family="${fontStack}" font-size="13.5" font-weight="700" fill="#8C5F1C">थीटा तरंग (4–8 Hz)</text>
  <text x="72" y="482" font-family="${fontStack}" font-size="11.5" fill="#5C5B54">गहन ध्यान · 'ॐ' का गुंजन</text>
  <path d="M270 468 Q305 442 340 468 T410 468 T480 468 T550 468 T620 468" fill="none" stroke="#9A6F26" stroke-width="2.5"/>
  <text x="684" y="472" font-family="${fontStack}" font-size="12" font-weight="600" fill="#8C5F1C">एक सुर में ट्यून हुआ मन</text>
</svg>`;

    case 'jyotirlinga-map':
      return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 540" width="960" height="540" role="img" aria-label="12 ज्योतिर्लिंग और पंचतत्व मानचित्र">
  <rect width="960" height="540" fill="#F6F1E6"/>
  <rect x="20" y="20" width="920" height="500" fill="none" stroke="#123722" stroke-width="1.2" opacity="0.35"/>
  <rect x="28" y="28" width="904" height="484" fill="none" stroke="#9A6F26" stroke-width="0.8" opacity="0.45"/>

  <text x="480" y="64" text-anchor="middle" font-family="${fontStack}" font-size="22" font-weight="700" fill="#123722">12 ज्योतिर्लिंग — भारत का भौगोलिक और पंचतत्व सूत्र</text>
  <text x="480" y="89" text-anchor="middle" font-family="${fontStack}" font-size="13" fill="#5C5B54">हिमालय से महासागर तक प्रकृति के सभी रूप · प्राचीन उज्जैन मध्य-रेखा (23.18° उ.)</text>
  <line x1="190" y1="102" x2="770" y2="102" stroke="#9A6F26" stroke-width="1" opacity="0.5"/>

  <path d="M268 128 L318 134 L346 164 L362 198 L428 214 L478 210 L495 234 L452 256 L422 250 L402 288 L372 344 L344 402 L318 468 L298 482 L284 446 L266 382 L246 322 L212 290 L176 286 L166 254 L208 242 L202 212 L238 176 L246 146 Z" fill="#EFE9DC" stroke="#123722" stroke-width="1.6"/>

  <line x1="110" y1="264" x2="520" y2="264" stroke="#9A6F26" stroke-width="1.3" stroke-dasharray="6 4"/>
  <text x="112" y="255" font-family="${fontStack}" font-size="11.5" font-weight="600" fill="#8C5F1C">कर्क रेखा (≈23.4° उ.)</text>

  <line x1="274" y1="122" x2="274" y2="492" stroke="#123722" stroke-width="1" stroke-dasharray="3 4" opacity="0.5"/>
  <text x="280" y="490" font-family="${fontStack}" font-size="11" fill="#123722">प्राचीन उज्जैन देशांतर</text>

  <circle cx="298" cy="176" r="5" fill="#123722"/>
  <text x="309" y="179" font-family="${fontStack}" font-size="11.5" font-weight="600" fill="#123722">1. केदारनाथ (हिमालय)</text>

  <circle cx="362" cy="236" r="5" fill="#123722"/>
  <text x="372" y="238" font-family="${fontStack}" font-size="11.5" font-weight="600" fill="#123722">2. काशी विश्वनाथ (गंगा)</text>

  <circle cx="408" cy="252" r="4.5" fill="#123722"/>
  <text x="418" y="257" font-family="${fontStack}" font-size="11" fill="#123722">3. वैद्यनाथ</text>

  <circle cx="274" cy="264" r="6" fill="#9A6F26" stroke="#123722" stroke-width="1.5"/>
  <text x="284" y="279" font-family="${fontStack}" font-size="11.5" font-weight="700" fill="#7A5216">4. महाकालेश्वर (उज्जैन)</text>

  <circle cx="272" cy="288" r="4.5" fill="#123722"/>
  <text x="282" y="294" font-family="${fontStack}" font-size="11" fill="#123722">5. ओंकारेश्वर (नर्मदा)</text>

  <circle cx="174" cy="272" r="4.5" fill="#123722"/>
  <text x="104" y="276" font-family="${fontStack}" font-size="11" fill="#123722">6. नागेश्वर</text>

  <circle cx="192" cy="292" r="5" fill="#123722"/>
  <text x="86" y="302" font-family="${fontStack}" font-size="11.5" font-weight="600" fill="#123722">7. सोमनाथ (अरब सागर)</text>

  <circle cx="238" cy="316" r="4.5" fill="#123722"/>
  <text x="128" y="324" font-family="${fontStack}" font-size="11" fill="#123722">8. त्र्यंबकेश्वर</text>

  <circle cx="268" cy="324" r="4.5" fill="#123722"/>
  <text x="278" y="328" font-family="${fontStack}" font-size="11" fill="#123722">9. घृष्णेश्वर (दक्कन)</text>

  <circle cx="242" cy="340" r="4.5" fill="#123722"/>
  <text x="128" y="348" font-family="${fontStack}" font-size="11" fill="#123722">10. भीमाशंकर</text>

  <circle cx="314" cy="378" r="4.5" fill="#123722"/>
  <text x="325" y="382" font-family="${fontStack}" font-size="11" fill="#123722">11. मल्लिकार्जुन (कृष्णा)</text>

  <circle cx="318" cy="462" r="5.5" fill="#123722"/>
  <text x="329" y="466" font-family="${fontStack}" font-size="11.5" font-weight="600" fill="#123722">12. रामेश्वरम (हिंद महासागर)</text>

  <rect x="556" y="130" width="340" height="352" fill="#FBF9F4" stroke="#123722" stroke-width="1" opacity="0.9"/>
  <text x="726" y="162" text-anchor="middle" font-family="${fontStack}" font-size="15.5" font-weight="700" fill="#123722">प्रकृति के पाँच महाभूत एवं विज्ञान</text>
  <line x1="586" y1="176" x2="866" y2="176" stroke="#9A6F26" stroke-width="0.9" opacity="0.5"/>

  <text x="582" y="208" font-family="${fontStack}" font-size="13.5" font-weight="700" fill="#123722">पृथ्वी ·</text>
  <text x="642" y="208" font-family="${fontStack}" font-size="12.5" fill="#444640">हिमालय, सह्याद्रि व दक्कन के पठार</text>

  <text x="582" y="242" font-family="${fontStack}" font-size="13.5" font-weight="700" fill="#123722">जल ·</text>
  <text x="642" y="242" font-family="${fontStack}" font-size="12.5" fill="#444640">गंगा, नर्मदा, गोदावरी व महासागर</text>

  <text x="582" y="276" font-family="${fontStack}" font-size="13.5" font-weight="700" fill="#123722">अग्नि ·</text>
  <text x="642" y="276" font-family="${fontStack}" font-size="12.5" fill="#444640">दक्कन का प्राचीन ज्वालामुखी लावा</text>

  <text x="582" y="310" font-family="${fontStack}" font-size="13.5" font-weight="700" fill="#123722">वायु ·</text>
  <text x="642" y="310" font-family="${fontStack}" font-size="12.5" fill="#444640">उच्च हिमालयी व तटीय पवन धाराएँ</text>

  <text x="582" y="344" font-family="${fontStack}" font-size="13.5" font-weight="700" fill="#123722">आकाश ·</text>
  <text x="642" y="344" font-family="${fontStack}" font-size="12.5" fill="#444640">उज्जैन की खगोल वेधशाला व काल-गणना</text>

  <line x1="586" y1="370" x2="866" y2="370" stroke="#123722" stroke-width="0.8" opacity="0.25"/>
  <text x="726" y="400" text-anchor="middle" font-family="${fontStack}" font-size="13.5" font-weight="700" fill="#8C5F1C">गर्भगृह का ध्वनि-विज्ञान (Acoustics)</text>
  <text x="726" y="424" text-anchor="middle" font-family="${fontStack}" font-size="12" fill="#444640">मोटी पत्थर की दीवारें बाहरी शोर रोकती हैं और</text>
  <text x="726" y="444" text-anchor="middle" font-family="${fontStack}" font-size="12" fill="#444640">भीतर 'ॐ' के अनुनाद (Resonance) को गहरा करती हैं।</text>
</svg>`;

    case 'shiva-coexistence':
      return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 540" width="960" height="540" role="img" aria-label="शिव परिवार का सह-अस्तित्व चक्र">
  <rect width="960" height="540" fill="#F6F1E6"/>
  <rect x="20" y="20" width="920" height="500" fill="none" stroke="#123722" stroke-width="1.2" opacity="0.35"/>
  <rect x="28" y="28" width="904" height="484" fill="none" stroke="#9A6F26" stroke-width="0.8" opacity="0.45"/>

  <text x="480" y="64" text-anchor="middle" font-family="${fontStack}" font-size="22" font-weight="700" fill="#123722">शिव परिवार — सह-अस्तित्व और संयम का पारिस्थितिक नक़्शा</text>
  <text x="480" y="89" text-anchor="middle" font-family="${fontStack}" font-size="13" fill="#5C5B54">जन्मजात विपरीत ताक़तें एक ही आँगन में — क्योंकि हर कोई अपनी सीमा में स्थिर है</text>
  <line x1="200" y1="102" x2="760" y2="102" stroke="#9A6F26" stroke-width="1" opacity="0.5"/>

  <circle cx="480" cy="306" r="168" fill="none" stroke="#9A6F26" stroke-width="1.4" stroke-dasharray="5 5"/>
  <circle cx="480" cy="306" r="118" fill="#EFE9DC" fill-opacity="0.55" stroke="#123722" stroke-width="1.2"/>

  <circle cx="480" cy="306" r="64" fill="#123722"/>
  <text x="480" y="299" text-anchor="middle" font-family="${fontStack}" font-size="19" font-weight="700" fill="#F7F3EA">संतुलन</text>
  <text x="480" y="324" text-anchor="middle" font-family="${fontStack}" font-size="13" fill="#E3CE9E">संयम एवं सीमा</text>

  <rect x="330" y="122" width="300" height="44" fill="#FBF9F4" stroke="#9A6F26" stroke-width="1.2"/>
  <text x="480" y="149" text-anchor="middle" font-family="${fontStack}" font-size="13.5" font-weight="700" fill="#123722">तृतीय नेत्र की अग्नि  ⇄  जटाओं की गंगा</text>

  <rect x="66" y="274" width="218" height="64" fill="#FBF9F4" stroke="#123722" stroke-width="1.2"/>
  <text x="175" y="301" text-anchor="middle" font-family="${fontStack}" font-size="14" font-weight="700" fill="#123722">सिंह  ⇄  नंदी (बैल)</text>
  <text x="175" y="324" text-anchor="middle" font-family="${fontStack}" font-size="12" fill="#5C5B54">पार्वती और शिव के वाहन</text>
  <line x1="284" y1="306" x2="362" y2="306" stroke="#123722" stroke-width="1.2"/>

  <rect x="676" y="274" width="218" height="64" fill="#FBF9F4" stroke="#123722" stroke-width="1.2"/>
  <text x="785" y="301" text-anchor="middle" font-family="${fontStack}" font-size="14" font-weight="700" fill="#123722">मोर ⇄ सर्प ⇄ मूषक</text>
  <text x="785" y="324" text-anchor="middle" font-family="${fontStack}" font-size="12" fill="#5C5B54">कार्तिकेय, शिव व गणेश के संग</text>
  <line x1="598" y1="306" x2="676" y2="306" stroke="#123722" stroke-width="1.2"/>

  <rect x="210" y="452" width="540" height="44" fill="#FBF9F4" stroke="#9A6F26" stroke-width="1.2"/>
  <text x="480" y="479" text-anchor="middle" font-family="${fontStack}" font-size="13.5" font-weight="600" fill="#7A5216">इकोसिस्टम का नियम: शिकारी और शिकार — दोनों का अस्तित्व एक-दूसरे की सीमा पर टिका है।</text>
</svg>`;
  }
}

interface ArchivalPlateProps {
  plateId: ArchivalPlateId;
  lang?: BookLanguage;
  className?: string;
}

export function ArchivalPlate({ plateId, lang = 'hi', className = '' }: ArchivalPlateProps) {
  const svgMarkup = getArchivalPlateSvg(plateId, lang);
  const dataUri = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svgMarkup)}`;
  return (
    <img
      src={dataUri}
      alt={plateId}
      className={`w-full h-auto block select-none ${className}`}
      referrerPolicy="no-referrer"
    />
  );
}
