"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase/client";

export default function AdminLoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleLogin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (loading) return;

    setLoading(true);
    setError("");

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      setError("البريد الإلكتروني أو كلمة المرور غير صحيحة.");
      setLoading(false);
      return;
    }

    router.replace("/admin");
    router.refresh();
  }

  return (
    <main
      dir="rtl"
      className="min-h-screen bg-slate-50 flex items-center justify-center px-5 py-12"
    >
      <div className="w-full max-w-md bg-white rounded-3xl border border-slate-100 shadow-lg p-8 md:p-10">
        <div className="text-center mb-9">
          <div className="w-16 h-16 bg-[#14243b] text-white rounded-2xl flex items-center justify-center text-3xl font-bold mx-auto">
            Q
          </div>

          <h1 className="text-2xl font-extrabold text-[#14243b] mt-6">
            إدارة QATEM MARKET
          </h1>

          <p className="text-slate-500 text-sm mt-3">
            سجّل الدخول للوصول إلى لوحة الإدارة.
          </p>
        </div>

        <form onSubmit={handleLogin} className="space-y-5">
          <div>
            <label className="block font-semibold text-slate-700 mb-2">
              البريد الإلكتروني
            </label>

            <input
              type="email"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="أدخل بريدك الإلكتروني"
              className="w-full border border-slate-200 rounded-xl px-4 py-4 outline-none focus:border-orange-500 transition"
            />
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-2">
              كلمة المرور
            </label>

            <input
              type="password"
              required
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="أدخل كلمة المرور"
              className="w-full border border-slate-200 rounded-xl px-4 py-4 outline-none focus:border-orange-500 transition"
            />
          </div>

          {error && (
            <div className="bg-red-50 border border-red-100 text-red-700 rounded-xl p-4 text-sm">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-orange-500 hover:bg-orange-600 disabled:bg-orange-300 text-white py-4 rounded-xl font-bold transition"
          >
            {loading ? "جارٍ تسجيل الدخول..." : "تسجيل الدخول"}
          </button>
        </form>

        <a
          href="/"
          className="block text-center text-sm text-slate-500 mt-7 hover:text-orange-500"
        >
          العودة إلى الموقع الرئيسي
        </a>
      </div>
    </main>
  );
}
