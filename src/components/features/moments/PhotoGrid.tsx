"use client";

import { useState } from "react";
import { cn } from "@/lib/utils/cn";
import { PhotoLightbox } from "./PhotoLightbox";
import type { MomentPhoto } from "@/lib/types/database";

interface PhotoGridProps {
  photos: MomentPhoto[];
}

export function PhotoGrid({ photos }: PhotoGridProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const count = photos.length;

  if (count === 0) return null;

  return (
    <>
      {count === 1 ? (
        <button
          onClick={() => setLightboxIndex(0)}
          className="w-full overflow-hidden rounded-xl"
        >
          <img
            src={photos[0].photo_url}
            alt="照片"
            className="w-full h-auto max-h-96 object-cover hover:scale-[1.02] transition-transform duration-300"
          />
        </button>
      ) : count === 2 ? (
        <div className="grid grid-cols-2 gap-2">
          {photos.map((p, i) => (
            <button
              key={p.id}
              onClick={() => setLightboxIndex(i)}
              className="overflow-hidden rounded-xl"
            >
              <img
                src={p.photo_url}
                alt="照片"
                className="w-full h-48 object-cover hover:scale-[1.02] transition-transform duration-300"
              />
            </button>
          ))}
        </div>
      ) : count === 3 ? (
        <div className="grid grid-cols-2 gap-2">
          <button
            onClick={() => setLightboxIndex(0)}
            className="overflow-hidden rounded-xl row-span-2"
          >
            <img
              src={photos[0].photo_url}
              alt="照片"
              className="w-full h-full object-cover min-h-[20rem] hover:scale-[1.02] transition-transform duration-300"
            />
          </button>
          {photos.slice(1, 3).map((p, i) => (
            <button
              key={p.id}
              onClick={() => setLightboxIndex(i + 1)}
              className="overflow-hidden rounded-xl"
            >
              <img
                src={p.photo_url}
                alt="照片"
                className="w-full h-40 object-cover hover:scale-[1.02] transition-transform duration-300"
              />
            </button>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-2">
          {photos.map((p, i) => (
            <button
              key={p.id}
              onClick={() => setLightboxIndex(i)}
              className="overflow-hidden rounded-xl"
            >
              <img
                src={p.photo_url}
                alt="照片"
                className="w-full h-36 object-cover hover:scale-[1.02] transition-transform duration-300"
              />
              {i === 3 && count > 4 && (
                <div className="absolute inset-0 flex items-center justify-center bg-black/40 rounded-xl">
                  <span className="text-white text-lg font-bold">+{count - 4}</span>
                </div>
              )}
            </button>
          ))}
        </div>
      )}

      {lightboxIndex !== null && (
        <PhotoLightbox
          photos={photos}
          currentIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
        />
      )}
    </>
  );
}
