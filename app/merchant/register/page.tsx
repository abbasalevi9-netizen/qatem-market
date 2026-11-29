"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase/client";
import { useLanguage } from "@/lib/i18n/LanguageProvider";

export default function MerchantRegisterPage() {
  const router = useRouter();
  const { language, direction } = useLanguage();
  const isArabic = language === "ar";

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState<"success" | "error">("error");
  const [alreadyExists, setAlreadyExists] = useState(false);

  // إذا كان المستخدم مسجل الدخول بالفعل، لا نطلب منه إنشاء حساب جديد
  useEffect(() => {
    let active = true;

    async function checkSession() {
      const { data, error } = await supabase.auth.getUser();

      if (!active || error || !data.user) return;

      router.replace("/merchant");
      router.refresh();
    }

    void checkSession();

    return () => {
      active = false;
    };
  }, [router]);

  async function handleRegister(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (loading) return;

    setMessage("");
    setAlreadyExists(false);

    if (password.length < 8) {
      setMessage(
        isArabic
          ? "كلمة المرور يجب أن تكون 8 أحرف على الأقل."
          : "Şifre en az 8 karakter olmalıdır.",
      );
      setMessageType("error");
      return;
    }

    if (password !== confirmPassword) {
      setMessage(
        isArabic ? "كلمتا المرور غير متطابقتين." : "Şifreler eşleşmiyor.",
      );
      setMessageType("error");
      return;
    }

    setLoading(true);

    try {
      const { data, error } = await supabase.auth.signUp({
        email: email.trim(),
        password,
        options: {
          data: {
            full_name: fullName.trim(),
            account_type: "merchant",
          },
        },
      });

      if (error) {
        const errorText = error.message.toLowerCase();

        const duplicateEmail =
          errorText.includes("already registered") ||
          errorText.includes("already exists") ||
          errorText.includes("user already") ||
          errorText.includes("duplicate");

        if (duplicateEmail) {
          setAlreadyExists(true);
          setMessage(
            isArabic
              ? "هذا البريد الإلكتروني لديه حساب بالفعل. لا تحتاج إلى إنشاء حساب جديد، سجّل الدخول بنفس البريد وكلمة المرور."
              : "Bu e-posta adresiyle zaten bir hesap var. Yeni hesap oluşturmanıza gerek yok. Aynı e-posta ve şifreyle giriş yapın.",
          );
          setMessageType("error");
          return;
        }

        throw error;
      }

      if (data.session) {
        setMessageType("success");
        setMessage(
          isArabic
            ? "تم إنشاء حسابك بنجاح. سننقلك الآن لإضافة بيانات متجرك."
            : "Hesabınız başarıyla oluşturuldu. Şimdi mağaza bilgilerinizi ekleyeceksiniz.",
        );

        router.replace("/merchant");
        router.refresh();
        return;
      }

      // إذا كان تأكيد البريد الإلكتروني مفعلاً في Supabase
      setMessageType("success");
      setMessage(
        isArabic
          ? "تم إنشاء الحساب. أرسلنا رسالة إلى بريدك الإلكتروني. افتح الرسالة وأكد بريدك، ثم ارجع لتسجيل الدخول."
          : "Hesabınız oluşturuldu. E-posta adresinize bir doğrulama mesajı gönderdik. E-postanızı onaylayın, ardından giriş yapın.",
      );
    } catch (error) {
      console.error("Merchant registration error:", error);

      setMessage(
        isArabic
          ? "تعذر إنشاء الحساب حالياً. تحقق من البيانات وحاول مرة أخرى."
          : "Hesap şu anda oluşturulamadı. Bilgilerinizi kontrol edip tekrar deneyin.",
      );
      setMessageType("error");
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
            <div className="text-5xl mb-4">🏪</div>

            <h1 className="text-2xl font-extrabold text-[#14243b]">
              {isArabic ? "إنشاء حساب تاجر" : "Satıcı Hesabı Oluştur"}
            </h1>

            <p className="text-slate-500 mt-3 leading-7">
              {isArabic
                ? "أنشئ حسابك لتتمكن من تسجيل متجرك والبيع في QATEM MARKET."
                : "Mağazanızı kaydetmek ve QATEM MARKET'te satış yapmak için hesap oluşturun."}
            </p>
          </div>

          <form onSubmit={handleRegister} className="space-y-5">
            <div>
              <label className="block font-semibold text-slate-700 mb-2">
                {isArabic ? "الاسم الكامل" : "Ad Soyad"}
              </label>

              <input
                type="text"
                required
                minLength={2}
                maxLength={120}
                autoComplete="name"
                value={fullName}
                onChange={(event) => setFullName(event.target.value)}
                placeholder={
                  isArabic ? "أدخل اسمك الكامل" : "Adınızı ve soyadınızı girin"
                }
                className="w-full border border-slate-200 rounded-xl px-4 py-4 outline-none focus:border-orange-500"
              />
            </div>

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
                minLength={8}
                autoComplete="new-password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder={isArabic ? "8 أحرف على الأقل" : "En az 8 karakter"}
                className="w-full border border-slate-200 rounded-xl px-4 py-4 outline-none focus:border-orange-500"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-2">
                {isArabic ? "تأكيد كلمة المرور" : "Şifreyi Onayla"}
              </label>

              <input
                type="password"
                required
                minLength={8}
                autoComplete="new-password"
                value={confirmPassword}
                onChange={(event) => setConfirmPassword(event.target.value)}
                placeholder={
                  isArabic ? "أعد كتابة كلمة المرور" : "Şifrenizi tekrar girin"
                }
                className="w-full border border-slate-200 rounded-xl px-4 py-4 outline-none focus:border-orange-500"
              />
            </div>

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

                {alreadyExists && (
                  <Link
                    href="/merchant/login"
                    className="block mt-3 font-bold text-orange-600 underline"
                  >
                    {isArabic
                      ? "الانتقال إلى تسجيل الدخول"
                      : "Giriş sayfasına git"}
                  </Link>
                )}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-orange-500 hover:bg-orange-600 disabled:bg-orange-300 text-white py-4 rounded-xl font-bold transition"
            >
              {loading
                ? isArabic
                  ? "جارٍ إنشاء الحساب..."
                  : "Hesap oluşturuluyor..."
                : isArabic
                  ? "إنشاء الحساب"
                  : "Hesap Oluştur"}
            </button>
          </form>

          <div className="border-t border-slate-100 mt-7 pt-6 text-center">
            <p className="text-slate-500 text-sm">
              {isArabic ? "لديك حساب بالفعل؟" : "Zaten hesabınız var mı?"}
            </p>

            <Link
              href="/merchant/login"
              className="inline-block text-orange-600 hover:text-orange-700 font-bold mt-3"
            >
              {isArabic ? "تسجيل الدخول" : "Giriş Yap"}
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
