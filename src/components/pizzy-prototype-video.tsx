"use client";

import { useState } from "react";
import { PrototypePreview } from "@/components/prototype-preview";

export function PizzyPrototypeVideo() {
  const [playing, setPlaying] = useState(false);

  return (
    <div className="aspect-video overflow-hidden rounded-[20px]">
      {playing ? (
        <iframe
          className="h-full w-full border-0"
          src="https://www.youtube-nocookie.com/embed/__zrsOT4klw?autoplay=1"
          title="Pizzy Prototype"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        />
      ) : (
        <PrototypePreview
          className="h-full"
          label="Open YouTube link"
          onOpen={() => setPlaying(true)}
        >
          {/* Preserve the original YouTube preview without recompression. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className="h-full w-full object-cover"
            src="https://img.youtube.com/vi/__zrsOT4klw/maxresdefault.jpg"
            alt="Pizzy Prototype"
          />
        </PrototypePreview>
      )}
    </div>
  );
}
