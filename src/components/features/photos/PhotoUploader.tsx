"use client";

import { useRef, useState } from "react";
import { ImagePlus, X } from "lucide-react";

interface PhotoUploaderProps {
  photos: File[];
  onChange: (photos: File[]) => void;
}

export function PhotoUploader({ photos, onChange }: PhotoUploaderProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [previews, setPreviews] = useState<string[]>([]);

  function handleSelect(e: React.ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;

    const newPhotos = [...photos, ...files].slice(0, 9); // Max 9 photos
    onChange(newPhotos);

    const newPreviews = newPhotos.map((f) => URL.createObjectURL(f));
    previews.forEach((p) => URL.revokeObjectURL(p));
    setPreviews(newPreviews);

    // Reset input
    if (inputRef.current) inputRef.current.value = "";
  }

  function handleRemove(index: number) {
    const newPhotos = photos.filter((_, i) => i !== index);
    onChange(newPhotos);
    URL.revokeObjectURL(previews[index]);
    setPreviews((prev) => prev.filter((_, i) => i !== index));
  }

  return (
    <div className="space-y-2">
      <p className="text-sm font-semibold text-text-primary">照片（可选）</p>

      {previews.length > 0 && (
        <div className="grid grid-cols-3 gap-2">
          {previews.map((url, i) => (
            <div key={url} className="relative">
              <img
                src={url}
                alt={`照片 ${i + 1}`}
                className="w-full h-28 rounded-xl object-cover"
              />
              <button
                type="button"
                onClick={() => handleRemove(i)}
                className="absolute -top-1.5 -right-1.5 rounded-full bg-black/60 p-0.5 text-white hover:bg-black/80 transition-colors"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          ))}
        </div>
      )}

      {photos.length < 9 && (
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="flex items-center gap-2 rounded-xl border-2 border-dashed border-warm-200 px-4 py-3 text-sm text-text-muted hover:border-rose-300 hover:text-rose-400 transition-colors"
        >
          <ImagePlus className="h-5 w-5" />
          添加照片
        </button>
      )}

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        multiple
        onChange={handleSelect}
        className="hidden"
      />
    </div>
  );
}
