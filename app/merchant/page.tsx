"use client";

import { useEffect, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase/client";

type MerchantApplication = {
  id: string;
  store_name: string;
  owner_name: string;
  category: string;
  phone: string;
  city: string;
  status: "pending" | "approved" | "rejected";
  created_at: string;
};

export default function MerchantPage() {
  const router = useRouter();

  const [userId, setUserId] = useState("");
  const [authChecking, setAuthChecking] = useState(true);
  const [application, setApplication] = useState<MerchantApplication | null>(
    null,
  );

  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState<"success" | "error" | "">("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let active = true;

    async function loadAccount() {
      const { data, error } = await supabase.auth.getUser();

      if (!active) return;

      if (error || !data.user) {
        setUserId("");
        setAuthChecking(false);
        return;
      }

      setUserId(data.user.id);

      const { data: existingApplication, error: queryError } = await supabase
        .from("merchant_applications")
        .select(
          "id, store_name, owner_name, category, phone, city, status, created_at",
        )
        .eq("owner_user_id", data.user.id)
        .maybeSingle();

      if (!active) return;

      if (queryError) {
        console.error(queryError);
        setMessage("تعذر تحميل بيانات متجرك. حاول تحديث الصفحة.");
        setMessageType("error");
      } else if (existingApplication) {
        const currentApplication = existingApplication as MerchantApplication;

        setApplication(currentApplication);

        // تحويل التاجر مباشرة إلى لوحة الإدارة بعد الموافقة.
        if (currentApplication.status === "approved") {
          router.replace("/merchant/dashboard");
          return;
        }
      }

      setAuthChecking(false);
    }

    void loadAccount();

    return () => {
      active = false;
    };
  }, [router]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (loading || !userId) return;

    setLoading(true);
    setMessage("");

    const form = event.currentTarget;
    const formData = new FormData(form);

    const newApplication = {
      store_name: String(formData.get("storeName") || "").trim(),
      owner_name: String(formData.get("ownerName") || "").trim(),
      category: String(formData.get("category") || ""),
      phone: String(formData.get("phone") || "").trim(),
      city: String(formData.get("city") || "").trim(),
      owner_user_id: userId,
    };

    try {
      const { data: currentUser } = await supabase.auth.getUser();

      if (!currentUser.user || currentUser.user.id !== userId) {
        throw new Error("انتهت جلسة تسجيل الدخول. سجّل الدخول مرة أخرى.");
      }

      const { data: existing, error: checkError } = await supabase
        .from("merchant_applications")
        .select("id")
        .eq("owner_user_id", userId)
        .maybeSingle();

      if (checkError) throw checkError;

      if (existing) {
        throw new Error("لديك طلب متجر مسجل بالفعل.");
      }

      const { data, error } = await supabase
        .from("merchant_applications")
        .insert(newApplication)
        .select(
          "id, store_name, owner_name, category, phone, city, status, created_at",
        )
        .single();

      if (error) throw error;

      setApplication(data as MerchantApplication);
      setMessage("تم إرسال طلب متجرك بنجاح، وهو الآن قيد مراجعة الإدارة.");
      setMessageType("success");
      form.reset();
    } catch (error) {
      console.error("Merchant application error:", error);

      setMessage(
        error instanceof Error
          ? error.message
          : "تعذر إرسال الطلب. حاول مرة أخرى.",
      );
      setMessageType("error");
    } finally {
      setLoading(false);
    }
  }

  async function handleLogout() {
    await supabase.auth.signOut();
    window.location.href = "/merchant/register";
  }

  const statusLabel = application
    ? application.status === "approved"
      ? "تمت الموافقة على متجرك"
      : application.status === "rejected"
        ? "تم رفض الطلب"
        : "طلبك قيد المراجعة"
    : "";

  return (
    <main dir="rtl" className="min-h-screen bg-slate-50">
      <header className="bg-[#14243b] text-white">
        <div className="max-w-6xl mx-auto px-5 py-5 flex items-center justify-between">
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

          {userId && (
            <button
              onClick={handleLogout}
              className="text-sm text-slate-300 hover:text-white"
            >
              تسجيل الخروج
            </button>
          )}
        </div>
      </header>

      <section className="max-w-3xl mx-auto px-5 py-14 md:py-20">
        {authChecking ? (
          <div className="bg-white rounded-3xl p-10 text-center text-slate-500">
            جارٍ التحقق من حسابك...
          </div>
        ) : !userId ? (
          <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-8 text-center">
            <div className="text-5xl mb-5">🔐</div>

            <h1 className="text-2xl font-extrabold text-[#14243b]">
              سجّل الدخول أولاً
            </h1>

            <p className="text-slate-500 leading-8 mt-4">
              تحتاج إلى حساب تاجر مسجل الدخول حتى تتمكن من إضافة متجرك.
            </p>

            <a
              href="/merchant/register"
              className="inline-block bg-orange-500 hover:bg-orange-600 text-white px-7 py-4 rounded-xl font-bold mt-7 transition"
            >
              إنشاء حساب تاجر
            </a>
          </div>
        ) : application ? (
          <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-7 md:p-10">
            <div className="text-center">
              <div className="text-5xl mb-5">
                {application.status === "approved"
                  ? "🏪"
                  : application.status === "rejected"
                    ? "📋"
                    : "⏳"}
              </div>

              <h1 className="text-3xl font-extrabold text-[#14243b]">
                {application.store_name}
              </h1>

              <p className="text-slate-500 mt-3">لوحة متجرك في QATEM MARKET</p>

              <span
                className={`inline-block mt-6 px-5 py-3 rounded-full text-sm font-bold ${
                  application.status === "approved"
                    ? "bg-green-100 text-green-700"
                    : application.status === "rejected"
                      ? "bg-red-100 text-red-700"
                      : "bg-orange-100 text-orange-700"
                }`}
              >
                {statusLabel}
              </span>
            </div>

            <div className="bg-slate-50 rounded-2xl p-6 mt-8 space-y-4">
              <p>
                <span className="text-slate-400">صاحب المتجر: </span>
                {application.owner_name}
              </p>
              <p>
                <span className="text-slate-400">التخصص: </span>
                {application.category}
              </p>
              <p>
                <span className="text-slate-400">رقم التواصل: </span>
                {application.phone}
              </p>
              <p>
                <span className="text-slate-400">الموقع: </span>
                {application.city}
              </p>
            </div>

            {application.status === "approved" ? (
              <div className="mt-7 text-center">
                <p className="text-green-700 text-sm mb-5">
                  تم اعتماد متجرك بنجاح. يمكنك الآن إدارة منتجاتك وأسعارك.
                </p>

                <button
                  onClick={() => router.push("/merchant/dashboard")}
                  className="w-full bg-green-600 hover:bg-green-700 text-white py-4 rounded-xl font-bold transition"
                >
                  دخول لوحة إدارة المتجر
                </button>
              </div>
            ) : (
              <p className="text-slate-500 text-sm leading-7 mt-6 text-center">
                {application.status === "rejected"
                  ? "يمكنك التواصل مع إدارة المنصة لمعرفة تفاصيل القرار."
                  : "ستتمكن من إدارة متجرك وإضافة المنتجات بعد موافقة الإدارة."}
              </p>
            )}
          </div>
        ) : (
          <>
            <div className="text-center mb-10">
              <span className="inline-block bg-orange-100 text-orange-700 px-4 py-2 rounded-full text-sm font-semibold mb-5">
                حساب التاجر متصل
              </span>

              <h1 className="text-3xl md:text-4xl font-extrabold text-[#14243b]">
                سجّل متجرك معنا
              </h1>

              <p className="text-slate-500 mt-4 leading-8">
                بيانات متجرك سترتبط بحسابك الشخصي ولن يستطيع تاجر آخر تعديلها.
              </p>
            </div>

            <form
              onSubmit={handleSubmit}
              className="bg-white rounded-3xl border border-slate-100 shadow-sm p-6 md:p-10 space-y-6"
            >
              <div>
                <label className="block font-semibold text-slate-700 mb-2">
                  اسم المتجر
                </label>
                <input
                  name="storeName"
                  type="text"
                  required
                  minLength={2}
                  maxLength={120}
                  placeholder="أدخل اسم المتجر"
                  className="w-full border border-slate-200 rounded-xl px-4 py-4 outline-none focus:border-orange-500 transition"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-2">
                  اسم صاحب المتجر
                </label>
                <input
                  name="ownerName"
                  type="text"
                  required
                  minLength={2}
                  maxLength={120}
                  placeholder="أدخل اسم التاجر"
                  className="w-full border border-slate-200 rounded-xl px-4 py-4 outline-none focus:border-orange-500 transition"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-2">
                  تخصص المتجر
                </label>
                <select
                  name="category"
                  required
                  defaultValue=""
                  className="w-full border border-slate-200 rounded-xl px-4 py-4 bg-white outline-none focus:border-orange-500 transition"
                >
                  <option value="" disabled>
                    اختر تخصص المتجر
                  </option>
                  <option value="الملابس">الملابس</option>
                  <option value="الحقائب">الحقائب</option>
                  <option value="الأحذية">الأحذية</option>
                  <option value="الإكسسوارات">الإكسسوارات</option>
                  <option value="المنزل">المنزل</option>
                  <option value="الإلكترونيات">الإلكترونيات</option>
                  <option value="العناية والتجميل">العناية والتجميل</option>
                  <option value="منتجات متنوعة">منتجات متنوعة</option>
                </select>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-2">
                  رقم الهاتف أو واتساب
                </label>
                <input
                  name="phone"
                  type="tel"
                  required
                  minLength={7}
                  maxLength={25}
                  placeholder="مثلاً: 05XXXXXXXXX"
                  className="w-full border border-slate-200 rounded-xl px-4 py-4 outline-none focus:border-orange-500 transition"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-2">
                  المدينة أو المنطقة
                </label>
                <input
                  name="city"
                  type="text"
                  required
                  minLength={2}
                  maxLength={100}
                  placeholder="أدخل موقع المتجر"
                  className="w-full border border-slate-200 rounded-xl px-4 py-4 outline-none focus:border-orange-500 transition"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-orange-500 hover:bg-orange-600 disabled:bg-orange-300 text-white py-4 rounded-xl font-bold transition"
              >
                {loading ? "جارٍ إرسال الطلب..." : "إرسال بيانات المتجر"}
              </button>

              {message && (
                <div
                  role="status"
                  className={`rounded-xl p-4 text-sm leading-7 ${
                    messageType === "success"
                      ? "bg-green-50 border border-green-100 text-green-800"
                      : "bg-red-50 border border-red-100 text-red-700"
                  }`}
                >
                  {message}
                </div>
              )}
            </form>
          </>
        )}

        <p className="text-center text-slate-400 text-sm mt-7">
          QATEM MARKET — سوق الجملة أصبح أقرب.
        </p>
      </section>
    </main>
  );
}
