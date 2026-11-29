"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase/client";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { translateCategory } from "@/lib/i18n/translations";

type Store = {
  id: string;
  store_name: string;
  category: string;
  city: string;
  created_at: string;
};

const categoryIcons: Record<string, string> = {
  الملابس: "👕",
  الحقائب: "🎒",
  الأحذية: "👟",
  الإكسسوارات: "⌚",
  المنزل: "🏠",
  الإلكترونيات: "📱",
  "العناية والتجميل": "🧴",
  "منتجات متنوعة": "📦",
};

function getErrorDetails(error: unknown) {
  if (error && typeof error === "object") {
    const value = error as Record<string, unknown>;

    return {
      name: value.name,
      message: value.message,
      code: value.code,
      details: value.details,
      hint: value.hint,
      status: value.status,
      statusText: value.statusText,
    };
  }

  return { message: String(error) };
}

export default function Stores() {
  const { language, direction, t } = useLanguage();

  const [stores, setStores] = useState<Store[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    let active = true;

    async function loadStores() {
      setLoading(true);
      setError(false);

      try {
        const { data, error: storesError } = await supabase
          .from("merchant_applications")
          .select("id, store_name, category, city, created_at")
          .eq("status", "approved")
          .order("created_at", { ascending: false });

        if (!active) return;

        if (storesError) {
          console.error(
            "Stores loading error details:",
            getErrorDetails(storesError),
            storesError,
          );
          setError(true);
          return;
        }

        setStores((data || []) as Store[]);
      } catch (error) {
        if (active) {
          console.error(
            "Stores loading unexpected error:",
            getErrorDetails(error),
            error,
          );
          setError(true);
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    void loadStores();

    return () => {
      active = false;
    };
  }, []);

  return (
    <section
      id="stores"
      dir={direction}
      className="section-padding bg-slate-50"
    >
      <div className="max-w-7xl mx-auto px-5">
        <div className="section-heading">
          <div>
            <span className="section-label">{t("stores.sectionLabel")}</span>

            <h2 className="section-title">{t("stores.title")}</h2>

            <p className="section-description">{t("stores.description")}</p>
          </div>

          <a
            href="/merchant/register"
            className="text-orange-600 font-semibold hover:text-orange-700 transition"
          >
            {t("stores.register")}
          </a>
        </div>

        {loading ? (
          <div className="bg-white rounded-2xl p-12 text-center text-slate-500">
            {t("stores.loading")}
          </div>
        ) : error ? (
          <div className="bg-white border border-red-100 rounded-2xl p-10 text-center">
            <p className="text-red-600 font-semibold">
              {t("stores.loadError")}
            </p>

            <button
              type="button"
              onClick={() => window.location.reload()}
              className="mt-4 text-orange-600 font-semibold"
            >
              {t("stores.retry")}
            </button>
          </div>
        ) : stores.length === 0 ? (
          <div className="bg-white border border-slate-100 rounded-2xl p-12 text-center">
            <div className="text-5xl mb-4">🏪</div>

            <h3 className="font-bold text-xl text-[#14243b]">
              {t("stores.emptyTitle")}
            </h3>

            <p className="text-slate-500 mt-3">
              {t("stores.emptyDescription")}
            </p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {stores.map((store) => (
              <a
                key={store.id}
                href={`/stores/${store.id}`}
                aria-label={t("stores.ariaVisit", {
                  name: store.store_name,
                })}
                className="group block bg-white rounded-3xl border border-slate-100 overflow-hidden hover:shadow-xl hover:-translate-y-1 transition duration-300 focus:outline-none focus:ring-2 focus:ring-orange-500"
              >
                <div className="bg-gradient-to-br from-[#14243b] to-slate-700 p-7">
                  <div className="flex justify-between items-center">
                    <div className="w-20 h-20 bg-white/10 border border-white/10 rounded-2xl flex items-center justify-center text-5xl group-hover:scale-110 transition duration-300">
                      {categoryIcons[store.category] || "🏬"}
                    </div>

                    <span className="bg-green-500/20 text-green-300 text-xs px-3 py-2 rounded-full">
                      {t("stores.approved")}
                    </span>
                  </div>

                  <h3 className="text-white text-xl font-bold mt-6">
                    {store.store_name}
                  </h3>

                  <p className="text-slate-300 text-sm mt-2">
                    {translateCategory(language, store.category)}
                  </p>
                </div>

                <div className="p-6">
                  <div className="flex items-center gap-2 text-sm text-slate-500">
                    <span>📍</span>
                    <span>{store.city}</span>
                  </div>

                  <div className="border-t border-slate-100 mt-5 pt-5 flex items-center justify-between gap-3">
                    <span className="text-sm text-slate-500">
                      {t("stores.discoverProducts")}
                    </span>

                    <span className="bg-orange-50 text-orange-600 px-4 py-2 rounded-xl text-sm font-bold group-hover:bg-orange-500 group-hover:text-white transition">
                      {t("stores.visit")}
                    </span>
                  </div>
                </div>
              </a>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
