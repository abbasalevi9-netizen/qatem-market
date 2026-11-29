"use client";

import { useState } from "react";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import MerchantDashboardButton from "@/components/MerchantDashboardButton";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const { language, direction, toggleLanguage, t } = useLanguage();
  const isArabic = language === "ar";

  const links = [
    { label: t("nav.home"), href: "#home" },
    { label: t("nav.products"), href: "#products" },
    { label: t("nav.stores"), href: "#stores" },
    { label: t("nav.categories"), href: "#categories" },
    { label: t("nav.broker"), href: "#broker" },
  ];

  function handleLanguageChange() {
    toggleLanguage();
    setMenuOpen(false);
  }

  const languageLabel = isArabic
    ? t("nav.switchToTurkish")
    : t("nav.switchToArabic");

  return (
    <header
      dir={direction}
      className="sticky top-0 z-50 bg-white border-b border-slate-100"
    >
      <div className="max-w-7xl mx-auto px-5 h-20 flex items-center justify-between">
        {/* Logo */}
        <a href="/" className="flex items-center gap-3">
          <div className="bg-[#14243b] text-white w-12 h-12 rounded-xl flex items-center justify-center font-bold text-xl">
            Q
          </div>

          <div>
            <div className="font-extrabold tracking-widest text-lg">QATEM</div>
            <div className="text-[10px] text-slate-400 tracking-[4px]">
              MARKET
            </div>
          </div>
        </a>

        {/* Desktop navigation */}
        <nav className="hidden lg:flex items-center gap-8 text-sm font-medium text-slate-600">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="nav-link">
              {link.label}
            </a>
          ))}
        </nav>

        {/* Desktop actions */}
        <div className="hidden md:flex items-center gap-3">
          <button
            type="button"
            onClick={handleLanguageChange}
            className="border border-slate-200 rounded-xl px-4 py-3 text-sm font-medium hover:bg-slate-50 transition"
          >
            {languageLabel}
          </button>

          <MerchantDashboardButton />
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          className="lg:hidden w-11 h-11 rounded-xl bg-[#14243b] text-white text-xl"
          aria-label={isArabic ? "فتح القائمة" : "Menüyü aç"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? "×" : "☰"}
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div
          dir={direction}
          className="lg:hidden bg-white border-t border-slate-100 px-5 py-5"
        >
          <nav className="flex flex-col gap-5 text-sm font-medium text-slate-600">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="hover:text-orange-500 transition"
              >
                {link.label}
              </a>
            ))}

            <button
              type="button"
              onClick={handleLanguageChange}
              className="text-right py-2 text-orange-600 font-bold"
            >
              {languageLabel}
            </button>

            <MerchantDashboardButton onNavigate={() => setMenuOpen(false)} />
          </nav>
        </div>
      )}
    </header>
  );
}
