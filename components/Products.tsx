"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase/client";
import { useLanguage } from "@/lib/i18n/LanguageProvider";

type ProductsProps = {
  selectedCategory: string;
  onClearCategory: () => void;
};

type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
  currency: "TRY" | "USD" | "EUR";
  stock: number;
  image_url: string | null;
  merchant_application_id: string;
  store_name: string;
  category: string;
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

const categoryTranslations: Record<string, string> = {
  الملابس: "Giyim",
  الحقائب: "Çantalar",
  الأحذية: "Ayakkabılar",
  الإكسسوارات: "Aksesuarlar",
  المنزل: "Ev Ürünleri",
  الإلكترونيات: "Elektronik",
  "العناية والتجميل": "Bakım ve Kozmetik",
  "منتجات متنوعة": "Diğer Ürünler",
};

function ProductImage({
  src,
  name,
  category,
}: {
  src: string | null;
  name: string;
  category: string;
}) {
  const [failed, setFailed] = useState(false);

  return (
    <div className="bg-slate-100 h-[230px] flex items-center justify-center overflow-hidden">
      {src && !failed ? (
        <img
          src={src}
          alt={name}
          loading="lazy"
          decoding="async"
          onError={() => setFailed(true)}
          className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
        />
      ) : (
        <span className="text-7xl">{categoryIcons[category] || "📦"}</span>
      )}
    </div>
  );
}

export default function Products({
  selectedCategory,
  onClearCategory,
}: ProductsProps) {
  const { language, direction } = useLanguage();
  const isArabic = language === "ar";

  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    let active = true;

    async function loadProducts() {
      setLoading(true);
      setError(false);

      try {
        const { data, error: productsError } = await supabase
          .from("products")
          .select(
            "id, name, description, price, currency, stock, image_url, merchant_application_id",
          )
          .eq("is_active", true)
          .order("created_at", { ascending: false });

        if (!active) return;

        if (productsError) {
          console.error(
            "Products loading error details:",
            getErrorDetails(productsError),
            productsError,
          );
          setError(true);
          return;
        }

        if (!data || data.length === 0) {
          setProducts([]);
          return;
        }

        const storeIds = [
          ...new Set(data.map((product) => product.merchant_application_id)),
        ];

        const { data: stores, error: storesError } = await supabase
          .from("merchant_applications")
          .select("id, store_name, category")
          .in("id", storeIds);

        if (!active) return;

        if (storesError) {
          console.error(
            "Products: related stores loading error details:",
            getErrorDetails(storesError),
            storesError,
          );
          setError(true);
          return;
        }

        const storeMap = new Map(
          (stores || []).map((store) => [store.id, store]),
        );

        const formattedProducts: Product[] = data
          .map((product) => {
            const store = storeMap.get(product.merchant_application_id);

            if (!store) return null;

            return {
              ...product,
              image_url: product.image_url || null,
              store_name: store.store_name,
              category: store.category,
            };
          })
          .filter((product): product is Product => product !== null);

        setProducts(formattedProducts);
      } catch (error) {
        if (active) {
          console.error(
            "Products loading unexpected error:",
            getErrorDetails(error),
            error,
          );
          setError(true);
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    void loadProducts();

    return () => {
      active = false;
    };
  }, []);

  const filteredProducts =
    selectedCategory === "الكل"
      ? products
      : products.filter((product) => product.category === selectedCategory);

  function getCategoryName(category: string) {
    if (isArabic) return category;

    return categoryTranslations[category] || category;
  }

  const title =
    selectedCategory === "الكل"
      ? isArabic
        ? "منتجات التجار"
        : "Satıcı Ürünleri"
      : isArabic
        ? `منتجات ${selectedCategory}`
        : `${getCategoryName(selectedCategory)} Ürünleri`;

  return (
    <section id="products" dir={direction} className="section-padding bg-white">
      <div className="max-w-7xl mx-auto px-5">
        <div className="section-heading">
          <div>
            <span className="section-label">
              {isArabic ? "اكتشف المنتجات" : "Ürünleri Keşfet"}
            </span>

            <h2 className="section-title">{title}</h2>

            <p className="section-description">
              {isArabic
                ? "تصفح المنتجات الحقيقية المعروضة من متاجر سوق القتم."
                : "Qatem Pazarı mağazalarında satışa sunulan ürünleri inceleyin."}
            </p>
          </div>

          {selectedCategory !== "الكل" ? (
            <button
              type="button"
              onClick={onClearCategory}
              className="text-orange-600 font-semibold"
            >
              {isArabic ? "جميع المنتجات ←" : "Tüm Ürünler →"}
            </button>
          ) : (
            <a href="#stores" className="text-orange-600 font-semibold">
              {isArabic ? "اكتشف المتاجر ←" : "Mağazaları Keşfet →"}
            </a>
          )}
        </div>

        {loading ? (
          <div className="bg-slate-50 rounded-2xl p-12 text-center text-slate-500">
            {isArabic ? "جارٍ تحميل المنتجات..." : "Ürünler yükleniyor..."}
          </div>
        ) : error ? (
          <div className="bg-red-50 border border-red-100 rounded-2xl p-10 text-center">
            <p className="text-red-600 font-semibold">
              {isArabic
                ? "تعذر تحميل المنتجات حالياً."
                : "Ürünler şu anda yüklenemedi."}
            </p>

            <button
              type="button"
              onClick={() => window.location.reload()}
              className="mt-4 text-orange-600 font-semibold"
            >
              {isArabic ? "إعادة المحاولة" : "Tekrar Dene"}
            </button>
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="bg-slate-50 border border-slate-100 rounded-2xl p-12 text-center">
            <div className="text-5xl mb-4">📦</div>

            <h3 className="font-bold text-xl text-[#14243b]">
              {isArabic
                ? "لا توجد منتجات في هذا التصنيف حالياً"
                : "Bu kategoride şu anda ürün bulunmuyor"}
            </h3>

            <p className="text-slate-500 mt-3">
              {isArabic
                ? "ستظهر المنتجات هنا عندما يضيف التجار منتجاتهم."
                : "Satıcılar ürün eklediğinde burada görünecek."}
            </p>

            {selectedCategory !== "الكل" && (
              <button
                type="button"
                onClick={onClearCategory}
                className="mt-6 bg-[#14243b] text-white px-6 py-3 rounded-xl"
              >
                {isArabic ? "عرض جميع المنتجات" : "Tüm Ürünleri Göster"}
              </button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
            {filteredProducts.map((product) => (
              <a
                key={product.id}
                href={`/products/${product.id}`}
                aria-label={
                  isArabic
                    ? `عرض تفاصيل ${product.name}`
                    : `${product.name} ürün detaylarını görüntüle`
                }
                className="group block border border-slate-100 rounded-2xl overflow-hidden hover:shadow-xl transition duration-300 focus:outline-none focus:ring-2 focus:ring-orange-500"
              >
                <div className="relative">
                  <ProductImage
                    src={product.image_url}
                    name={product.name}
                    category={product.category}
                  />

                  <div className="absolute top-4 right-4 bg-white px-3 py-2 rounded-full text-xs font-medium">
                    {product.stock > 0
                      ? isArabic
                        ? "متوفر"
                        : "Stokta"
                      : isArabic
                        ? "نفذت الكمية"
                        : "Tükendi"}
                  </div>
                </div>

                <div className="p-5">
                  <p className="text-sm text-slate-400">
                    {getCategoryName(product.category)}
                  </p>

                  <h3 className="font-bold mt-2 text-[#14243b]">
                    {product.name}
                  </h3>

                  {product.description && (
                    <p className="text-slate-500 text-sm mt-2 line-clamp-2">
                      {product.description}
                    </p>
                  )}

                  <p className="text-slate-500 text-xs mt-3">
                    {isArabic ? "المتجر:" : "Mağaza:"} {product.store_name}
                  </p>

                  <p className="text-orange-600 text-lg mt-4 font-bold">
                    {Number(product.price).toLocaleString(
                      isArabic ? "ar" : "tr-TR",
                    )}{" "}
                    {product.currency}
                  </p>

                  <p className="text-slate-400 text-xs mt-2">
                    {isArabic
                      ? `الكمية المتوفرة: ${product.stock}`
                      : `Mevcut miktar: ${product.stock}`}
                  </p>

                  <div className="mt-5 text-center bg-[#14243b] group-hover:bg-orange-500 text-white py-3 rounded-xl text-sm font-semibold transition">
                    {isArabic
                      ? "عرض تفاصيل المنتج ←"
                      : "Ürün Detaylarını Gör →"}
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
