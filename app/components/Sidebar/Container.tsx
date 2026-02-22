"use client";
import { useAuth } from "@/app/context/AuthContext";
import { usePathname, useRouter } from "next/navigation";

import {
  LayoutDashboard,
  FolderKanban,
  GraduationCap,
  BarChart3,
  CreditCard,
  Settings,
} from "lucide-react";
import { Item } from "./Item";

interface NavItem {
  icon: React.ReactNode;
  label: string;
  href?: string;
}

function normalizePath(path: string) {
  const trimmed = path.trim().toLowerCase();
  if (!trimmed) return "/";
  return trimmed.endsWith("/") && trimmed !== "/" ? trimmed.slice(0, -1) : trimmed;
}

export function Container() {
  const router = useRouter();
  const pathname = normalizePath(usePathname() ?? "/");

  const navItems: NavItem[] = [
    { icon: <LayoutDashboard size={20} />, label: "Dashboard", href: "/dashboard" },
    { icon: <FolderKanban size={20} />, label: "Projects", href: "/Projects" },
    { icon: <GraduationCap size={20} />, label: "Courses" },
    { icon: <BarChart3 size={20} />, label: "Analytics" },
    { icon: <CreditCard size={20} />, label: "Billing" },
    { icon: <Settings size={20} />, label: "Settings" },
  ];

  const auth = useAuth();
  const user = auth?.user;
  const loading = auth?.loading;

  return (
    <aside className="fixed left-0 top-0 h-full w-[220px] border-r border-white/10 bg-black/40 backdrop-blur-xl z-50">
      <div className="flex flex-col h-full p-4">
        {/* Logo */}
        <div className="mb-8 px-3 pt-2">
          <h1 className="text-xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
            Dashboard
          </h1>
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-1">
          {navItems.map((item) => {
            const href = item.href ? normalizePath(item.href) : "";
            const targetHref = item.href;
            const isActive = !!href && (pathname === href || pathname.startsWith(`${href}/`));

            return (
              <Item
                key={item.label}
                icon={item.icon}
                label={item.label}
                variant={isActive ? "active" : "inactive"}
                onClick={targetHref ? () => router.push(targetHref) : undefined}
              />
            );
          })}
        </nav>

        {/* User section */}
        {!loading && user && (
          <div className="mt-auto pt-4 border-t border-white/10">
            <div className="flex items-center gap-3 px-3 py-2">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white text-sm font-semibold">
                M
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-white truncate">Marcus</p>
                <p className="text-xs text-white/50 truncate">Pro Plan</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </aside>
  );
}
