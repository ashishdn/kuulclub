"use client";
import Image, { type ImageProps } from "next/image";
import { useState } from "react";
import { cn } from "@/lib/utils";

/**
 * next/image that fades in once the file has actually loaded, so photos never
 * "pop" in. Opacity only: transform is left free for a slow, smooth hover zoom
 * (`group-hover:scale-[1.04]` on the image, `group` on its frame).
 */
export function FadeImage({ className, onLoad, quality = 72, ...props }: ImageProps) {
  const [loaded, setLoaded] = useState(false);
  return (
    <Image
      {...props}
      quality={quality}
      onLoad={(e) => { setLoaded(true); onLoad?.(e); }}
      className={cn("img-smooth", loaded ? "opacity-100" : "opacity-0", className)}
    />
  );
}
