"use client";

import { Copy, Check } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils/cn";

interface InviteCodeDisplayProps {
  inviteCode: string;
}

export function InviteCodeDisplay({ inviteCode }: InviteCodeDisplayProps) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    await navigator.clipboard.writeText(inviteCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="flex items-center gap-3">
      <code className="rounded-xl bg-warm-100 px-5 py-3 text-2xl font-bold tracking-[0.3em] text-text-primary font-mono">
        {inviteCode}
      </code>
      <button
        onClick={handleCopy}
        className={cn(
          "flex items-center gap-1.5 rounded-full px-4 py-2.5 text-sm font-bold transition-all",
          copied
            ? "bg-emerald-100 text-emerald-600"
            : "bg-rose-50 text-rose-500 hover:bg-rose-100"
        )}
      >
        {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
        {copied ? "已复制" : "复制"}
      </button>
    </div>
  );
}
