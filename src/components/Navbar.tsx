import { useRef } from 'react';
import { Globe, List, ShoppingBag, X } from '@phosphor-icons/react';
import { useStore } from '../context/StoreContext';
import { getCopy } from '../data/i18n';

function WiseldWordmark() {
  return (
    <svg
      viewBox="0 0 144 26"
      className="h-[19px] sm:h-[22px] w-auto"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Geometric orange industrial W-chassis emblem */}
      <path
        d="M2 4H6.4L9.6 16.2L13.1 6.5H16.9L20.4 16.2L23.6 4H28L22.5 22H18.4L15 12.6L11.6 22H7.5L2 4Z"
        fill="#FF4D00"
      />
      <rect x="2" y="23.5" width="26" height="2" fill="#FF4D00" fillOpacity="0.45" />
      {/* Geometric WISELD wordmark */}
      <text
        x="36"
        y="19.5"
        fill="#F4F5F7"
        fontFamily="Space Grotesk, system-ui, sans-serif"
        fontSize="18"
        fontWeight="700"
        letterSpacing="2.4"
      >
        WISELD
      </text>
    </svg>
  );
}

export function Navbar() {
  const { lang, toggleLang, totalCount, openCart } = useStore();
  const copy = getCopy(lang);
  const mobileDialogRef = useRef<HTMLDialogElement | null>(null);
  const backdropPressRef = useRef(false);

  const navLinks = [
    { href: '#models', label: copy.nav.models },
    { href: '#engineering', label: copy.nav.engineering },
    { href: '#cockpit', label: copy.nav.cockpit },
    { href: '#accessories', label: copy.nav.accessories },
    { href: '#support', label: copy.nav.support },
  ];

  const openMobileNav = () => {
    const dialog = mobileDialogRef.current;
    if (dialog && !dialog.open) {
      dialog.showModal();
    }
  };

  const closeMobileNav = () => {
    const dialog = mobileDialogRef.current;
    if (dialog && dialog.open) {
      dialog.close();
    }
  };

  const handleMobileBackdropDown = (e: React.PointerEvent<HTMLDialogElement>) => {
    if ('closedBy' in HTMLDialogElement.prototype) return;
    backdropPressRef.current = e.target === mobileDialogRef.current;
  };

  const handleMobileBackdropUp = (e: React.PointerEvent<HTMLDialogElement>) => {
    if ('closedBy' in HTMLDialogElement.prototype) return;
    if (backdropPressRef.current && e.target === mobileDialogRef.current) {
      closeMobileNav();
    }
    backdropPressRef.current = false;
  };

  return (
    <>
      <header className="sticky top-0 z-40 h-[68px] w-full bg-[#0A0B0D]/90 backdrop-blur-md border-b border-white/[0.08]">
        <div className="max-w-7xl mx-auto h-full px-4 sm:px-8 flex items-center justify-between gap-2 sm:gap-4">
          <a
            href="#"
            aria-label="WISELD"
            className="inline-flex items-center shrink-0 focus-visible:outline-2 focus-visible:outline-[#FF4D00] rounded-sm"
          >
            <WiseldWordmark />
          </a>

          <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-7">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-[#A6ACB8] hover:text-[#F4F5F7] transition-colors whitespace-nowrap"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
            <button
              type="button"
              onClick={toggleLang}
              aria-label={lang === 'en' ? 'Switch language to Chinese' : '切换语言为英文'}
              className="btn-tactile inline-flex items-center gap-1.5 h-9 px-2 sm:px-3 rounded-lg bg-[#121418] border border-white/[0.1] hover:border-white/[0.22] text-xs font-mono-tech tracking-wide text-[#A6ACB8] cursor-pointer whitespace-nowrap"
            >
              <Globe size={15} weight="regular" className="text-[#FF4D00] shrink-0" aria-hidden="true" />
              <span className={lang === 'en' ? 'text-[#F4F5F7] font-semibold' : 'text-[#7C8391]'}>
                EN
              </span>
              <span className="text-white/20">/</span>
              <span className={lang === 'zh' ? 'text-[#F4F5F7] font-semibold' : 'text-[#7C8391]'}>
                中文
              </span>
            </button>

            <button
              type="button"
              onClick={openCart}
              aria-label={`${copy.nav.cart} (${totalCount})`}
              className="btn-tactile inline-flex items-center gap-1.5 sm:gap-2 h-9 px-2.5 sm:px-3.5 rounded-lg bg-[#121418] border border-white/[0.1] hover:border-white/[0.22] text-sm font-medium text-[#F4F5F7] cursor-pointer whitespace-nowrap"
            >
              <ShoppingBag size={17} weight="regular" className="text-[#F4F5F7] shrink-0" aria-hidden="true" />
              <span className="hidden sm:inline">{copy.nav.cart}</span>
              <span
                className={`inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-md font-mono-tech text-[11px] font-semibold tabular-nums transition-colors ${
                  totalCount > 0
                    ? 'bg-[#FF4D00] text-white'
                    : 'bg-[#1A1D24] text-[#A6ACB8]'
                }`}
              >
                {totalCount}
              </span>
            </button>

            <button
              type="button"
              onClick={openMobileNav}
              aria-label={copy.nav.menuOpen}
              className="lg:hidden btn-tactile inline-flex items-center justify-center w-9 h-9 rounded-lg bg-[#121418] border border-white/[0.1] hover:border-white/[0.22] text-[#F4F5F7] cursor-pointer"
            >
              <List size={20} weight="bold" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <dialog
        ref={mobileDialogRef}
        className="mobile-nav-dialog"
        aria-labelledby="mobile-nav-title"
        {...({ closedby: 'any' } as Record<string, string>)}
        onPointerDown={handleMobileBackdropDown}
        onPointerUp={handleMobileBackdropUp}
      >
        <div className="flex flex-col h-full w-full px-6 py-5">
          <div className="flex items-center justify-between pb-5 border-b border-white/[0.08]">
            <div className="flex items-center gap-2">
              <WiseldWordmark />
              <span id="mobile-nav-title" className="sr-only">
                WISELD Navigation
              </span>
            </div>
            <button
              type="button"
              onClick={closeMobileNav}
              aria-label={copy.nav.menuClose}
              className="btn-tactile inline-flex items-center justify-center w-10 h-10 rounded-lg bg-[#121418] border border-white/[0.1] text-[#F4F5F7] cursor-pointer"
            >
              <X size={20} weight="bold" aria-hidden="true" />
            </button>
          </div>

          <nav aria-label="Mobile navigation" className="flex-1 flex flex-col justify-center gap-2 py-8">
            {navLinks.map((link, idx) => (
              <a
                key={link.href}
                href={link.href}
                onClick={closeMobileNav}
                className="flex items-baseline justify-between py-3.5 border-b border-white/[0.06] text-2xl font-display font-semibold text-[#F4F5F7] hover:text-[#FF4D00] transition-colors"
              >
                <span>{link.label}</span>
                <span className="font-mono-tech text-xs text-[#7C8391]">
                  0{idx + 1}
                </span>
              </a>
            ))}
          </nav>

          <div className="pt-4 border-t border-white/[0.08] flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={toggleLang}
              className="btn-tactile flex-1 inline-flex items-center justify-center gap-2 h-11 rounded-lg bg-[#121418] border border-white/[0.1] text-sm font-mono-tech text-[#F4F5F7] cursor-pointer"
            >
              <Globe size={16} className="text-[#FF4D00]" aria-hidden="true" />
              <span>{lang === 'en' ? 'Switch to 中文' : 'Switch to EN'}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                closeMobileNav();
                openCart();
              }}
              className="btn-tactile flex-1 inline-flex items-center justify-center gap-2 h-11 rounded-lg bg-[#FF4D00] text-sm font-semibold text-white cursor-pointer"
            >
              <ShoppingBag size={17} aria-hidden="true" />
              <span>
                {copy.nav.cart} ({totalCount})
              </span>
            </button>
          </div>
        </div>
      </dialog>
    </>
  );
}
