"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { useLanguage } from "@/lib/i18n/LanguageProvider";

export default function Hero() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");

  const { direction, t } = useLanguage();

  function handleSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const query = searchQuery.trim();

    if (!query) return;

    router.push(`/search?q=${encodeURIComponent(query)}`);
  }

  return (
    <section
      id="home"
      dir={direction}
      className="bg-[#14243b] text-white overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-5 py-20 lg:py-28 grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <div className="inline-flex items-center gap-3 border border-white/15 bg-white/5 rounded-full px-5 py-3 text-sm mb-8">
            <span className="text-orange-400">●</span>
            {t("hero.badge")}
          </div>

          <h1 className="text-5xl md:text-7xl font-extrabold leading-tight">
            {t("hero.titleFirst")}
            <span className="block text-orange-400 mt-3">
              {t("hero.titleSecond")}
            </span>
          </h1>

          <p className="text-slate-300 text-lg leading-9 max-w-xl mt-8">
            {t("hero.description")}
          </p>

          <form
            onSubmit={handleSearch}
            className="mt-8 bg-white rounded-2xl p-2 flex items-center gap-2 max-w-xl shadow-lg"
          >
            <span className="text-2xl text-slate-400 pr-3">⌕</span>

            <input
              type="search"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder={t("hero.searchPlaceholder")}
              className="flex-1 min-w-0 py-3 text-sm text-slate-800 outline-none bg-transparent"
              aria-label={t("hero.searchAria")}
            />

            <button
              type="submit"
              disabled={!searchQuery.trim()}
              className="bg-orange-500 hover:bg-orange-600 disabled:bg-orange-300 text-white px-5 sm:px-7 py-4 rounded-xl font-bold transition"
            >
              {t("hero.searchButton")}
            </button>
          </form>

          <div className="flex flex-wrap gap-4 mt-7">
            <a
              href="#products"
              className="bg-orange-500 hover:bg-orange-600 text-white px-7 py-4 rounded-xl font-semibold transition"
            >
              {t("hero.discoverProducts")}
            </a>

            <a
              href="#stores"
              className="border border-white/20 hover:bg-white/5 px-7 py-4 rounded-xl font-semibold transition"
            >
              {t("hero.browseStores")}
            </a>
          </div>

          <div className="flex flex-wrap gap-8 mt-14 border-t border-white/10 pt-8">
            <div>
              <p className="text-xl font-bold">{t("hero.multipleStores")}</p>
              <p className="text-slate-400 text-sm mt-2">
                {t("hero.discoverTraders")}
              </p>
            </div>

            <div>
              <p className="text-xl font-bold">{t("hero.variedProducts")}</p>
              <p className="text-slate-400 text-sm mt-2">
                {t("hero.wholesaleOptions")}
              </p>
            </div>

            <div>
              <p className="text-xl font-bold">عربي + Türkçe</p>
              <p className="text-slate-400 text-sm mt-2">
                {t("hero.bilingualPlatform")}
              </p>
            </div>
          </div>
        </div>

        <div className="relative">
          <div className="rounded-[32px] border border-white/10 bg-white/5 p-4">
            <div className="rounded-[24px] bg-gradient-to-br from-slate-700 to-slate-900 min-h-[420px] flex flex-col justify-between p-8">
              <div className="flex justify-between items-start">
                <div className="bg-orange-500 text-white rounded-2xl px-4 py-2 text-sm">
                  QATEM MARKET
                </div>
                <div className="text-4xl">🏪</div>
              </div>

              <div>
                <p className="text-slate-300 mb-3">
                  {t("hero.discoverMarket")}
                </p>

                <h2 className="text-3xl md:text-4xl font-bold leading-relaxed">
                  {t("hero.products")}
                  <span className="text-orange-400">{t("hero.traders")}</span>
                  <br />
                  {t("hero.newOpportunities")}
                </h2>
              </div>

              <div className="grid grid-cols-3 gap-3 mt-8">
                <div className="bg-white/10 rounded-2xl p-4 text-center">
                  <span className="text-3xl">👕</span>
                  <p className="text-sm mt-3">{t("category.clothing")}</p>
                </div>

                <div className="bg-white/10 rounded-2xl p-4 text-center">
                  <span className="text-3xl">🎒</span>
                  <p className="text-sm mt-3">{t("category.bags")}</p>
                </div>

                <div className="bg-white/10 rounded-2xl p-4 text-center">
                  <span className="text-3xl">📦</span>
                  <p className="text-sm mt-3">{t("hero.wholesaleOptions")}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="absolute -bottom-5 -left-5 bg-orange-500 rounded-2xl px-6 py-4 shadow-xl">
            <p className="font-bold">{t("hero.singleMarket")}</p>
            <p className="text-sm text-orange-100">
              {t("hero.diverseOptions")}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
