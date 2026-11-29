"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase/client";

type Store = {
  id: string;
  store_name: string;
  category: string;
  city: string;
  status: "pending" | "approved" | "rejected";
};

type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
  currency: "TRY" | "USD" | "EUR";
  stock: number;
  image_url: string | null;
  is_active: boolean;
  created_at: string;
};

const productFields =
  "id, name, description, price, currency, stock, image_url, is_active, created_at";

const MAX_IMAGE_SIZE = 5 * 1024 * 1024;

const ALLOWED_IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"];

const extensionByType: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
};

const categoryLabelsTr: Record<string, string> = {
  الملابس: "Giyim",
  الحقائب: "Çantalar",
  الأحذية: "Ayakkabılar",
  الإكسسوارات: "Aksesuarlar",
  المنزل: "Ev ve yaşam",
  الإلكترونيات: "Elektronik",
  "العناية والتجميل": "Kişisel bakım ve kozmetik",
  "منتجات متنوعة": "Çeşitli ürünler",
};

function getImagePathFromUrl(url: string | null) {
  if (!url) return null;

  const marker = "/storage/v1/object/public/product-images/";
  const index = url.indexOf(marker);

  if (index === -1) return null;

  try {
    return decodeURIComponent(url.slice(index + marker.length).split("?")[0]);
  } catch {
    return null;
  }
}

export default function MerchantDashboard() {
  const router = useRouter();
  const [language, setLanguage] = useState<"ar" | "tr">("ar");
  const direction = language === "ar" ? "rtl" : "ltr";
  const isArabic = language === "ar";
  const tx = (arabic: string, turkish: string) => (isArabic ? arabic : turkish);

  // نقرأ اللغة التي يضبطها LanguageProvider في وسم الصفحة الرئيسي.
  // MutationObserver يجعل لوحة التاجر تتحدث فور تغيير اللغة من القائمة.
  useEffect(() => {
    const syncLanguage = () => {
      setLanguage(document.documentElement.lang === "tr" ? "tr" : "ar");
    };

    syncLanguage();

    const observer = new MutationObserver(syncLanguage);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["lang"],
    });

    return () => observer.disconnect();
  }, []);

  const [store, setStore] = useState<Store | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [savingEdit, setSavingEdit] = useState(false);
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState<"success" | "error">(
    "success",
  );

  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  const [editName, setEditName] = useState("");
  const [editDescription, setEditDescription] = useState("");
  const [editPrice, setEditPrice] = useState("");
  const [editCurrency, setEditCurrency] = useState("TRY");
  const [editStock, setEditStock] = useState("");
  const [newImageName, setNewImageName] = useState("");
  const [editImageName, setEditImageName] = useState("");

  const loadDashboard = useCallback(async () => {
    setLoading(true);
    setMessage("");

    const { data: authData, error: authError } = await supabase.auth.getUser();

    if (authError || !authData.user) {
      router.replace("/merchant/login");
      setLoading(false);
      return;
    }

    const { data: storeData, error: storeError } = await supabase
      .from("merchant_applications")
      .select("id, store_name, category, city, status")
      .eq("owner_user_id", authData.user.id)
      .order("created_at", { ascending: false })
      .limit(1)
      .maybeSingle();

    if (storeError) {
      console.error(storeError);
      setMessage(
        tx("تعذر تحميل بيانات متجرك.", "Mağaza bilgileriniz yüklenemedi."),
      );
      setMessageType("error");
      setLoading(false);
      return;
    }

    if (!storeData) {
      setStore(null);
      setProducts([]);
      setLoading(false);
      return;
    }

    const currentStore = storeData as Store;
    setStore(currentStore);

    if (currentStore.status === "approved") {
      const { data: productData, error: productError } = await supabase
        .from("products")
        .select(productFields)
        .eq("merchant_application_id", currentStore.id)
        .order("created_at", { ascending: false });

      if (productError) {
        console.error(productError);
        setMessage(tx("تعذر تحميل المنتجات.", "Ürünler yüklenemedi."));
        setMessageType("error");
      } else {
        setProducts((productData || []) as Product[]);
      }
    } else {
      setProducts([]);
    }

    setLoading(false);
  }, [router]);

  useEffect(() => {
    void loadDashboard();
  }, [loadDashboard]);

  async function handleAddProduct(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!store || store.status !== "approved" || saving) return;

    setSaving(true);
    setMessage("");

    const form = event.currentTarget;
    const formData = new FormData(form);

    const name = String(formData.get("name") || "").trim();
    const description = String(formData.get("description") || "").trim();
    const price = Number(formData.get("price"));
    const currency = String(formData.get("currency"));
    const stock = Number(formData.get("stock"));
    const selectedFile = formData.get("image");

    let uploadedImagePath: string | null = null;
    let imageUrl: string | null = null;

    try {
      const { data: authData, error: authError } =
        await supabase.auth.getUser();

      if (authError || !authData.user) {
        throw new Error(
          tx(
            "انتهت جلسة الدخول. سجّل الدخول مرة أخرى.",
            "Oturumunuz sona erdi. Lütfen tekrar giriş yapın.",
          ),
        );
      }

      if (
        name.length < 2 ||
        !Number.isFinite(price) ||
        price < 0 ||
        !Number.isInteger(stock) ||
        stock < 0 ||
        !["TRY", "USD", "EUR"].includes(currency)
      ) {
        throw new Error(
          tx(
            "تحقق من اسم المنتج والسعر والكمية.",
            "Ürün adını, fiyatını ve miktarını kontrol edin.",
          ),
        );
      }

      if (selectedFile instanceof File && selectedFile.size > 0) {
        if (!ALLOWED_IMAGE_TYPES.includes(selectedFile.type)) {
          throw new Error(
            tx(
              "الصيغ المقبولة هي JPG وPNG وWebP فقط.",
              "Yalnızca JPG, PNG ve WebP biçimleri kabul edilir.",
            ),
          );
        }

        if (selectedFile.size > MAX_IMAGE_SIZE) {
          throw new Error(
            tx(
              "حجم الصورة يجب ألا يتجاوز 5 ميغابايت.",
              "Görsel boyutu 5 MB'ı aşmamalıdır.",
            ),
          );
        }

        const extension = extensionByType[selectedFile.type];
        const imagePath = `${authData.user.id}/${crypto.randomUUID()}.${extension}`;

        const { error: uploadError } = await supabase.storage
          .from("product-images")
          .upload(imagePath, selectedFile, {
            cacheControl: "3600",
            contentType: selectedFile.type,
            upsert: false,
          });

        if (uploadError) throw uploadError;

        uploadedImagePath = imagePath;

        const { data: publicData } = supabase.storage
          .from("product-images")
          .getPublicUrl(imagePath);

        imageUrl = publicData.publicUrl;
      }

      const { data, error } = await supabase
        .from("products")
        .insert({
          merchant_application_id: store.id,
          name,
          description,
          price,
          currency,
          stock,
          image_url: imageUrl,
        })
        .select(productFields)
        .single();

      if (error) throw error;

      setProducts((current) => [data as Product, ...current]);

      setMessage(tx("تمت إضافة المنتج بنجاح.", "Ürün başarıyla eklendi."));
      setMessageType("success");
      form.reset();
      setNewImageName("");
    } catch (error) {
      console.error(error);

      if (uploadedImagePath) {
        await supabase.storage
          .from("product-images")
          .remove([uploadedImagePath]);
      }

      setMessage(
        error instanceof Error
          ? error.message
          : tx("تعذرت إضافة المنتج.", "Ürün eklenemedi."),
      );
      setMessageType("error");
    } finally {
      setSaving(false);
    }
  }

  function startEditing(product: Product) {
    setEditingProduct(product);
    setEditName(product.name);
    setEditDescription(product.description);
    setEditPrice(String(product.price));
    setEditCurrency(product.currency);
    setEditStock(String(product.stock));
    setEditImageName("");
    setMessage("");

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }

  function cancelEditing() {
    setEditingProduct(null);
    setEditImageName("");
    setMessage("");
  }

  async function handleUpdateProduct(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    // Read the form synchronously before the first await.
    // React may clear event.currentTarget after the handler yields.
    const form = event.currentTarget;
    const formData = new FormData(form);
    const selectedFile = formData.get("editImage");

    if (!editingProduct || savingEdit) return;

    setSavingEdit(true);
    setMessage("");

    let uploadedImagePath: string | null = null;
    let replacedImage = false;

    try {
      const { data: authData, error: authError } =
        await supabase.auth.getUser();

      if (authError || !authData.user) {
        throw new Error(
          tx(
            "انتهت جلسة الدخول. سجّل الدخول مرة أخرى.",
            "Oturumunuz sona erdi. Lütfen tekrar giriş yapın.",
          ),
        );
      }

      const name = editName.trim();
      const description = editDescription.trim();
      const price = Number(editPrice);
      const stock = Number(editStock);

      if (
        name.length < 2 ||
        name.length > 120 ||
        !Number.isFinite(price) ||
        price < 0 ||
        !Number.isInteger(stock) ||
        stock < 0 ||
        !["TRY", "USD", "EUR"].includes(editCurrency)
      ) {
        throw new Error(
          tx(
            "تحقق من بيانات المنتج والسعر والكمية.",
            "Ürün bilgilerini, fiyatını ve miktarını kontrol edin.",
          ),
        );
      }

      let imageUrl = editingProduct.image_url;

      if (selectedFile instanceof File && selectedFile.size > 0) {
        if (!ALLOWED_IMAGE_TYPES.includes(selectedFile.type)) {
          throw new Error(
            tx(
              "الصيغ المقبولة هي JPG وPNG وWebP فقط.",
              "Yalnızca JPG, PNG ve WebP biçimleri kabul edilir.",
            ),
          );
        }

        if (selectedFile.size > MAX_IMAGE_SIZE) {
          throw new Error(
            tx(
              "حجم الصورة يجب ألا يتجاوز 5 ميغابايت.",
              "Görsel boyutu 5 MB'ı aşmamalıdır.",
            ),
          );
        }

        const extension = extensionByType[selectedFile.type];
        const imagePath = `${authData.user.id}/${crypto.randomUUID()}.${extension}`;

        const { error: uploadError } = await supabase.storage
          .from("product-images")
          .upload(imagePath, selectedFile, {
            cacheControl: "3600",
            contentType: selectedFile.type,
            upsert: false,
          });

        if (uploadError) throw uploadError;

        uploadedImagePath = imagePath;

        const { data: publicData } = supabase.storage
          .from("product-images")
          .getPublicUrl(imagePath);

        imageUrl = publicData.publicUrl;
        replacedImage = true;
      }

      const { data, error } = await supabase
        .from("products")
        .update({
          name,
          description,
          price,
          currency: editCurrency,
          stock,
          image_url: imageUrl,
        })
        .eq("id", editingProduct.id)
        .select(productFields)
        .single();

      if (error) throw error;

      setProducts((current) =>
        current.map((product) =>
          product.id === editingProduct.id ? (data as Product) : product,
        ),
      );

      if (replacedImage && editingProduct.image_url) {
        const oldImagePath = getImagePathFromUrl(editingProduct.image_url);

        if (oldImagePath) {
          const { error: deleteOldError } = await supabase.storage
            .from("product-images")
            .remove([oldImagePath]);

          if (deleteOldError) {
            console.warn("Old image cleanup failed:", deleteOldError);
          }
        }
      }

      setEditingProduct(null);
      setEditImageName("");
      setMessage(tx("تم تحديث المنتج بنجاح.", "Ürün başarıyla güncellendi."));
      setMessageType("success");
    } catch (error) {
      console.error(error);

      if (uploadedImagePath) {
        await supabase.storage
          .from("product-images")
          .remove([uploadedImagePath]);
      }

      setMessage(
        error instanceof Error
          ? error.message
          : tx("تعذر تعديل المنتج.", "Ürün düzenlenemedi."),
      );

      setMessageType("error");
    } finally {
      setSavingEdit(false);
    }
  }

  async function toggleProduct(product: Product) {
    setUpdatingId(product.id);
    setMessage("");

    const { error } = await supabase
      .from("products")
      .update({ is_active: !product.is_active })
      .eq("id", product.id);

    if (error) {
      console.error(error);
      setMessage(tx("تعذر تغيير حالة المنتج.", "Ürün durumu değiştirilemedi."));
      setMessageType("error");
    } else {
      setProducts((current) =>
        current.map((item) =>
          item.id === product.id
            ? { ...item, is_active: !item.is_active }
            : item,
        ),
      );

      setMessage(tx("تم تحديث حالة المنتج.", "Ürün durumu güncellendi."));
      setMessageType("success");
    }

    setUpdatingId(null);
  }

  async function deleteProduct(product: Product) {
    const confirmed = window.confirm(
      isArabic
        ? `هل أنت متأكد من حذف المنتج "${product.name}"؟`
        : `"${product.name}" ürününü silmek istediğinizden emin misiniz?`,
    );

    if (!confirmed) return;

    setUpdatingId(product.id);

    const { error } = await supabase
      .from("products")
      .delete()
      .eq("id", product.id);

    if (error) {
      console.error(error);
      setMessage(tx("تعذر حذف المنتج.", "Ürün silinemedi."));
      setMessageType("error");
    } else {
      setProducts((current) =>
        current.filter((item) => item.id !== product.id),
      );

      if (product.image_url) {
        const imagePath = getImagePathFromUrl(product.image_url);

        if (imagePath) {
          const { error: imageError } = await supabase.storage
            .from("product-images")
            .remove([imagePath]);

          if (imageError) {
            console.warn("Image cleanup failed:", imageError);
          }
        }
      }

      setMessage(tx("تم حذف المنتج.", "Ürün silindi."));
      setMessageType("success");
    }

    setUpdatingId(null);
  }

  async function handleLogout() {
    await supabase.auth.signOut();
    router.replace("/merchant/login");
    router.refresh();
  }

  if (loading) {
    return (
      <main
        dir={direction}
        className="min-h-screen bg-slate-50 flex items-center justify-center"
      >
        {tx("جارٍ تحميل لوحة متجرك...", "Mağaza paneliniz yükleniyor...")}
      </main>
    );
  }

  if (!store) {
    return (
      <main
        dir={direction}
        className="min-h-screen bg-slate-50 flex items-center justify-center p-5"
      >
        <div className="bg-white rounded-3xl p-9 text-center max-w-md">
          <div className="text-5xl mb-5">🏪</div>
          <h1 className="text-2xl font-bold">
            {tx("لا يوجد متجر مرتبط بحسابك", "Hesabınıza bağlı bir mağaza yok")}
          </h1>
          <a
            href="/merchant"
            className="inline-block bg-orange-500 text-white px-6 py-3 rounded-xl mt-6"
          >
            {tx("تسجيل متجري", "Mağazamı kaydet")}
          </a>
        </div>
      </main>
    );
  }

  if (store.status !== "approved") {
    return (
      <main dir={direction} className="min-h-screen bg-slate-50">
        <header className="bg-[#14243b] text-white p-6 flex justify-between">
          <h1 className="font-bold">QATEM MARKET</h1>
          <button onClick={handleLogout}>
            {tx("تسجيل الخروج", "Çıkış yap")}
          </button>
        </header>

        <div className="max-w-2xl mx-auto px-5 py-20 text-center">
          <div className="text-6xl mb-6">⏳</div>
          <h2 className="text-3xl font-bold">{store.store_name}</h2>
          <p className="text-slate-500 mt-4 leading-8">
            {tx(
              "ستتمكن من إضافة المنتجات بعد موافقة الإدارة.",
              "Yönetim onayından sonra ürün ekleyebileceksiniz.",
            )}
          </p>
          <p className="text-orange-600 font-bold mt-5">
            {store.status === "rejected"
              ? tx("الطلب مرفوض", "Başvuru reddedildi")
              : tx("قيد المراجعة", "İnceleniyor")}
          </p>
        </div>
      </main>
    );
  }

  const activeCount = products.filter((p) => p.is_active).length;

  return (
    <main dir={direction} className="min-h-screen bg-slate-50">
      <header className="bg-[#14243b] text-white">
        <div className="max-w-7xl mx-auto px-5 py-5 flex items-center justify-between">
          <div>
            <div className="font-extrabold tracking-widest">QATEM MARKET</div>
            <p className="text-sm text-slate-400 mt-1">
              {tx("لوحة التاجر", "Mağaza Paneli")}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <a href="/" className="text-sm text-slate-300">
              {tx("عرض السوق", "Pazarı görüntüle")}
            </a>
            <button
              onClick={handleLogout}
              className="bg-white/10 px-4 py-3 rounded-xl text-sm"
            >
              {tx("خروج", "Çıkış")}
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-5 py-10">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <div>
            <p className="text-orange-600 font-semibold text-sm">
              {tx("مرحباً بك في متجرك", "Mağazanıza hoş geldiniz")}
            </p>
            <h1 className="text-3xl md:text-4xl font-extrabold text-[#14243b] mt-2">
              {store.store_name}
            </h1>
            <p className="text-slate-500 mt-2">
              {isArabic
                ? store.category
                : categoryLabelsTr[store.category] || store.category}{" "}
              · {store.city}
            </p>
          </div>

          <span className="bg-green-100 text-green-700 px-5 py-3 rounded-full text-sm font-bold">
            {tx("متجر معتمد ✓", "Onaylı mağaza ✓")}
          </span>
        </div>

        {message && (
          <div
            role="status"
            className={`rounded-xl p-4 mb-6 text-sm ${
              messageType === "success"
                ? "bg-green-50 text-green-800 border border-green-100"
                : "bg-red-50 text-red-700 border border-red-100"
            }`}
          >
            {message}
          </div>
        )}

        <div className="grid sm:grid-cols-3 gap-5 mb-10">
          <div className="bg-white border rounded-2xl p-6">
            <p className="text-slate-500 text-sm">
              {tx("إجمالي المنتجات", "Toplam ürün")}
            </p>
            <p className="text-3xl font-extrabold mt-3">{products.length}</p>
          </div>

          <div className="bg-white border rounded-2xl p-6">
            <p className="text-slate-500 text-sm">
              {tx("المنتجات النشطة", "Aktif ürün")}
            </p>
            <p className="text-3xl font-extrabold text-green-600 mt-3">
              {activeCount}
            </p>
          </div>

          <div className="bg-white border rounded-2xl p-6">
            <p className="text-slate-500 text-sm">
              {tx("حالة المتجر", "Mağaza durumu")}
            </p>
            <p className="text-xl font-extrabold text-green-600 mt-3">
              {tx("معتمد", "Onaylandı")}
            </p>
          </div>
        </div>

        <section className="bg-white border rounded-3xl p-6 md:p-8 mb-10">
          <div className="mb-7">
            <h2 className="text-2xl font-bold text-[#14243b]">
              {tx("إضافة منتج جديد", "Yeni ürün ekle")}
            </h2>
            <p className="text-slate-500 text-sm mt-2">
              {tx(
                "أضف معلومات المنتج وصورته ليظهر في السوق.",
                "Ürünün pazarda görünmesi için bilgilerini ve görselini ekleyin.",
              )}
            </p>
          </div>

          <form
            onSubmit={handleAddProduct}
            className="grid md:grid-cols-2 gap-5"
          >
            <div>
              <label className="block font-semibold text-slate-700 mb-2">
                {tx("اسم المنتج", "Ürün adı")}
              </label>
              <input
                name="name"
                type="text"
                required
                minLength={2}
                maxLength={120}
                placeholder={tx(
                  "مثلاً: قمصان رجالية",
                  "Örn.: Erkek gömlekleri",
                )}
                className="w-full border border-slate-200 rounded-xl px-4 py-4 outline-none focus:border-orange-500"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-2">
                {tx("السعر", "Fiyat")}
              </label>
              <input
                name="price"
                type="number"
                required
                min="0"
                step="0.01"
                placeholder={tx("أدخل السعر", "Fiyatı girin")}
                className="w-full border border-slate-200 rounded-xl px-4 py-4 outline-none focus:border-orange-500"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-2">
                {tx("العملة", "Para birimi")}
              </label>
              <select
                name="currency"
                defaultValue="TRY"
                className="w-full border border-slate-200 rounded-xl px-4 py-4 bg-white outline-none focus:border-orange-500"
              >
                <option value="TRY">
                  {tx("الليرة التركية (TRY)", "Türk lirası (TRY)")}
                </option>
                <option value="USD">
                  {tx("الدولار الأمريكي (USD)", "ABD doları (USD)")}
                </option>
                <option value="EUR">{tx("اليورو (EUR)", "Euro (EUR)")}</option>
              </select>
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-2">
                {tx("الكمية المتوفرة", "Mevcut miktar")}
              </label>
              <input
                name="stock"
                type="number"
                required
                min="0"
                step="1"
                defaultValue="0"
                className="w-full border border-slate-200 rounded-xl px-4 py-4 outline-none focus:border-orange-500"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block font-semibold text-slate-700 mb-2">
                {tx("صورة المنتج", "Ürün görseli")}
              </label>
              <div className="flex flex-wrap items-center gap-3 border border-slate-200 rounded-xl px-4 py-3 bg-white">
                <input
                  id="new-product-image"
                  name="image"
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  className="sr-only"
                  onChange={(event) =>
                    setNewImageName(event.target.files?.[0]?.name || "")
                  }
                />
                <label
                  htmlFor="new-product-image"
                  className="cursor-pointer bg-slate-100 hover:bg-slate-200 text-slate-800 px-4 py-2 rounded-lg text-sm font-semibold transition"
                >
                  {tx("اختيار صورة", "Görsel seç")}
                </label>
                <span className="text-sm text-slate-500 truncate">
                  {newImageName ||
                    tx("لم يتم اختيار أي ملف", "Henüz dosya seçilmedi")}
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-2">
                {tx(
                  "JPG أو PNG أو WebP — الحد الأقصى 5 ميغابايت.",
                  "JPG, PNG veya WebP — en fazla 5 MB.",
                )}
              </p>
            </div>

            <div className="md:col-span-2">
              <label className="block font-semibold text-slate-700 mb-2">
                {tx("وصف المنتج", "Ürün açıklaması")}
              </label>
              <textarea
                name="description"
                maxLength={2000}
                rows={4}
                placeholder={tx(
                  "اكتب تفاصيل المنتج ومواصفاته...",
                  "Ürün detaylarını ve özelliklerini yazın...",
                )}
                className="w-full border border-slate-200 rounded-xl px-4 py-4 outline-none focus:border-orange-500 resize-y"
              />
            </div>

            <div className="md:col-span-2">
              <button
                type="submit"
                disabled={saving}
                className="bg-orange-500 hover:bg-orange-600 disabled:bg-orange-300 text-white px-8 py-4 rounded-xl font-bold transition"
              >
                {saving
                  ? tx("جارٍ إضافة المنتج...", "Ürün ekleniyor...")
                  : tx("+ إضافة المنتج", "+ Ürün ekle")}
              </button>
            </div>
          </form>
        </section>

        {editingProduct && (
          <section className="bg-white border-2 border-orange-200 rounded-3xl p-6 md:p-8 mb-10">
            <div className="flex items-center justify-between gap-3 mb-7">
              <div>
                <span className="text-orange-600 text-sm font-bold">
                  {tx("وضع التعديل", "Düzenleme modu")}
                </span>
                <h2 className="text-2xl font-bold text-[#14243b] mt-2">
                  {tx("تعديل: ", "Düzenle: ")}
                  {editingProduct.name}
                </h2>
              </div>

              <button
                type="button"
                onClick={cancelEditing}
                className="text-slate-500 hover:text-red-600"
              >
                {tx("إلغاء ×", "İptal ×")}
              </button>
            </div>

            {editingProduct.image_url && (
              <div className="mb-6">
                <p className="text-sm text-slate-500 mb-3">
                  {tx("الصورة الحالية", "Mevcut görsel")}
                </p>
                <img
                  src={editingProduct.image_url}
                  alt={editingProduct.name}
                  className="w-40 h-40 object-cover rounded-2xl border"
                />
              </div>
            )}

            <form
              onSubmit={handleUpdateProduct}
              className="grid md:grid-cols-2 gap-5"
            >
              <div>
                <label className="block font-semibold text-slate-700 mb-2">
                  {tx("اسم المنتج", "Ürün adı")}
                </label>
                <input
                  required
                  minLength={2}
                  maxLength={120}
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  className="w-full border border-slate-200 rounded-xl px-4 py-4 outline-none focus:border-orange-500"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-2">
                  {tx("السعر", "Fiyat")}
                </label>
                <input
                  type="number"
                  required
                  min="0"
                  step="0.01"
                  value={editPrice}
                  onChange={(e) => setEditPrice(e.target.value)}
                  className="w-full border border-slate-200 rounded-xl px-4 py-4 outline-none focus:border-orange-500"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-2">
                  {tx("العملة", "Para birimi")}
                </label>
                <select
                  value={editCurrency}
                  onChange={(e) => setEditCurrency(e.target.value)}
                  className="w-full border border-slate-200 rounded-xl px-4 py-4 bg-white"
                >
                  <option value="TRY">
                    {tx("الليرة التركية (TRY)", "Türk lirası (TRY)")}
                  </option>
                  <option value="USD">
                    {tx("الدولار الأمريكي (USD)", "ABD doları (USD)")}
                  </option>
                  <option value="EUR">
                    {tx("اليورو (EUR)", "Euro (EUR)")}
                  </option>
                </select>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-2">
                  {tx("الكمية", "Miktar")}
                </label>
                <input
                  type="number"
                  required
                  min="0"
                  step="1"
                  value={editStock}
                  onChange={(e) => setEditStock(e.target.value)}
                  className="w-full border border-slate-200 rounded-xl px-4 py-4 outline-none focus:border-orange-500"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block font-semibold text-slate-700 mb-2">
                  {tx(
                    "استبدال الصورة (اختياري)",
                    "Görseli değiştir (isteğe bağlı)",
                  )}
                </label>
                <div className="flex flex-wrap items-center gap-3 border border-slate-200 rounded-xl px-4 py-3 bg-white">
                  <input
                    id="edit-product-image"
                    name="editImage"
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    className="sr-only"
                    onChange={(event) =>
                      setEditImageName(event.target.files?.[0]?.name || "")
                    }
                  />
                  <label
                    htmlFor="edit-product-image"
                    className="cursor-pointer bg-slate-100 hover:bg-slate-200 text-slate-800 px-4 py-2 rounded-lg text-sm font-semibold transition"
                  >
                    {tx("اختيار صورة", "Görsel seç")}
                  </label>
                  <span className="text-sm text-slate-500 truncate">
                    {editImageName ||
                      tx("لم يتم اختيار أي ملف", "Henüz dosya seçilmedi")}
                  </span>
                </div>
                <p className="text-xs text-slate-400 mt-2">
                  {tx(
                    "اتركه فارغاً للاحتفاظ بالصورة الحالية. الحد الأقصى 5 ميغابايت.",
                    "Mevcut görseli korumak için boş bırakın. En fazla 5 MB.",
                  )}
                </p>
              </div>

              <div className="md:col-span-2">
                <label className="block font-semibold text-slate-700 mb-2">
                  {tx("وصف المنتج", "Ürün açıklaması")}
                </label>
                <textarea
                  rows={4}
                  maxLength={2000}
                  value={editDescription}
                  onChange={(e) => setEditDescription(e.target.value)}
                  className="w-full border border-slate-200 rounded-xl px-4 py-4 outline-none focus:border-orange-500 resize-y"
                />
              </div>

              <div className="md:col-span-2 flex flex-wrap gap-3">
                <button
                  type="submit"
                  disabled={savingEdit}
                  className="bg-orange-500 hover:bg-orange-600 disabled:bg-orange-300 text-white px-8 py-4 rounded-xl font-bold transition"
                >
                  {savingEdit
                    ? tx(
                        "جارٍ حفظ التعديلات...",
                        "Değişiklikler kaydediliyor...",
                      )
                    : tx("حفظ التعديلات", "Değişiklikleri kaydet")}
                </button>

                <button
                  type="button"
                  onClick={cancelEditing}
                  disabled={savingEdit}
                  className="border border-slate-200 px-8 py-4 rounded-xl font-semibold"
                >
                  {tx("إلغاء", "İptal")}
                </button>
              </div>
            </form>
          </section>
        )}

        <section>
          <div className="flex flex-wrap justify-between items-center gap-3 mb-6">
            <div>
              <h2 className="text-2xl font-bold text-[#14243b]">
                {tx("منتجات متجري", "Mağazamın ürünleri")}
              </h2>
              <p className="text-slate-500 text-sm mt-2">
                {tx(
                  "تعديل المنتجات وإظهارها أو إخفاؤها وحذفها.",
                  "Ürünleri düzenleyin, gösterin, gizleyin veya silin.",
                )}
              </p>
            </div>

            <button
              onClick={() => void loadDashboard()}
              className="bg-white border px-4 py-3 rounded-xl text-sm"
            >
              {tx("تحديث ↻", "Yenile ↻")}
            </button>
          </div>

          {products.length === 0 ? (
            <div className="bg-white border rounded-2xl p-12 text-center">
              <div className="text-5xl mb-4">📦</div>
              <h3 className="text-xl font-bold">
                {tx("لم تضف أي منتجات بعد", "Henüz ürün eklemediniz")}
              </h3>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
              {products.map((product) => (
                <article
                  key={product.id}
                  className="bg-white border rounded-2xl overflow-hidden"
                >
                  {product.image_url ? (
                    <img
                      src={product.image_url}
                      alt={product.name}
                      className="w-full h-52 object-cover"
                    />
                  ) : (
                    <div className="w-full h-52 bg-slate-100 flex items-center justify-center text-6xl">
                      📦
                    </div>
                  )}

                  <div className="p-6">
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="font-bold text-lg">{product.name}</h3>

                      <span
                        className={`text-xs px-3 py-2 rounded-full ${
                          product.is_active
                            ? "bg-green-100 text-green-700"
                            : "bg-slate-100 text-slate-500"
                        }`}
                      >
                        {product.is_active
                          ? tx("نشط", "Aktif")
                          : tx("مخفي", "Gizli")}
                      </span>
                    </div>

                    <p className="text-slate-500 text-sm leading-7 mt-3">
                      {product.description ||
                        tx("لا يوجد وصف للمنتج.", "Ürün açıklaması yok.")}
                    </p>

                    <div className="border-t mt-5 pt-5">
                      <p className="text-orange-600 font-extrabold text-xl">
                        {Number(product.price).toLocaleString("tr-TR")}{" "}
                        {product.currency}
                      </p>
                      <p className="text-slate-500 text-sm mt-2">
                        {tx("الكمية: ", "Miktar: ")}
                        {product.stock}
                      </p>
                    </div>

                    <div className="grid grid-cols-2 gap-2 mt-5">
                      <button
                        type="button"
                        onClick={() => startEditing(product)}
                        className="bg-blue-50 text-blue-700 rounded-xl py-3 text-sm font-semibold hover:bg-blue-100 transition"
                      >
                        {tx("تعديل المنتج", "Ürünü düzenle")}
                      </button>

                      <button
                        type="button"
                        disabled={updatingId === product.id}
                        onClick={() => void toggleProduct(product)}
                        className="border rounded-xl py-3 text-sm font-semibold hover:bg-slate-50 disabled:opacity-50"
                      >
                        {product.is_active
                          ? tx("إخفاء", "Gizle")
                          : tx("إظهار", "Göster")}
                      </button>

                      <button
                        type="button"
                        disabled={updatingId === product.id}
                        onClick={() => void deleteProduct(product)}
                        className="col-span-2 bg-red-50 text-red-600 rounded-xl py-3 text-sm font-semibold hover:bg-red-100 disabled:opacity-50"
                      >
                        {tx("حذف المنتج", "Ürünü sil")}
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
