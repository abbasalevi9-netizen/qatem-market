"use client";

import { Suspense, useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { supabase } from "@/lib/supabase/client";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { translateCategory } from "@/lib/i18n/translations";

type Store = {
  id: string;
  store_name: string;
  category: string;
  city: string;
  phone: string;
  created_at: string;
};

type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
  currency: "TRY" | "USD" | "EUR";
  stock: number;
  image_url: string | null;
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

function getWhatsAppNumber(phone: string) {
  let number = phone.replace(/\D/g, "");

  if (number.startsWith("00")) {
    number = number.slice(2);
  }

  if (number.length === 11 && number.startsWith("0")) {
    number = "90" + number.slice(1);
  } else if (number.length === 10 && number.startsWith("5")) {
    number = "90" + number;
  }

  return number;
}

function StorePageContent() {
  const params = useParams<{ id: string }>();
  const storeId = params.id;

  const { language, direction, t } = useLanguage();

  const [store, setStore] = useState<Store | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function loadStore() {
      setLoading(true);
      setError("");

      const { data: storeData, error: storeError } = await supabase
        .from("merchant_applications")
        .select("id, store_name, category, city, phone, created_at")
        .eq("id", storeId)
        .eq("status", "approved")
        .maybeSingle();

      if (!active) return;

      if (storeError || !storeData) {
        console.error("Store loading error:", storeError);
        setStore(null);
        setProducts([]);
        setError("store-not-found");
        setLoading(false);
        return;
      }

      setStore(storeData as Store);

      const { data: productData, error: productError } = await supabase
        .from("products")
        .select("id, name, description, price, currency, stock, image_url")
        .eq("merchant_application_id", storeId)
        .eq("is_active", true)
        .order("created_at", { ascending: false });

      if (!active) return;

      if (productError) {
        console.error("Store products error:", productError);
        setError("products-error");
      } else {
        setProducts((productData || []) as Product[]);
      }

      setLoading(false);
    }

    void loadStore();

    return () => {
      active = false;
    };
  }, [storeId]);

  if (loading) {
    return (
      <main
        dir={direction}
        className="min-h-screen bg-slate-50 flex items-center justify-center"
      >
        <p className="text-slate-500">{t("store.loading")}</p>
      </main>
    );
  }

  if (!store) {
    return (
      <main
        dir={direction}
        className="min-h-screen bg-slate-50 flex items-center justify-center px-5"
      >
        <div className="bg-white rounded-3xl shadow-sm p-10 text-center max-w-md">
          <div className="text-6xl mb-5">🏪</div>

          <h1 className="text-2xl font-bold text-[#14243b]">
            {t("store.unavailable")}
          </h1>

          <p className="text-slate-500 mt-4 leading-7">{t("store.notFound")}</p>

          <a
            href="/"
            className="inline-block bg-[#14243b] text-white px-7 py-3 rounded-xl mt-7"
          >
            {t("store.backToMarket")}
          </a>
        </div>
      </main>
    );
  }

  const whatsappNumber = getWhatsAppNumber(store.phone);

  const whatsappMessage = t("store.whatsAppMessage", {
    name: store.store_name,
  });

  const whatsappLink =
    whatsappNumber.length >= 8
      ? `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
          whatsappMessage,
        )}`
      : null;

  return (
    <main dir={direction} className="min-h-screen bg-slate-50">
      {/* Navigation */}
      <header className="bg-[#14243b] text-white">
        <div className="max-w-7xl mx-auto px-5 py-5 flex items-center justify-between">
          <a href="/" className="flex items-center gap-3">
            <div className="bg-white text-[#14243b] w-11 h-11 rounded-xl flex items-center justify-center font-bold text-xl">
              Q
            </div>

            <div>
              <div className="font-extrabold tracking-widest">QATEM</div>
              <div className="text-[10px] text-slate-400 tracking-[4px]">
                MARKET
              </div>
            </div>
          </a>

          <a
            href="/"
            className="text-sm text-slate-300 hover:text-white transition"
          >
            {t("store.backToMarket")} ←
          </a>
        </div>
      </header>

      {/* Store Information */}
      <section className="bg-[#14243b] text-white">
        <div className="max-w-7xl mx-auto px-5 py-14 md:py-20">
          <div className="flex flex-col md:flex-row items-center gap-8">
            <div className="w-32 h-32 bg-white/10 border border-white/15 rounded-3xl flex items-center justify-center text-6xl">
              {categoryIcons[store.category] || "🏬"}
            </div>

            <div
              className={`flex-1 text-center ${
                direction === "rtl" ? "md:text-right" : "md:text-left"
              }`}
            >
              <div className="inline-flex items-center gap-2 bg-green-500/15 text-green-300 px-4 py-2 rounded-full text-sm mb-4">
                <span>✓</span>
                {t("store.approved")}
              </div>

              <h1 className="text-3xl md:text-5xl font-extrabold">
                {store.store_name}
              </h1>

              <div className="flex flex-wrap justify-center md:justify-start gap-5 mt-5 text-slate-300 text-sm">
                <span>📦 {translateCategory(language, store.category)}</span>
                <span>📍 {store.city}</span>
              </div>
            </div>

            <div className="w-full md:w-auto">
              {whatsappLink ? (
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-3 bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-xl font-bold transition"
                >
                  <span className="text-xl">☏</span>
                  {t("store.contactWhatsApp")}
                </a>
              ) : (
                <p className="text-slate-300 text-sm text-center">
                  {t("store.phoneUnavailable")}
                </p>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Products */}
      <section className="section-padding">
        <div className="max-w-7xl mx-auto px-5">
          <div className="section-heading">
            <div>
              <span className="section-label">{t("store.sectionLabel")}</span>

              <h2 className="section-title">
                {t("store.productsTitle", {
                  name: store.store_name,
                })}
              </h2>

              <p className="section-description">
                {t("store.productsDescription")}
              </p>
            </div>

            <span className="bg-white border border-slate-200 rounded-xl px-5 py-3 text-sm text-slate-600">
              {t("store.productCount", {
                count: products.length,
              })}
            </span>
          </div>

          {error === "products-error" ? (
            <div className="bg-white border border-red-100 rounded-2xl p-10 text-center text-red-600">
              {t("store.productsError")}
            </div>
          ) : products.length === 0 ? (
            <div className="bg-white border border-slate-100 rounded-2xl p-12 text-center">
              <div className="text-5xl mb-4">📦</div>

              <h3 className="text-xl font-bold text-[#14243b]">
                {t("store.emptyTitle")}
              </h3>

              <p className="text-slate-500 mt-3">
                {t("store.emptyDescription")}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
              {products.map((product) => (
                <a
                  key={product.id}
                  href={`/products/${product.id}`}
                  className="group block bg-white border border-slate-100 rounded-2xl overflow-hidden hover:shadow-xl transition duration-300"
                >
                  <div className="h-[220px] bg-slate-100 flex items-center justify-center overflow-hidden">
                    {product.image_url ? (
                      <img
                        src={product.image_url}
                        alt={product.name}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                      />
                    ) : (
                      <span className="text-7xl">
                        {categoryIcons[store.category] || "📦"}
                      </span>
                    )}
                  </div>

                  <div className="p-5">
                    <p className="text-sm text-slate-400">
                      {translateCategory(language, store.category)}
                    </p>

                    <h3 className="font-bold mt-2 text-[#14243b]">
                      {product.name}
                    </h3>

                    {product.description && (
                      <p className="text-slate-500 text-sm mt-2 line-clamp-2">
                        {product.description}
                      </p>
                    )}

                    <p className="text-orange-600 font-extrabold text-lg mt-4">
                      {Number(product.price).toLocaleString(
                        language === "ar" ? "ar" : "tr-TR",
                      )}{" "}
                      {product.currency}
                    </p>

                    <p className="text-slate-400 text-xs mt-2">
                      {t("products.quantity", {
                        count: product.stock,
                      })}
                    </p>

                    <div className="text-center bg-[#14243b] group-hover:bg-orange-500 text-white rounded-xl py-3 mt-5 text-sm font-semibold transition">
                      {t("products.details")}
                    </div>
                  </div>
                </a>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#0c1728] text-white py-9">
        <div className="max-w-7xl mx-auto px-5 flex flex-col md:flex-row justify-between gap-4 text-sm text-slate-400">
          <p>© 2026 QATEM MARKET. {t("footer.copyright")}</p>

          <a href="/" className="hover:text-white transition">
            {t("store.discoverOtherStores")}
          </a>
        </div>
      </footer>
    </main>
  );
}

export default function StorePage() {
  const { direction, t } = useLanguage();

  return (
    <Suspense
      fallback={
        <main
          dir={direction}
          className="min-h-screen bg-slate-50 flex items-center justify-center"
        >
          <p className="text-slate-500">{t("store.loading")}</p>
        </main>
      }
    >
      <StorePageContent />
    </Suspense>
  );
}
