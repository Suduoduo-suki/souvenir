"use client";

import Link from "next/link";
import { useParams, usePathname } from "next/navigation";
import { cn } from "@/lib/utils/cn";
import { ArrowLeft, Settings, Users } from "lucide-react";

const tabs = [
  { href: "", label: "时间线" },
  { href: "/members", label: "成员" },
  { href: "/settings", label: "设置" },
];

export default function SpaceLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const params = useParams();
  const pathname = usePathname();
  const spaceId = params.spaceId as string;
  const basePath = `/spaces/${spaceId}`;

  const currentTab = pathname === basePath
    ? ""
    : tabs.find((t) => t.href && pathname.endsWith(t.href))?.href || "";

  return (
    <div>
      {/* Back + Tab Nav */}
      <div className="mb-6">
        <Link
          href="/dashboard"
          className="inline-flex items-center gap-1.5 text-sm text-text-muted hover:text-text-primary transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          返回空间列表
        </Link>

        <div className="mt-4 flex gap-1 rounded-xl bg-white p-1 shadow-sm">
          {tabs.map((tab) => {
            const href = tab.href ? `${basePath}${tab.href}` : basePath;
            const isActive = currentTab === tab.href;
            return (
              <Link
                key={tab.href}
                href={href}
                className={cn(
                  "flex-1 rounded-lg py-2 text-center text-sm font-semibold transition-colors",
                  isActive
                    ? "bg-rose-50 text-rose-500"
                    : "text-text-secondary hover:text-text-primary"
                )}
              >
                {tab.label}
              </Link>
            );
          })}
        </div>
      </div>

      {children}
    </div>
  );
}
