"use client";

import { useEffect, useSyncExternalStore } from "react";
import { WifiOff } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { UI_COPY, t } from "@/lib/i18n";

function subscribeOnline(callback: () => void) {
  window.addEventListener("online", callback);
  window.addEventListener("offline", callback);
  return () => {
    window.removeEventListener("online", callback);
    window.removeEventListener("offline", callback);
  };
}

function getOnlineSnapshot() {
  return navigator.onLine;
}

function getServerOnlineSnapshot() {
  return true;
}

export function PwaRegister() {
  const { locale } = useLanguage();
  const isOnline = useSyncExternalStore(
    subscribeOnline,
    getOnlineSnapshot,
    getServerOnlineSnapshot
  );

  useEffect(() => {
    if (
      typeof window !== "undefined" &&
      "serviceWorker" in navigator &&
      window.location.protocol !== "file:"
    ) {
      navigator.serviceWorker.register("/sw.js").catch(() => {
        // Ignore SW registration failure on unsupported origins
      });
    }
  }, []);

  if (isOnline) return null;

  return (
    <div
      role="status"
      className="no-print fixed bottom-4 right-4 z-50 flex items-center gap-2 rounded-xl border border-navy/30 bg-surface px-3.5 py-2.5 text-xs font-semibold text-navy-text shadow-lg"
    >
      <WifiOff className="h-4 w-4 shrink-0" />
      <span>{t(UI_COPY.offlineReady, locale)}</span>
    </div>
  );
}
