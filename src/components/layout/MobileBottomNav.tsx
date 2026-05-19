"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils/cn";
import { LayoutDashboard, PlusCircle, User } from "lucide-react";

const navItems = [
  { href: "/dashboard", label: "空间", icon: LayoutDashboard },
  { href: "/create", label: "创建", icon: PlusCircle },
  { href: "/profile", label: "我", icon: User },
];

export function MobileBottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-30 border-t border-warm-100 bg-white/90 backdrop-blur md:hidden">
      <div className="flex items-center justify-around py-2 safe-bottom">
        {navItems.map(({ href, label, icon: Icon }) => {
          const isActive = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                "flex flex-col items-center gap-0.5 px-4 py-1.5 text-xs font-semibold transition-colors rounded-lg",
                isActive
                  ? "text-rose-500"
                  : "text-text-muted hover:text-text-secondary"
              )}
            >
              <Icon className="h-6 w-6" />
              {label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
