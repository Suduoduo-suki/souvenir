"use client";

import { useAuth } from "@/components/providers/AuthProvider";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { DesktopSidebar } from "@/components/layout/DesktopSidebar";
import { MobileBottomNav } from "@/components/layout/MobileBottomNav";
import { DecorativeBackground } from "@/components/ui/DecorativeBackground";
import { LoadingSpinner } from "@/components/ui/LoadingSpinner";

export default function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, isLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && !user) {
      router.push("/login");
    }
  }, [user, isLoading, router]);

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-cream">
        <LoadingSpinner size="lg" label="加载中..." />
      </div>
    );
  }

  if (!user) return null;

  return (
    <div className="flex min-h-screen bg-cream">
      <DecorativeBackground />
      <DesktopSidebar />
      <main className="relative z-10 flex-1 pb-20 md:pb-0 md:ml-64">
        <div className="mx-auto max-w-3xl px-4 py-6 md:px-6 md:py-8">
          {children}
        </div>
      </main>
      <MobileBottomNav />
    </div>
  );
}
