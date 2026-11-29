"use client";

import { useLanguage } from "@/lib/i18n/LanguageProvider";

export default function Footer() {
  const { direction, t } = useLanguage();

  return (
    <footer id="contact" dir={direction} className="bg-[#0c1728] text-white">
      <div className="max-w-7xl mx-auto px-5 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Logo and Description */}
          <div>
            <div className="flex items-center gap-3">
              <div className="bg-white text-[#14243b] w-12 h-12 rounded-xl flex items-center justify-center font-bold text-xl">
                Q
              </div>

              <div>
                <div className="font-extrabold tracking-widest text-lg">
                  QATEM
                </div>
                <div className="text-[10px] text-slate-400 tracking-[4px]">
                  MARKET
                </div>
              </div>
            </div>

            <p className="text-slate-400 text-sm leading-8 mt-6">
              {t("footer.description")}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold mb-6">{t("footer.quickLinks")}</h3>

            <ul className="space-y-4 text-sm text-slate-400">
              <li>
                <a href="#home" className="footer-link">
                  {t("nav.home")}
                </a>
              </li>

              <li>
                <a href="#products" className="footer-link">
                  {t("nav.products")}
                </a>
              </li>

              <li>
                <a href="#stores" className="footer-link">
                  {t("nav.stores")}
                </a>
              </li>

              <li>
                <a href="#categories" className="footer-link">
                  {t("nav.categories")}
                </a>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-bold mb-6">{t("footer.services")}</h3>

            <ul className="space-y-4 text-sm text-slate-400">
              <li>
                <a href="#broker" className="footer-link">
                  {t("nav.broker")}
                </a>
              </li>

              <li>
                <a href="#products" className="footer-link">
                  {t("footer.discoverProducts")}
                </a>
              </li>

              <li>
                <a href="#stores" className="footer-link">
                  {t("footer.discoverStores")}
                </a>
              </li>

              <li>
                <a href="/merchant/register" className="footer-link">
                  {t("nav.registerStore")}
                </a>
              </li>
            </ul>
          </div>

          {/* Merchants */}
          <div id="merchant">
            <h3 className="font-bold mb-6">{t("footer.merchants")}</h3>

            <p className="text-slate-400 text-sm leading-7">
              {t("footer.merchantDescription")}
            </p>

            <a
              href="/merchant/register"
              className="inline-block bg-orange-500 hover:bg-orange-600 text-white px-5 py-3 rounded-xl text-sm font-semibold mt-5 transition"
            >
              {t("footer.registerStore")}
            </a>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-white/10 mt-14 pt-8 flex flex-col md:flex-row justify-between gap-4 text-sm text-slate-500">
          <p>© 2026 QATEM MARKET. {t("footer.copyright")}</p>

          <p>{t("footer.tagline")}</p>
        </div>
      </div>
    </footer>
  );
}
