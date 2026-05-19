"use client";

import { useEffect, useState, useCallback } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { MomentPhoto } from "@/lib/types/database";

interface PhotoLightboxProps {
  photos: MomentPhoto[];
  currentIndex: number;
  onClose: () => void;
}

export function PhotoLightbox({ photos, currentIndex, onClose }: PhotoLightboxProps) {
  const [index, setIndex] = useState(currentIndex);

  const goPrev = useCallback(() => {
    setIndex((i) => (i > 0 ? i - 1 : photos.length - 1));
  }, [photos.length]);

  const goNext = useCallback(() => {
    setIndex((i) => (i < photos.length - 1 ? i + 1 : 0));
  }, [photos.length]);

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") goPrev();
      if (e.key === "ArrowRight") goNext();
    }
    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [onClose, goPrev, goNext]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm"
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <button
        onClick={onClose}
        className="absolute top-4 right-4 z-10 rounded-full bg-white/20 p-2 text-white hover:bg-white/30 transition-colors"
      >
        <X className="h-6 w-6" />
      </button>

      <button
        onClick={goPrev}
        className="absolute left-4 z-10 rounded-full bg-white/20 p-3 text-white hover:bg-white/30 transition-colors"
      >
        <ChevronLeft className="h-6 w-6" />
      </button>

      <img
        src={photos[index].photo_url}
        alt={`照片 ${index + 1}`}
        className="max-h-[90vh] max-w-[90vw] rounded-xl object-contain"
      />

      <button
        onClick={goNext}
        className="absolute right-4 z-10 rounded-full bg-white/20 p-3 text-white hover:bg-white/30 transition-colors"
      >
        <ChevronRight className="h-6 w-6" />
      </button>

      <div className="absolute bottom-4 rounded-full bg-black/50 px-4 py-1.5 text-sm text-white">
        {index + 1} / {photos.length}
      </div>
    </div>
  );
}
