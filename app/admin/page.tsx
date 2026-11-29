"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase/client";

type ApplicationStatus = "pending" | "approved" | "rejected";

type MerchantApplication = {
  id: string;
  store_name: string;
  owner_name: string;
  category: string;
  phone: string;
  city: string;
  status: ApplicationStatus;
  created_at: string;
};

export default function AdminPage() {
  const router = useRouter();

  const [applications, setApplications] = useState<MerchantApplication[]>([]);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [forbidden, setForbidden] = useState(false);

  const loadDashboard = useCallback(async () => {
    setLoading(true);
    setError("");

    const { data: authData, error: authError } = await supabase.auth.getUser();

    if (authError || !authData.user) {
      router.replace("/admin/login");
      setLoading(false);
      return;
    }

    const { data: isAdmin, error: roleError } = await supabase.rpc("is_admin");

    if (roleError) {
      setError("تعذر التحقق من صلاحيات المدير. راجع إعدادات Supabase.");
      setLoading(false);
      return;
    }

    if (isAdmin !== true) {
      setForbidden(true);
      setLoading(false);
      return;
    }

    const { data, error: queryError } = await supabase
      .from("merchant_applications")
      .select(
        "id, store_name, owner_name, category, phone, city, status, created_at",
      )
      .order("created_at", { ascending: false });

    if (queryError) {
      setError("تعذر تحميل طلبات التجار.");
    } else {
      setApplications((data || []) as MerchantApplication[]);
    }

    setLoading(false);
  }, [router]);

  useEffect(() => {
    void loadDashboard();
  }, [loadDashboard]);

  async function changeStatus(id: string, status: ApplicationStatus) {
    setUpdatingId(id);
    setError("");

    const { error } = await supabase
      .from("merchant_applications")
      .update({ status })
      .eq("id", id);

    if (error) {
      setError("لم نتمكن من تحديث حالة الطلب.");
    } else {
      setApplications((current) =>
        current.map((application) =>
          application.id === id ? { ...application, status } : application,
        ),
      );
    }

    setUpdatingId(null);
  }

  async function handleLogout() {
    await supabase.auth.signOut();
    router.replace("/admin/login");
    router.refresh();
  }

  const pendingCount = applications.filter(
    (item) => item.status === "pending",
  ).length;

  const approvedCount = applications.filter(
    (item) => item.status === "approved",
  ).length;

  if (loading) {
    return (
      <main
        dir="rtl"
        className="min-h-screen bg-slate-50 flex items-center justify-center"
      >
        <p className="text-slate-600">جارٍ تحميل لوحة الإدارة...</p>
      </main>
    );
  }

  if (forbidden) {
    return (
      <main
        dir="rtl"
        className="min-h-screen bg-slate-50 flex items-center justify-center p-5"
      >
        <div className="bg-white rounded-2xl p-8 text-center max-w-md shadow-sm">
          <h1 className="text-xl font-bold text-red-600">
            ليس لديك صلاحية الدخول
          </h1>
          <p className="text-slate-500 mt-3">
            هذا الحساب ليس مسجلاً كمدير في QATEM MARKET.
          </p>
          <button
            onClick={handleLogout}
            className="mt-6 bg-[#14243b] text-white px-6 py-3 rounded-xl"
          >
            تسجيل الخروج
          </button>
        </div>
      </main>
    );
  }

  return (
    <main dir="rtl" className="min-h-screen bg-slate-50">
      <header className="bg-[#14243b] text-white">
        <div className="max-w-7xl mx-auto px-5 py-5 flex items-center justify-between">
          <div>
            <h1 className="text-xl font-extrabold">QATEM MARKET</h1>
            <p className="text-slate-400 text-sm mt-1">لوحة الإدارة</p>
          </div>

          <button
            onClick={handleLogout}
            className="bg-white/10 hover:bg-white/20 px-4 py-3 rounded-xl text-sm transition"
          >
            تسجيل الخروج
          </button>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-5 py-10">
        <div className="mb-9">
          <h2 className="text-3xl font-extrabold text-[#14243b]">
            أهلاً بك في لوحة الإدارة
          </h2>
          <p className="text-slate-500 mt-3">
            إدارة طلبات تسجيل التجار في سوق القتم.
          </p>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-100 text-red-700 rounded-xl p-4 mb-6">
            {error}
          </div>
        )}

        <div className="grid sm:grid-cols-3 gap-5 mb-10">
          <div className="bg-white rounded-2xl border border-slate-100 p-6">
            <p className="text-slate-500 text-sm">إجمالي الطلبات</p>
            <p className="text-3xl font-extrabold text-[#14243b] mt-3">
              {applications.length}
            </p>
          </div>

          <div className="bg-white rounded-2xl border border-slate-100 p-6">
            <p className="text-slate-500 text-sm">طلبات قيد المراجعة</p>
            <p className="text-3xl font-extrabold text-orange-500 mt-3">
              {pendingCount}
            </p>
          </div>

          <div className="bg-white rounded-2xl border border-slate-100 p-6">
            <p className="text-slate-500 text-sm">متاجر تمت الموافقة عليها</p>
            <p className="text-3xl font-extrabold text-green-600 mt-3">
              {approvedCount}
            </p>
          </div>
        </div>

        <div className="flex items-center justify-between gap-4 mb-5">
          <h2 className="text-xl font-bold text-[#14243b]">
            طلبات تسجيل المتاجر
          </h2>

          <button
            onClick={() => void loadDashboard()}
            className="border border-slate-200 bg-white px-4 py-2 rounded-xl text-sm hover:bg-slate-100 transition"
          >
            تحديث القائمة ↻
          </button>
        </div>

        {applications.length === 0 ? (
          <div className="bg-white rounded-2xl p-12 text-center border border-slate-100">
            <div className="text-5xl mb-4">🏪</div>
            <h3 className="font-bold text-lg">لا توجد طلبات حتى الآن</h3>
          </div>
        ) : (
          <div className="grid gap-5">
            {applications.map((application) => (
              <article
                key={application.id}
                className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h3 className="text-xl font-bold text-[#14243b]">
                    {application.store_name}
                  </h3>

                  <span
                    className={`text-xs font-bold px-4 py-2 rounded-full ${
                      application.status === "approved"
                        ? "bg-green-100 text-green-700"
                        : application.status === "rejected"
                          ? "bg-red-100 text-red-700"
                          : "bg-orange-100 text-orange-700"
                    }`}
                  >
                    {application.status === "approved"
                      ? "مقبول"
                      : application.status === "rejected"
                        ? "مرفوض"
                        : "قيد المراجعة"}
                  </span>
                </div>

                <div className="grid sm:grid-cols-2 gap-4 mt-6 text-sm">
                  <p>
                    <span className="text-slate-400">صاحب المتجر: </span>
                    {application.owner_name}
                  </p>

                  <p>
                    <span className="text-slate-400">التخصص: </span>
                    {application.category}
                  </p>

                  <p>
                    <span className="text-slate-400">الهاتف: </span>
                    {application.phone}
                  </p>

                  <p>
                    <span className="text-slate-400">الموقع: </span>
                    {application.city}
                  </p>
                </div>

                <div className="flex flex-wrap gap-3 mt-6 border-t border-slate-100 pt-5">
                  <button
                    disabled={
                      updatingId === application.id ||
                      application.status === "approved"
                    }
                    onClick={() =>
                      void changeStatus(application.id, "approved")
                    }
                    className="bg-green-600 hover:bg-green-700 disabled:opacity-50 text-white px-5 py-3 rounded-xl text-sm font-semibold transition"
                  >
                    موافقة على المتجر
                  </button>

                  <button
                    disabled={
                      updatingId === application.id ||
                      application.status === "rejected"
                    }
                    onClick={() =>
                      void changeStatus(application.id, "rejected")
                    }
                    className="bg-red-600 hover:bg-red-700 disabled:opacity-50 text-white px-5 py-3 rounded-xl text-sm font-semibold transition"
                  >
                    رفض الطلب
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
