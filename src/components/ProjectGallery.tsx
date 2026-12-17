"use client";

import { useState } from "react";

interface ProjectGalleryProps {
  screenshots: string[];
  title: string;
}

export default function ProjectGallery({ screenshots, title }: ProjectGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  const images = screenshots && screenshots.length > 0
    ? screenshots
    : ["https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1200&auto=format&fit=crop&q=80"];

  return (
    <div className="space-y-3">
      {/* Active Main Image */}
      <div className="relative aspect-video w-full rounded-2xl overflow-hidden bg-slate-100 border border-slate-200 shadow-xl group">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={images[activeIndex]}
          alt={`${title} preview ${activeIndex + 1}`}
          className="w-full h-full object-cover transition-all duration-300"
        />
        <div className="absolute bottom-3 right-3 text-[11px] font-semibold text-slate-600 bg-[#FAF9F6]/80 backdrop-blur-md px-2.5 py-1 rounded-md border border-slate-200">
          {activeIndex + 1} of {images.length}
        </div>
      </div>

      {/* Thumbnails Strip */}
      {images.length > 1 && (
        <div className="flex items-center gap-3 overflow-x-auto pb-1">
          {images.map((img, idx) => (
            <button
              key={idx}
              onClick={() => setActiveIndex(idx)}
              className={`relative h-20 w-32 shrink-0 rounded-xl overflow-hidden border-2 transition-all ${
                activeIndex === idx
                  ? "border-[#FF5A1F] ring-2 ring-[#FF5A1F]/25"
                  : "border-slate-200 opacity-60 hover:opacity-100"
              }`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={img}
                alt={`${title} thumb ${idx + 1}`}
                className="w-full h-full object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
