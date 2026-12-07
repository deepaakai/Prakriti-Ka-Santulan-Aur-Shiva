import { Menu, X } from 'lucide-react';
import type { AppView, BookLanguage } from '../types/book';
import { BOOK_META } from '../data/illustrations';
import { UI_STRINGS } from '../data/i18n';

interface TopBarProps {
  lang: BookLanguage;
  activeView: AppView;
  onChangeView: (view: AppView) => void;
  onOpenExport: () => void;
  mobileMenuOpen: boolean;
  onToggleMobileMenu: () => void;
}

export function TopBar({
  lang,
  activeView,
  onChangeView,
  onOpenExport,
  mobileMenuOpen,
  onToggleMobileMenu,
}: TopBarProps) {
  const ui = UI_STRINGS[lang];
  const meta = BOOK_META[lang];
  const displayFont = lang === 'en' ? 'font-display-en text-xl sm:text-2xl' : 'font-display-hi text-lg sm:text-xl';

  const navItems: { id: AppView; label: string }[] = [
    { id: 'reader', label: ui.nav.reader },
    { id: 'kindle', label: ui.nav.kindle },
    { id: 'gallery', label: ui.nav.gallery },
    { id: 'guide', label: ui.nav.guide },
  ];

  return (
    <header className="no-print sticky top-0 z-40 bg-[#F7F3EA]/95 backdrop-blur-sm border-b border-[#DDD4C3]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 h-14 sm:h-16 flex items-center justify-between gap-4 lg:gap-8">
        {/* Zone 1: Brand Title (single text element) */}
        <button
          type="button"
          onClick={() => onChangeView('reader')}
          className={`${displayFont} font-bold tracking-tight text-[#123722] whitespace-nowrap shrink-0 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#123722] cursor-pointer`}
        >
          {meta.title}
        </button>

        {/* Zone 2: Clean Typography Navigation Links */}
        <nav
          aria-label={ui.nav.mainNavAria}
          className="hidden md:flex items-center gap-6 lg:gap-8 text-sm font-medium text-[#54574F]"
        >
          {navItems.map((item) => {
            const isActive = activeView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onChangeView(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`py-1.5 whitespace-nowrap shrink-0 transition-colors duration-150 border-b-2 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#123722] ${
                  isActive
                    ? 'text-[#123722] border-[#123722] font-semibold'
                    : 'border-transparent hover:text-[#123722] hover:border-[#9A6F26]/50'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action (+ compact mobile nav toggle) */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenExport}
            className="px-4 py-2 text-xs sm:text-sm font-medium text-[#F7F3EA] bg-[#123722] hover:bg-[#0C2717] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#123722]"
          >
            {ui.nav.exportCta}
          </button>

          <button
            type="button"
            onClick={onToggleMobileMenu}
            aria-label={mobileMenuOpen ? ui.nav.closeMenuAria : ui.nav.openMenuAria}
            aria-expanded={mobileMenuOpen}
            className="md:hidden p-2 text-[#123722] hover:bg-[#EFE9DC] rounded-md transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label={ui.nav.mobileNavAria}
          className="md:hidden border-t border-[#DDD4C3] bg-[#FBF9F4] px-4 py-3 flex flex-wrap items-center gap-2"
        >
          {navItems.map((item) => {
            const isActive = activeView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  onChangeView(item.id);
                  onToggleMobileMenu();
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`px-3 py-2 text-sm rounded-md whitespace-nowrap transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#123722] text-[#F7F3EA] font-medium'
                    : 'text-[#3C403A] hover:bg-[#EFE9DC]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>
      )}
    </header>
  );
}
