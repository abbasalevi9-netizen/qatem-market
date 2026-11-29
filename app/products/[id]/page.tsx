"use client";

import { Suspense, useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { supabase } from "@/lib/supabase/client";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { translateCategory } from "@/lib/i18n/translations";

type Product = {
  id: string;
  merchant_application_id: string;
  name: string;
  description: string;
  price: number;
  currency: "TRY" | "USD" | "EUR";
  stock: number;
  image_url: string | null;
};

type Store = {
  id: string;
  store_name: string;
  category: string;
  city: string;
  phone: string;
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

function ProductPageContent() {
  const params = useParams<{ id: string }>();
  const productId = params.id;

  const { language, direction, t } = useLanguage();

  const [product, setProduct] = useState<Product | null>(null);
  const [store, setStore] = useState<Store | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function loadProduct() {
      setLoading(true);
      setError("");

      const { data: productData, error: productError } = await supabase
        .from("products")
        .select(
          "id, merchant_application_id, name, description, price, currency, stock, image_url",
        )
        .eq("id", productId)
        .eq("is_active", true)
        .maybeSingle();

      if (!active) return;

      if (productError || !productData) {
        console.error("Product loading error:", productError);
        setError("product-not-found");
        setLoading(false);
        return;
      }

      const currentProduct = productData as Product;
      setProduct(currentProduct);

      const { data: storeData, error: storeError } = await supabase
        .from("merchant_applications")
        .select("id, store_name, category, city, phone")
        .eq("id", currentProduct.merchant_application_id)
        .eq("status", "approved")
        .maybeSingle();

      if (!active) return;

      if (storeError || !storeData) {
        console.error("Product store error:", storeError);
        setError("store-error");
        setLoading(false);
        return;
      }

      setStore(storeData as Store);
      setLoading(false);
    }

    void loadProduct();

    return () => {
      active = false;
    };
  }, [productId]);

  if (loading) {
    return (
      <main
        dir={direction}
        className="min-h-screen bg-slate-50 flex items-center justify-center"
      >
        <p className="text-slate-500">{t("product.loading")}</p>
      </main>
    );
  }

  if (!product || !store) {
    return (
      <main
        dir={direction}
        className="min-h-screen bg-slate-50 flex items-center justify-center px-5"
      >
        <div className="bg-white rounded-3xl shadow-sm p-10 text-center max-w-md">
          <div className="text-6xl mb-5">📦</div>

          <h1 className="text-2xl font-bold text-[#14243b]">
            {t("product.unavailable")}
          </h1>

          <p className="text-slate-500 mt-4 leading-7">
            {error === "store-error"
              ? t("product.storeError")
              : t("product.notFound")}
          </p>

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

  const whatsappMessage = t("product.whatsAppMessage", {
    product: product.name,
    store: store.store_name,
  });

  const whatsappLink =
    whatsappNumber.length >= 8
      ? `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
          whatsappMessage,
        )}`
      : null;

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

          <a
            href="/"
            className="text-sm text-slate-300 hover:text-white transition"
          >
            {t("store.backToMarket")} ←
          </a>
        </div>
      </header>

      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-5 pt-7">
        <div className="flex flex-wrap items-center gap-2 text-sm text-slate-500">
          <a href="/" className="hover:text-orange-500">
            {t("product.home")}
          </a>

          <span>/</span>

          <a href={`/stores/${store.id}`} className="hover:text-orange-500">
            {store.store_name}
          </a>

          <span>/</span>

          <span className="text-[#14243b] font-semibold">{product.name}</span>
        </div>
      </div>

      {/* Product Details */}
      <section className="max-w-7xl mx-auto px-5 py-10">
        <div className="grid lg:grid-cols-2 gap-10 items-start">
          {/* Product Image */}
          <div className="bg-white border border-slate-100 rounded-3xl overflow-hidden">
            <div className="bg-slate-100 min-h-[320px] md:min-h-[520px] flex items-center justify-center">
              {product.image_url ? (
                <img
                  src={product.image_url}
                  alt={product.name}
                  className="w-full h-full max-h-[520px] object-contain"
                />
              ) : (
                <span className="text-9xl">
                  {categoryIcons[store.category] || "📦"}
                </span>
              )}
            </div>
          </div>

          {/* Product Information */}
          <div className="bg-white border border-slate-100 rounded-3xl p-7 md:p-9">
            <span className="inline-block bg-orange-50 text-orange-600 px-4 py-2 rounded-full text-sm font-semibold">
              {translateCategory(language, store.category)}
            </span>

            <h1 className="text-3xl md:text-4xl font-extrabold text-[#14243b] leading-relaxed mt-6">
              {product.name}
            </h1>

            <div className="text-orange-600 text-3xl font-extrabold mt-7">
              {Number(product.price).toLocaleString(
                language === "ar" ? "ar" : "tr-TR",
              )}{" "}
              <span className="text-lg">{product.currency}</span>
            </div>

            {/* Stock */}
            <div className="flex items-center gap-3 mt-7">
              <span
                className={`w-3 h-3 rounded-full ${
                  product.stock > 0 ? "bg-green-500" : "bg-red-500"
                }`}
              />

              <span className="text-sm text-slate-600">
                {product.stock > 0
                  ? t("product.stockAvailable", {
                      count: product.stock,
                    })
                  : t("product.stockEmpty")}
              </span>
            </div>

            {/* Description */}
            <div className="border-t border-slate-100 mt-8 pt-7">
              <h2 className="font-bold text-xl text-[#14243b]">
                {t("product.descriptionTitle")}
              </h2>

              <p className="text-slate-600 leading-8 mt-4 whitespace-pre-wrap">
                {product.description || t("product.noDescription")}
              </p>
            </div>

            {/* Store Information */}
            <div className="bg-slate-50 rounded-2xl p-5 mt-8">
              <p className="text-sm text-slate-400 mb-3">
                {t("product.seller")}
              </p>

              <a
                href={`/stores/${store.id}`}
                className="flex items-center justify-between gap-3"
              >
                <div>
                  <h3 className="font-bold text-lg text-[#14243b]">
                    {store.store_name}
                  </h3>

                  <p className="text-sm text-slate-500 mt-2">📍 {store.city}</p>
                </div>

                <span className="bg-white px-4 py-3 rounded-xl text-orange-600 text-sm font-semibold">
                  {t("product.visitStore")}
                </span>
              </a>
            </div>

            {/* Contact */}
            {whatsappLink ? (
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                aria-disabled={product.stock <= 0}
                onClick={(event) => {
                  if (product.stock <= 0) {
                    event.preventDefault();
                  }
                }}
                className={`flex items-center justify-center gap-3 w-full py-4 rounded-xl font-bold mt-7 transition ${
                  product.stock > 0
                    ? "bg-green-600 hover:bg-green-700 text-white"
                    : "bg-slate-200 text-slate-500 pointer-events-none"
                }`}
              >
                <span className="text-xl">☏</span>
                {t("product.contactWhatsApp")}
              </a>
            ) : (
              <p className="text-center text-sm text-slate-500 mt-7">
                {t("product.phoneUnavailable")}
              </p>
            )}

            <p className="text-center text-xs text-slate-400 mt-5">
              QATEM MARKET — {t("footer.tagline")}
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#0c1728] text-white py-9 mt-10">
        <div className="max-w-7xl mx-auto px-5 flex flex-col md:flex-row justify-between gap-4 text-sm text-slate-400">
          <p>© 2026 QATEM MARKET. {t("footer.copyright")}</p>

          <a href="/" className="hover:text-white transition">
            {t("product.discoverOther")}
          </a>
        </div>
      </footer>
    </main>
  );
}

export default function ProductPage() {
  const { direction, t } = useLanguage();

  return (
    <Suspense
      fallback={
        <main
          dir={direction}
          className="min-h-screen bg-slate-50 flex items-center justify-center"
        >
          <p className="text-slate-500">{t("product.loading")}</p>
        </main>
      }
    >
      <ProductPageContent />
    </Suspense>
  );
}
