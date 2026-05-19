import { SupabaseProvider } from "./SupabaseProvider";
import { AuthProvider } from "./AuthProvider";
import { ToastProvider } from "@/components/ui/Toast";
import type { ReactNode } from "react";

export { useAuth } from "./AuthProvider";
export { useSupabase } from "./SupabaseProvider";

export function Providers({ children }: { children: ReactNode }) {
  return (
    <SupabaseProvider>
      <AuthProvider>
        <ToastProvider>{children}</ToastProvider>
      </AuthProvider>
    </SupabaseProvider>
  );
}
