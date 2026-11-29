"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase/client";
import { useLanguage } from "@/lib/i18n/LanguageProvider";

export default function MerchantLoginPage() {
  const router = useRouter();
  const { language, direction } = useLanguage();
  const isArabic = language === "ar";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  async function redirectMerchant(userId: string) {
    const { data, error } = await supabase
      .from("merchant_applications")
      .select("id, status")
      .eq("owner_user_id", userId)
      .order("created_at", { ascending: false })
      .limit(1)
      .maybeSingle();

    if (error) {
      console.error("Merchant application lookup:", error);
      router.replace("/merchant");
      router.refresh();
      return;
    }

    if (data?.status === "approved") {
      router.replace("/merchant/dashboard");
    } else {
      // لا يوجد متجر، أو الطلب قيد المراجعة، أو مرفوض
      router.replace("/merchant");
    }

    router.refresh();
  }

  // إذا كان المستخدم مسجل الدخول مسبقاً
  useEffect(() => {
    let active = true;

    async function checkSession() {
      const { data, error } = await supabase.auth.getUser();

      if (!active || error || !data.user) return;

      await redirectMerchant(data.user.id);
    }

    void checkSession();

    return () => {
      active = false;
    };
  }, []);

  async function handleLogin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (loading) return;

    setLoading(true);
    setMessage("");

    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });

      if (error) {
        throw error;
      }

      if (!data.user) {
        throw new Error("LOGIN_FAILED");
      }

      await redirectMerchant(data.user.id);
    } catch (error) {
      console.error("Merchant login error:", error);

      const rawMessage =
        error instanceof Error ? error.message.toLowerCase() : "";

      if (
        rawMessage.includes("email not confirmed") ||
        rawMessage.includes("email_not_confirmed")
      ) {
        setMessage(
          isArabic
            ? "يجب تأكيد بريدك الإلكتروني أولاً. افتح رسالة التأكيد التي أرسلناها إليك."
            : "Önce e-posta adresinizi doğrulayın. Gönderdiğimiz doğrulama e-postasını açın.",
        );
      } else {
        setMessage(
          isArabic
            ? "البريد الإلكتروني أو كلمة المرور غير صحيحة. تأكد من البيانات وحاول مجدداً."
            : "E-posta adresi veya şifre hatalı. Bilgilerinizi kontrol edip tekrar deneyin.",
        );
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <main
      dir={direction}
      className="min-h-screen bg-slate-50 flex items-center justify-center px-5 py-12"
    >
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-3">
            <div className="bg-[#14243b] text-white w-12 h-12 rounded-xl flex items-center justify-center font-bold text-xl">
              Q
            </div>
            <div className="text-right">
              <div className="font-extrabold tracking-widest text-lg text-[#14243b]">
                QATEM
              </div>
              <div className="text-[10px] text-slate-400 tracking-[4px]">
                MARKET
              </div>
            </div>
          </Link>
        </div>

        <section className="bg-white border border-slate-100 shadow-sm rounded-3xl p-7 md:p-9">
          <div className="text-center mb-8">
            <div className="text-5xl mb-4">👋</div>

            <h1 className="text-2xl font-extrabold text-[#14243b]">
              {isArabic ? "تسجيل دخول التاجر" : "Satıcı Girişi"}
            </h1>

            <p className="text-slate-500 mt-3 leading-7">
              {isArabic
                ? "أدخل بيانات حسابك للوصول إلى متجرك."
                : "Mağazanıza erişmek için hesap bilgilerinizi girin."}
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label className="block font-semibold text-slate-700 mb-2">
                {isArabic ? "البريد الإلكتروني" : "E-posta"}
              </label>

              <input
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder={
                  isArabic
                    ? "أدخل بريدك الإلكتروني"
                    : "E-posta adresinizi girin"
                }
                className="w-full border border-slate-200 rounded-xl px-4 py-4 outline-none focus:border-orange-500"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-2">
                {isArabic ? "كلمة المرور" : "Şifre"}
              </label>

              <input
                type="password"
                required
                autoComplete="current-password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder={isArabic ? "أدخل كلمة المرور" : "Şifrenizi girin"}
                className="w-full border border-slate-200 rounded-xl px-4 py-4 outline-none focus:border-orange-500"
              />
            </div>

            {message && (
              <div
                role="alert"
                className="bg-red-50 border border-red-100 text-red-700 rounded-xl p-4 text-sm leading-7"
              >
                {message}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-orange-500 hover:bg-orange-600 disabled:bg-orange-300 text-white py-4 rounded-xl font-bold transition"
            >
              {loading
                ? isArabic
                  ? "جارٍ تسجيل الدخول..."
                  : "Giriş yapılıyor..."
                : isArabic
                  ? "تسجيل الدخول"
                  : "Giriş Yap"}
            </button>
          </form>

          <div className="border-t border-slate-100 mt-7 pt-6 text-center">
            <p className="text-slate-500 text-sm">
              {isArabic ? "ليس لديك حساب بعد؟" : "Henüz hesabınız yok mu?"}
            </p>

            <Link
              href="/merchant/register"
              className="inline-block text-orange-600 hover:text-orange-700 font-bold mt-3"
            >
              {isArabic ? "إنشاء حساب تاجر جديد" : "Yeni Satıcı Hesabı Oluştur"}
            </Link>
          </div>

          <div className="text-center mt-6">
            <Link
              href="/"
              className="text-sm text-slate-400 hover:text-slate-600"
            >
              {isArabic ? "العودة إلى السوق" : "Ana Sayfaya Dön"}
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
