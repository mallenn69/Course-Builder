"use client";
import { Container as SidebarContainer } from "../components/Sidebar/Container";
import { Header as CardHeader } from "../components/Card/Header";
import { useEffect, useState } from "react";
import { Toast } from "@/app/components/Toast";
import { useAuth } from "@/app/context/AuthContext";

const DASHBOARD_TOAST_KEY = "dashboard-entry-toast";
const PREPARE_OVERLAY_MS = 700;

export default function Dashboard() {
  const auth = useAuth();
  const user = auth?.user;
  const fullName = user?.user_metadata?.full_name?.trim();
  const emailPrefix = user?.email?.split("@")[0]?.trim();
  const displayName = fullName || emailPrefix || "there";

  const [entryToast, setEntryToast] = useState<"signup" | "login" | null>(() => {
    if (typeof window === "undefined") return null;
    const toastType = window.sessionStorage.getItem(DASHBOARD_TOAST_KEY) as
      | "signup"
      | "login"
      | null;
    if (toastType !== "signup" && toastType !== "login") return null;
    window.sessionStorage.removeItem(DASHBOARD_TOAST_KEY);
    return toastType;
  });
  const [showPreparing, setShowPreparing] = useState(() => entryToast !== null);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    if (!entryToast) return;
    const timer = window.setTimeout(() => {
      setShowPreparing(false);
      setToast(`Welcome, ${displayName}!`);
      setEntryToast(null);
    }, PREPARE_OVERLAY_MS);

    return () => window.clearTimeout(timer);
  }, [displayName, entryToast]);

  return (
    <div className="min-h-screen bg-linear-to-br from-[#0A0A0A] via-[#111111] to-[#171717]">
      {/* Sidebar */}
      <SidebarContainer />

      {/* Main content */}
      <main className="ml-55 p-8">
        <div className="max-w-7xl mx-auto space-y-6">
          {/* Hero Card */}
          <CardHeader />
        </div>
      </main>

      {toast && <Toast message={toast} onDismiss={() => setToast(null)} />}
      {showPreparing && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 backdrop-blur-md pointer-events-none">
          <p className="text-white/90 text-lg font-medium">Preparing your dashboard...</p>
        </div>
      )}
    </div>
  );
}
