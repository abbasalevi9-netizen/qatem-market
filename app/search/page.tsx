"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { supabase } from "@/lib/supabase/client";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { translateCategory } from "@/lib/i18n/translations";

type Store = {
  id: string;
  store_name: string;
  category: string;
  city: string;
};

type ProductRow = {
  id: string;
  merchant_application_id: string;
  name: string;
  description: string;
  price: number;
  currency: "TRY" | "USD" | "EUR";
  stock: number;
  image_url: string | null;
};

type Product = ProductRow & {
  store_name: string;
  category: string;
};

const CATEGORY_ALIASES = [
  {
    category: "الملابس",
    terms: [
      "الملابس",
      "ملابس",
      "ألبسة",
      "ملابس رجالية",
      "giyim",
      "kiyafet",
      "kıyafet",
      "elbise",
      "clothing",
      "clothes",
    ],
  },
  {
    category: "الحقائب",
    terms: [
      "الحقائب",
      "حقيبة",
      "حقائب",
      "شنطة",
      "شنط",
      "çanta",
      "çantalar",
      "canta",
      "cantalar",
      "okul çantası",
      "valiz",
      "bags",
    ],
  },
  {
    category: "الأحذية",
    terms: [
      "الأحذية",
      "أحذية",
      "حذاء",
      "ayakkabı",
      "ayakkabılar",
      "ayakkabi",
      "shoes",
      "shoe",
    ],
  },
  {
    category: "الإكسسوارات",
    terms: [
      "الإكسسوارات",
      "اكسسوارات",
      "إكسسوارات",
      "aksesuar",
      "aksesuarlar",
      "accessories",
    ],
  },
  {
    category: "المنزل",
    terms: [
      "المنزل",
      "مستلزمات المنزل",
      "أدوات منزلية",
      "ev",
      "ev ürünleri",
      "ev esyalari",
      "ev eşyaları",
      "home",
      "household",
    ],
  },
  {
    category: "الإلكترونيات",
    terms: [
      "الإلكترونيات",
      "الالكترونيات",
      "إلكترونيات",
      "elektronik",
      "elektronik ürünler",
      "electronics",
      "electronic",
    ],
  },
  {
    category: "العناية والتجميل",
    terms: [
      "العناية والتجميل",
      "عناية",
      "تجميل",
      "مستحضرات التجميل",
      "kozmetik",
      "güzellik",
      "bakım",
      "kisisel bakim",
      "personal care",
      "beauty",
    ],
  },
  {
    category: "منتجات متنوعة",
    terms: [
      "منتجات متنوعة",
      "متنوع",
      "منتجات مختلفة",
      "çeşitli ürünler",
      "diger urunler",
      "other products",
      "various products",
    ],
  },
];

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

function normalizeText(value: string) {
  return value
    .toLocaleLowerCase("tr")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/ı/g, "i")
    .trim();
}

function findMatchingCategories(query: string) {
  const normalizedQuery = normalizeText(query);

  if (normalizedQuery.length < 3) return [];

  return CATEGORY_ALIASES.filter((item) =>
    item.terms.some((term) => {
      const normalizedTerm = normalizeText(term);

      return (
        normalizedTerm === normalizedQuery ||
        normalizedTerm.includes(normalizedQuery) ||
        normalizedQuery.includes(normalizedTerm)
      );
    }),
  ).map((item) => item.category);
}

function SearchContent() {
  const searchParams = useSearchParams();
  const query = (searchParams.get("q") || "").trim();

  const { language, direction, t } = useLanguage();

  const [stores, setStores] = useState<Store[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  useEffect(() => {
    let active = true;

    async function searchMarket() {
      if (!query) {
        setStores([]);
        setProducts([]);
        setLoading(false);
        setError(false);
        return;
      }

      setLoading(true);
      setError(false);

      try {
        const pattern = `%${query}%`;
        const matchingCategories = findMatchingCategories(query);

        const [nameResults, descriptionResults, storeNameResults, cityResults] =
          await Promise.all([
            supabase
              .from("products")
              .select(
                "id, merchant_application_id, name, description, price, currency, stock, image_url",
              )
              .eq("is_active", true)
              .ilike("name", pattern)
              .limit(50),

            supabase
              .from("products")
              .select(
                "id, merchant_application_id, name, description, price, currency, stock, image_url",
              )
              .eq("is_active", true)
              .ilike("description", pattern)
              .limit(50),

            supabase
              .from("merchant_applications")
              .select("id, store_name, category, city")
              .eq("status", "approved")
              .ilike("store_name", pattern)
              .limit(50),

            supabase
              .from("merchant_applications")
              .select("id, store_name, category, city")
              .eq("status", "approved")
              .ilike("city", pattern)
              .limit(50),
          ]);

        const initialResults = [
          nameResults,
          descriptionResults,
          storeNameResults,
          cityResults,
        ];

        for (const result of initialResults) {
          if (result.error) throw result.error;
        }

        if (!active) return;

        let categoryStores: Store[] = [];

        if (matchingCategories.length > 0) {
          const { data, error: categoryError } = await supabase
            .from("merchant_applications")
            .select("id, store_name, category, city")
            .eq("status", "approved")
            .in("category", matchingCategories)
            .limit(100);

          if (categoryError) throw categoryError;

          categoryStores = (data || []) as Store[];
        }

        if (!active) return;

        // جمع نتائج البحث المباشرة عن المنتجات
        const productMap = new Map<string, ProductRow>();

        for (const result of [nameResults, descriptionResults]) {
          for (const item of result.data || []) {
            productMap.set(item.id, item as ProductRow);
          }
        }

        // جمع المتاجر المطابقة
        const storeMap = new Map<string, Store>();

        for (const result of [storeNameResults, cityResults]) {
          for (const item of result.data || []) {
            storeMap.set(item.id, item as Store);
          }
        }

        for (const item of categoryStores) {
          storeMap.set(item.id, item);
        }

        // إضافة منتجات المتاجر التي طابقت البحث
        const matchingStoreIds = Array.from(storeMap.keys());

        if (matchingStoreIds.length > 0) {
          const { data: relatedProducts, error: relatedError } = await supabase
            .from("products")
            .select(
              "id, merchant_application_id, name, description, price, currency, stock, image_url",
            )
            .eq("is_active", true)
            .in("merchant_application_id", matchingStoreIds)
            .limit(100);

          if (relatedError) throw relatedError;

          for (const item of relatedProducts || []) {
            productMap.set(item.id, item as ProductRow);
          }
        }

        if (!active) return;

        const allProducts = Array.from(productMap.values());

        // تحميل بيانات المتاجر المرتبطة بالمنتجات
        const allStoreIds = [
          ...new Set([
            ...storeMap.keys(),
            ...allProducts.map((product) => product.merchant_application_id),
          ]),
        ];

        let allStores = new Map<string, Store>();

        if (allStoreIds.length > 0) {
          const { data: owners, error: ownersError } = await supabase
            .from("merchant_applications")
            .select("id, store_name, category, city")
            .eq("status", "approved")
            .in("id", allStoreIds);

          if (ownersError) throw ownersError;

          allStores = new Map(
            (owners || []).map((owner) => [owner.id, owner as Store]),
          );
        }

        if (!active) return;

        const formattedProducts: Product[] = allProducts
          .map((product) => {
            const owner = allStores.get(product.merchant_application_id);

            if (!owner) return null;

            return {
              ...product,
              store_name: owner.store_name,
              category: owner.category,
            };
          })
          .filter((product): product is Product => product !== null);

        setProducts(formattedProducts);
        setStores(Array.from(storeMap.values()));
      } catch (err) {
        console.error("Market search error:", err);

        if (active) {
          setError(true);
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    void searchMarket();

    return () => {
      active = false;
    };
  }, [query]);

  return (
    <main dir={direction} className="min-h-screen bg-slate-50">
      {/* Header */}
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

          <a href="/" className="text-sm text-slate-300 hover:text-white">
            {t("search.backToMarket")}
          </a>
        </div>
      </header>

      {/* Search Header */}
      <section className="bg-[#14243b] text-white py-10">
        <div className="max-w-7xl mx-auto px-5">
          <h1 className="text-3xl md:text-4xl font-extrabold">
            {t("search.title")}
          </h1>

          <p className="text-slate-300 mt-3">
            {t("search.resultsFor")}{" "}
            <span className="text-orange-400 font-bold">
              {query || t("search.noQuery")}
            </span>
          </p>

          <form
            action="/search"
            method="get"
            className="mt-7 max-w-2xl bg-white rounded-2xl p-2 flex gap-2"
          >
            <input
              name="q"
              type="search"
              defaultValue={query}
              placeholder={t("search.placeholder")}
              className="flex-1 min-w-0 px-4 py-3 text-slate-800 outline-none bg-transparent"
            />

            <button
              type="submit"
              className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-xl font-bold transition"
            >
              {t("search.submit")}
            </button>
          </form>

          <p className="text-slate-400 text-xs mt-3">
            {t("search.languageHint")}
          </p>
        </div>
      </section>

      {/* Search Results */}
      <div className="max-w-7xl mx-auto px-5 py-12">
        {loading ? (
          <div className="bg-white rounded-2xl p-12 text-center text-slate-500">
            {t("search.loading")}
          </div>
        ) : error ? (
          <div className="bg-white border border-red-100 rounded-2xl p-10 text-center text-red-600">
            {t("search.error")}
          </div>
        ) : !query ? (
          <div className="bg-white rounded-2xl p-12 text-center">
            <div className="text-5xl mb-4">🔎</div>

            <h2 className="text-xl font-bold text-[#14243b]">
              {t("search.enterTitle")}
            </h2>
          </div>
        ) : stores.length === 0 && products.length === 0 ? (
          <div className="bg-white rounded-2xl p-12 text-center">
            <div className="text-5xl mb-4">🔍</div>

            <h2 className="text-xl font-bold text-[#14243b]">
              {t("search.noResultsTitle")}
            </h2>

            <p className="text-slate-500 mt-3">
              {t("search.noResultsDescription")}
            </p>
          </div>
        ) : (
          <>
            {/* Matching Stores */}
            {stores.length > 0 && (
              <section className="mb-14">
                <div className="flex items-center justify-between mb-6 gap-4">
                  <div>
                    <span className="section-label">
                      {t("search.storesLabel")}
                    </span>

                    <h2 className="section-title">{t("search.storesTitle")}</h2>
                  </div>

                  <span className="text-sm text-slate-500">
                    {t("search.storeCount", {
                      count: stores.length,
                    })}
                  </span>
                </div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                  {stores.map((store) => (
                    <a
                      key={store.id}
                      href={`/stores/${store.id}`}
                      className="group bg-white border border-slate-100 rounded-2xl p-6 hover:shadow-lg transition"
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-16 h-16 rounded-2xl bg-slate-100 flex items-center justify-center text-3xl">
                          {categoryIcons[store.category] || "🏬"}
                        </div>

                        <div className="min-w-0">
                          <h3 className="font-bold text-lg text-[#14243b]">
                            {store.store_name}
                          </h3>

                          <p className="text-sm text-slate-500 mt-1">
                            {translateCategory(language, store.category)}
                          </p>

                          <p className="text-sm text-slate-400 mt-1">
                            📍 {store.city}
                          </p>
                        </div>
                      </div>

                      <p className="text-orange-600 text-sm font-semibold mt-5">
                        {t("search.visitStore")}
                      </p>
                    </a>
                  ))}
                </div>
              </section>
            )}

            {/* Matching Products */}
            {products.length > 0 && (
              <section>
                <div className="flex items-center justify-between mb-6 gap-4">
                  <div>
                    <span className="section-label">
                      {t("search.productsLabel")}
                    </span>

                    <h2 className="section-title">
                      {t("search.productsTitle")}
                    </h2>
                  </div>

                  <span className="text-sm text-slate-500">
                    {t("search.productCount", {
                      count: products.length,
                    })}
                  </span>
                </div>

                <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
                  {products.map((product) => (
                    <a
                      key={product.id}
                      href={`/products/${product.id}`}
                      className="group bg-white border border-slate-100 rounded-2xl overflow-hidden hover:shadow-xl transition"
                    >
                      <div className="h-[210px] bg-slate-100 flex items-center justify-center overflow-hidden">
                        {product.image_url ? (
                          <img
                            src={product.image_url}
                            alt={product.name}
                            loading="lazy"
                            className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                          />
                        ) : (
                          <span className="text-7xl">
                            {categoryIcons[product.category] || "📦"}
                          </span>
                        )}
                      </div>

                      <div className="p-5">
                        <p className="text-sm text-slate-400">
                          {translateCategory(language, product.category)}
                        </p>

                        <h3 className="font-bold mt-2">{product.name}</h3>

                        <p className="text-slate-500 text-xs mt-2">
                          {t("search.storePrefix")} {product.store_name}
                        </p>

                        <p className="text-orange-600 text-lg font-bold mt-4">
                          {Number(product.price).toLocaleString(
                            language === "ar" ? "ar" : "tr-TR",
                          )}{" "}
                          {product.currency}
                        </p>

                        <p className="text-orange-600 text-sm font-semibold mt-4">
                          {t("search.productDetails")}
                        </p>
                      </div>
                    </a>
                  ))}
                </div>
              </section>
            )}
          </>
        )}
      </div>

      {/* Footer */}
      <footer className="bg-[#0c1728] text-white py-8">
        <div className="max-w-7xl mx-auto px-5 text-sm text-slate-400">
          © 2026 QATEM MARKET. {t("search.footer")}
        </div>
      </footer>
    </main>
  );
}

export default function SearchPage() {
  const { direction, t } = useLanguage();

  return (
    <Suspense
      fallback={
        <main
          dir={direction}
          className="min-h-screen bg-slate-50 flex items-center justify-center"
        >
          <p className="text-slate-500">{t("search.loadingFallback")}</p>
        </main>
      }
    >
      <SearchContent />
    </Suspense>
  );
}
