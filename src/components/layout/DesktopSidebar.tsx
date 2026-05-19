"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "@/components/providers/AuthProvider";
import { cn } from "@/lib/utils/cn";
import {
  LayoutDashboard,
  PlusCircle,
  User,
  LogOut,
  Heart,
} from "lucide-react";

const navItems = [
  { href: "/dashboard", label: "空间", icon: LayoutDashboard },
  { href: "/create", label: "创建", icon: PlusCircle },
  { href: "/profile", label: "我", icon: User },
];

export function DesktopSidebar() {
  const pathname = usePathname();
  const { profile, signOut } = useAuth();

  return (
    <aside className="fixed left-0 top-0 z-30 hidden h-screen w-64 flex-col border-r border-warm-100 bg-white/80 backdrop-blur md:flex">
      {/* Logo */}
      <div className="flex h-16 items-center gap-2.5 border-b border-warm-100 px-6">
        <Heart className="h-7 w-7 fill-rose-400 text-rose-400" />
        <span className="text-xl font-extrabold text-text-primary">souvenir</span>
      </div>

      {/* Nav links */}
      <nav className="flex-1 px-3 py-4 space-y-1">
        {navItems.map(({ href, label, icon: Icon }) => {
          const isActive = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                "flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition-colors",
                isActive
                  ? "bg-rose-50 text-rose-500"
                  : "text-text-secondary hover:bg-warm-50 hover:text-text-primary"
              )}
            >
              <Icon className="h-5 w-5" />
              {label}
            </Link>
          );
        })}
      </nav>

      {/* User info + logout */}
      <div className="border-t border-warm-100 px-4 py-4">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-rose-100 text-sm font-bold text-rose-500">
            {profile?.display_name?.charAt(0) || profile?.username?.charAt(0) || "?"}
          </div>
          <div className="flex-1 min-w-0">
            <p className="truncate text-sm font-semibold text-text-primary">
              {profile?.display_name || profile?.username}
            </p>
          </div>
          <button
            onClick={() => signOut()}
            className="rounded-lg p-2 text-text-muted hover:bg-rose-50 hover:text-rose-500 transition-colors"
            title="退出登录"
          >
            <LogOut className="h-4 w-4" />
          </button>
        </div>
      </div>
    </aside>
  );
}
