import Link from "next/link";
import { Heart } from "lucide-react";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-4 py-12">
      {/* Logo */}
      <Link href="/" className="mb-8 flex items-center gap-2 text-3xl font-extrabold text-text-primary">
        <Heart className="h-8 w-8 fill-rose-400 text-rose-400" />
        souvenir
      </Link>

      {/* Card */}
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-card">
        {children}
      </div>

      <p className="mt-8 text-center text-xs text-text-muted">
        和朋友一起记录美好瞬间
      </p>
    </div>
  );
}
