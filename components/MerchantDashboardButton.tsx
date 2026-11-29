"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabase/client";
import { useLanguage } from "@/lib/i18n/LanguageProvider";

type Props = {
  onNavigate?: () => void;
};

type AccountStatus =
  | "checking"
  | "guest"
  | "no-store"
  | "pending"
  | "rejected"
  | "approved"
  | "error";

export default function MerchantDashboardButton({ onNavigate }: Props) {
  const { language } = useLanguage();

  const [userId, setUserId] = useState<string | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [status, setStatus] = useState<AccountStatus>("checking");

  const isArabic = language === "ar";

  // متابعة تسجيل الدخول والخروج
  useEffect(() => {
    let active = true;

    async function loadUser() {
      const { data, error } = await supabase.auth.getUser();

      if (!active) return;

      setUserId(error ? null : (data.user?.id ?? null));
      setAuthReady(true);
    }

    void loadUser();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!active) return;

      setUserId(session?.user?.id ?? null);
      setAuthReady(true);
    });

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, []);

  // التحقق من حالة متجر المستخدم
  useEffect(() => {
    let active = true;

    async function checkStore() {
      if (!authReady) return;

      if (!userId) {
        setStatus("guest");
        return;
      }

      setStatus("checking");

      const { data, error } = await supabase
        .from("merchant_applications")
        .select("id, status")
        .eq("owner_user_id", userId)
        .order("created_at", { ascending: false })
        .limit(1)
        .maybeSingle();

      if (!active) return;

      if (error) {
        console.error("Merchant application check:", error);
        setStatus("error");
        return;
      }

      if (!data) {
        setStatus("no-store");
        return;
      }

      if (data.status === "approved") {
        setStatus("approved");
      } else if (data.status === "rejected") {
        setStatus("rejected");
      } else {
        setStatus("pending");
      }
    }

    void checkStore();

    return () => {
      active = false;
    };
  }, [userId, authReady]);

  if (!authReady || status === "checking") return null;

  let href = "/merchant/login";
  let label = isArabic ? "دخول التاجر" : "Satıcı Girişi";
  let buttonClass =
    "inline-flex items-center justify-center bg-[#14243b] hover:bg-slate-800 text-white px-5 py-3 rounded-xl text-sm font-semibold transition";

  if (status === "approved") {
    href = "/merchant/dashboard";
    label = isArabic ? "🏪 لوحة متجري" : "🏪 Mağaza Panelim";
    buttonClass =
      "inline-flex items-center justify-center bg-orange-500 hover:bg-orange-600 text-white px-5 py-3 rounded-xl text-sm font-semibold transition";
  } else if (
    status === "pending" ||
    status === "rejected" ||
    status === "error"
  ) {
    href = "/merchant";
    label = isArabic ? "متابعة طلب متجري" : "Mağaza Başvurumu Gör";
  } else if (status === "no-store") {
    href = "/merchant";
    label = isArabic ? "إضافة متجري" : "Mağazamı Ekle";
  }

  return (
    <Link href={href} onClick={onNavigate} className={buttonClass}>
      {label}
    </Link>
  );
}
