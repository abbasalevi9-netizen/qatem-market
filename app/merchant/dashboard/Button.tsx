"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabase/client";
import { useLanguage } from "@/lib/i18n/LanguageProvider";

type Props = {
  onNavigate?: () => void;
};

export default function MerchantDashboardButton({ onNavigate }: Props) {
  const [userId, setUserId] = useState<string | null>(null);
  const [hasApprovedStore, setHasApprovedStore] = useState(false);
  const [checking, setChecking] = useState(true);

  const { t, language } = useLanguage();

  useEffect(() => {
    let active = true;

    async function loadUser() {
      const { data, error } = await supabase.auth.getUser();

      if (!active) return;

      setUserId(error ? null : (data.user?.id ?? null));
    }

    void loadUser();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (active) {
        setUserId(session?.user?.id ?? null);
      }
    });

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, []);

  useEffect(() => {
    let active = true;

    async function checkStore() {
      setChecking(true);
      setHasApprovedStore(false);

      if (!userId) {
        setChecking(false);
        return;
      }

      const { data, error } = await supabase
        .from("merchant_applications")
        .select("id")
        .eq("owner_user_id", userId)
        .eq("status", "approved")
        .limit(1)
        .maybeSingle();

      if (!active) return;

      if (error) {
        console.error("Merchant check error:", error);
      }

      setHasApprovedStore(!error && !!data);
      setChecking(false);
    }

    void checkStore();

    return () => {
      active = false;
    };
  }, [userId]);

  if (checking) return null;

  return (
    <Link
      href={hasApprovedStore ? "/merchant/dashboard" : "/merchant/register"}
      onClick={onNavigate}
      className={
        hasApprovedStore
          ? "inline-flex items-center justify-center gap-2 bg-orange-500 hover:bg-orange-600 text-white px-5 py-3 rounded-xl text-sm font-semibold transition"
          : "inline-flex items-center justify-center bg-[#14243b] text-white px-5 py-3 rounded-xl text-sm font-semibold hover:bg-slate-800 transition"
      }
    >
      {hasApprovedStore ? (
        <>
          <span>🏪</span>
          {language === "ar" ? "لوحة متجري" : "Mağaza Panelim"}
        </>
      ) : (
        t("nav.registerStore")
      )}
    </Link>
  );
}
